/**
 * The German welcome funnel: the promises it makes, checked offline.
 *
 *   npm run verify:welcome-de
 *
 * No database, no network, nothing sent. It compares WELCOME_SEQUENCE_DE with
 * the English WELCOME_SEQUENCE it translates, and checks that the renderer's
 * new language argument leaves English untouched.
 */

import assert from "node:assert/strict";
import { IMAGE_PENDING, WELCOME_SEQUENCE, isReadyToSend } from "../lib/email/welcomeSequence";
import { WELCOME_SEQUENCE_DE, fillGerman } from "../lib/email/welcomeSequence.de";
import { renderWelcomeHtml, renderWelcomeText } from "../lib/email/welcomeRender";

let passed = 0;
function check(label: string, fn: () => void) {
  fn();
  passed += 1;
  console.log(`ok  ${label}`);
}

const IMAGE_URLS = /!\[[^\]]*\]\(([^)]+)\)/g;
const LINK_URLS = /(?<!!)\[[^\]]+\]\(([^)]+)\)/g;
const urls = (body: string, re: RegExp) => [...body.matchAll(re)].map((m) => m[1]);
/** The order of block elements the renderer produced: headings, bullets, images, buttons, paragraphs. */
const blocks = (html: string) =>
  [...html.matchAll(/<(h3|li|img|table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin|p style="margin:0 0 16px)/g)]
    .map((m) => m[1].split(" ")[0]);

check("same steps and campaign ids, in the same order", () => {
  assert.deepEqual(
    WELCOME_SEQUENCE_DE.map((s) => [s.step, s.campaignId]),
    WELCOME_SEQUENCE.map((s) => [s.step, s.campaignId]),
  );
});

for (const en of WELCOME_SEQUENCE) {
  const de = WELCOME_SEQUENCE_DE.find((s) => s.step === en.step)!;

  check(`step ${en.step}: same image URLs`, () => {
    assert.deepEqual(urls(de.body, IMAGE_URLS), urls(en.body, IMAGE_URLS));
  });

  check(`step ${en.step}: same link URLs`, () => {
    assert.deepEqual(urls(de.body, LINK_URLS), urls(en.body, LINK_URLS));
  });

  check(`step ${en.step}: nothing pending, ready to send`, () => {
    assert.ok(!de.body.includes(IMAGE_PENDING));
    assert.equal(de.pendingAsset, null);
    assert.ok(isReadyToSend(de));
  });

  check(`step ${en.step}: {{first_name}} wherever the English has it`, () => {
    const count = (s: string) => (s.match(/\{\{\s*first_name\s*\}\}/g) || []).length;
    assert.equal(count(de.body), count(en.body));
    assert.equal(count(de.subject), count(en.subject));
    if (en.body.startsWith("Hey {{first_name}},")) assert.ok(de.body.startsWith("Hallo {{first_name}},"));
  });

  check(`step ${en.step}: renders to the same shape as the English`, () => {
    assert.deepEqual(blocks(renderWelcomeHtml(de, "de")), blocks(renderWelcomeHtml(en)));
  });

  check(`step ${en.step}: German shell words, unsubscribe token kept`, () => {
    const html = renderWelcomeHtml(de, "de");
    const text = renderWelcomeText(de, "de");
    assert.ok(html.includes('<html lang="de">'));
    assert.ok(html.includes('<a href="{{UNSUBSCRIBE}}" style="color:#667085;">Abmelden</a>'));
    assert.ok(text.endsWith("Abmelden: {{UNSUBSCRIBE}}"));
    assert.ok(!/You are receiving|Unsubscribe/.test(html + text));
    // The preheader skips the greeting, as it does in English.
    const preheader = html.match(/mso-hide:all;">([^<]*)</)![1];
    assert.ok(!preheader.startsWith("Hallo"), preheader);
  });

  check(`step ${en.step}: English output unchanged by the language argument`, () => {
    assert.equal(renderWelcomeHtml(en), renderWelcomeHtml(en, "en"));
    assert.equal(renderWelcomeText(en), renderWelcomeText(en, "en"));
    const html = renderWelcomeHtml(en);
    assert.ok(html.includes('<html lang="en">'));
    assert.ok(html.includes(
      "Bible Buddy &middot; You are receiving this because you created a Bible Buddy account.<br>\n" +
        '<a href="{{UNSUBSCRIBE}}" style="color:#667085;">Unsubscribe</a>',
    ));
    assert.ok(renderWelcomeText(en).endsWith(
      "---\nBible Buddy. You are receiving this because you created a Bible Buddy account.\nUnsubscribe: {{UNSUBSCRIBE}}",
    ));
  });
}

check("German greeting reads well with and without a name", () => {
  assert.equal(fillGerman("Hallo {{first_name}},", "Anna"), "Hallo Anna,");
  assert.equal(fillGerman("Hallo {{first_name}},", "  Anna "), "Hallo Anna,");
  assert.equal(fillGerman("Hallo {{first_name}},", null), "Hallo,");
  assert.equal(fillGerman("Hallo {{first_name}},", "   "), "Hallo,");
  const html = fillGerman(renderWelcomeHtml(WELCOME_SEQUENCE_DE[0], "de"), "");
  assert.ok(html.includes(">Hallo,</p>"));
  assert.ok(!html.includes("{{first_name}}"));
});

console.log(`\n${passed} checks passed.`);
