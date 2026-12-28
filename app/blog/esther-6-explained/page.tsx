import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("esther-6-explained", {
  title: "Esther 6 Explained: The Night Haman Honored Mordecai",
});

function VerseQuote({ text, reference }: { text: string; reference: string }) {
  return (
    <blockquote className="mt-5 rounded-2xl border border-[#d7e5ff] bg-[#f7faff] px-6 py-5 text-lg italic leading-8 text-slate-700">
      <p>&quot;{text}&quot;</p>
      <footer className="mt-3 text-sm font-bold uppercase tracking-[0.16em] text-[#0056fd]">
        {reference}
      </footer>
    </blockquote>
  );
}

function ArticleLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-bold text-[#0056fd] underline decoration-2 underline-offset-2 transition hover:text-[#003bb0]">
      {children}
    </Link>
  );
}

export default function EstherSixExplainedPage() {
  return (
    <BlogPostShell
      slug="esther-6-explained"
      title={<>📖 Esther 6 Explained: The Night Haman Honored Mordecai</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A king cannot sleep, so a servant reads him old paperwork.</p>
            <p>
              <strong>Esther 6 explained</strong> is the chapter where the whole book turns, and
              nobody in it ever prays, plans, or even notices the turn happening. A sleepless king
              asks for the palace records to pass the time. A forgotten good deed surfaces. A proud
              man walks in to ask for an execution and walks out having designed, in detail, the
              public honor of the very man he wants dead. By the end of fourteen verses, Haman is
              leading his enemy through the streets on the king&apos;s own horse.
            </p>
            <p>Maybe you have watched a plan you were sure of come apart in a single conversation, for reasons nobody could have arranged on purpose.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why could the king not sleep on this exact night, of all nights?</li>
            <li>❓ Why had Mordecai never been rewarded for saving the king&apos;s life?</li>
            <li>❓ Why did Haman assume the king&apos;s question was about him?</li>
            <li>❓ And why does his own wife tell him he is already finished?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Esther 6 never mentions God once, and it is the chapter most readers point
              to first when they say this book is about Him anyway.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the king&apos;s sleepless night, the
              record nobody had closed out, Haman&apos;s timing, his assumption, the honor he designs
              for himself and hands to his enemy instead, and the warning waiting for him at home.
            </p>
            <p>Read it slowly. Almost every verse here depends on timing nobody in the story controls.</p>
          </div>
        </>
      }
    >
      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          💙 What Happened Just Before This Chapter
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <ArticleLink href="/blog/esther-5-explained">Esther 5</ArticleLink> ended on two things
            left hanging. Esther had reached the king safely, been offered up to half his kingdom
            twice, and twice answered with a banquet invitation instead of her real request. And
            Haman, after a joyful evening dining alone with the king and queen, had let one unmoved
            man at the gate ruin his whole mood, then let his wife and friends talk him into
            building a gallows seventy five feet high before he had even asked the king&apos;s
            permission to use it.
          </p>
          <p>
            Esther 5 closed with that gallows standing finished in Haman&apos;s yard, and a second
            banquet scheduled for the next day. Esther 6 opens that same night, in a completely
            different room of the palace, with a detail from much earlier in the book about to
            matter for the first time.
          </p>
          <p>
            Back in <ArticleLink href="/blog/esther-2-explained">Esther 2</ArticleLink>, Mordecai
            had overheard two of the king&apos;s chamberlains plotting to assassinate him, and
            reported it through Esther. The plot was confirmed, the two men were executed, and the
            whole event was written into the official chronicles. Nothing in the text says Mordecai
            was ever thanked for it. That loose thread, quietly dropped for what may be years, is
            exactly what this chapter picks back up.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Esther 6 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A King Who Cannot Sleep (verses 1 and 2)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with the smallest, least dramatic detail imaginable.</p>
        </div>
        <VerseQuote
          text="On that night could not the king sleep, and he commanded to bring the book of records of the chronicles; and they were read before the king."
          reference="Esther 6:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>&quot;That night&quot; is not a vague timestamp.</strong> It is the same night
            as the gallows going up in the last verse of Esther 5. While Haman sleeps well, certain
            his plan is almost finished, the king cannot sleep at all, for no stated reason.
          </p>
          <p>
            Having the royal records read aloud was a known cure for insomnia in the ancient world,
            dry enough to put almost anyone back to sleep. It has the opposite effect here.
          </p>
        </div>
        <VerseQuote
          text="And it was found written, that Mordecai had told of Bigthana and Teresh, two of the king's chamberlains, the keepers of the door, who sought to lay hand on the king Ahasuerus."
          reference="Esther 6:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Out of everything that could have been read that night, the page that gets
            read is the one entry that still matters.</strong> The assassination attempt from two
            chapters earlier had been closed, the guilty men executed, the record filed. Nobody in
            the palace was looking for this page. It finds the king instead.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. A Debt Nobody Ever Paid (verse 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The king asks the one question the record itself cannot answer.</p>
        </div>
        <VerseQuote
          text="And the king said, What honour and dignity hath been done to Mordecai for this? Then said the king's servants that ministered unto him, There is nothing done for him."
          reference="Esther 6:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 In this empire, loyalty like this was expected to be rewarded quickly and publicly.
            Leaving it unpaid this long was unusual enough that even the servants state it flatly,
            with no excuse offered on the king&apos;s behalf. Nobody explains why it was missed.
          </p>
          <p>
            ⚠️ <strong>The timing is what makes this verse land.</strong> Had Mordecai been rewarded
            back when the plot was uncovered, there would be nothing left to fix tonight. The reward
            sat unpaid for exactly long enough to still be waiting on the one night it would matter
            most.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Haman Arrives to Ask for a Hanging (verses 4 to 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>At the exact moment the king wants to fix this debt, someone else is already waiting outside, for a completely different reason.</p>
        </div>
        <VerseQuote
          text="And the king said, Who is in the court? Now Haman was come into the outward court of the king's house, to speak unto the king to hang Mordecai on the gallows that he had prepared for him."
          reference="Esther 6:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Haman is not summoned. He walks in on his own, early, eager to get Mordecai&apos;s
            death approved before the day is even properly started.</strong> He has no idea the
            chronicles were just read, or whose name was in them.
          </p>
        </div>
        <VerseQuote
          text="And the king's servants said unto him, Behold, Haman standeth in the court. And the king said, Let him come in."
          reference="Esther 6:5"
        />
        <VerseQuote
          text="So Haman came in. And the king said unto him, What shall be done unto the man whom the king delighteth to honour? Now Haman thought in his heart, To whom would the king delight to do honour more than to myself?"
          reference="Esther 6:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The king never says a name, and Haman never asks for one.</strong> He hears
            &quot;the man whom the king delighteth to honour&quot; and fills in the blank with
            himself before the sentence is even finished. Nothing in the text says the king was
            deliberately vague to set a trap. It simply records what Haman assumed, in the half
            second he had to think about it.
          </p>
          <p>
            That assumption is the same pride already on display in{" "}
            <ArticleLink href="/blog/esther-5-explained">Esther 5</ArticleLink>, where Haman could
            list his wealth, his sons, and his rank, and still feel entitled to more because one man
            at a gate would not bow. Here it costs him more than a bad mood.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Haman Designs the Honor He Thinks Is His (verses 7 to 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Given the chance to name his own reward without knowing it, Haman does not hold back.</p>
        </div>
        <VerseQuote
          text="And Haman answered the king, For the man whom the king delighteth to honour, Let the royal apparel be brought which the king useth to wear, and the horse that the king rideth upon, and the crown royal which is set upon his head: And let this apparel and horse be delivered to the hand of one of the king's most noble princes, that they may array the man withal whom the king delighteth to honour, and bring him on horseback through the street of the city, and proclaim before him, Thus shall it be done to the man whom the king delighteth to honour."
          reference="Esther 6:7 to 9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Every item Haman picks belongs to the king alone, not to any noble.</strong>{" "}
            The robe the king personally wears. The horse the king personally rides. The crown set on
            the king&apos;s own head. He is not asking for a generous gift. He is asking to look, for
            one afternoon, as close to the king as a subject is allowed to look.
          </p>
          <p>
            💡 The detail about one of the king&apos;s most noble princes leading the horse through
            the city is not an afterthought either. Haman wants the whole empire watching, and he
            wants someone of real rank doing the leading, not a servant. He designs a spectacle, not
            a quiet favor.
          </p>
          <p>
            📌 <strong>Not one word of this speech mentions Mordecai, because Haman does not yet
            know Mordecai is the subject.</strong> He is, in effect, writing the script for his own
            enemy&apos;s triumph, in his own words, with no idea that is what he is doing.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. &quot;Do Even So to Mordecai the Jew&quot; (verses 10 to 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The king answers in one sentence, and the whole room changes.</p>
        </div>
        <VerseQuote
          text="Then the king said to Haman, Make haste, and take the apparel and the horse, as thou hast said, and do even so to Mordecai the Jew, that sitteth at the king's gate: let nothing fail of all that thou hast spoken."
          reference="Esther 6:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>&quot;That sitteth at the king&apos;s gate&quot; names exactly who the king
            means, and it is the same man, at the same gate, who refused to stand for Haman in{" "}
            <ArticleLink href="/blog/esther-3-explained">Esther 3</ArticleLink>.</strong> The king
            gives Haman no room to object, no room to clarify, no room to go home first and check on
            his gallows. &quot;Let nothing fail&quot; turns Haman&apos;s own plan into a direct royal
            order against himself.
          </p>
        </div>
        <VerseQuote
          text="Then took Haman the apparel and the horse, and arrayed Mordecai, and brought him on horseback through the street of the city, and proclaimed before him, Thus shall it be done unto the man whom the king delighteth to honour."
          reference="Esther 6:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Haman does not get to watch this happen. He has to perform it himself.</strong>{" "}
            His own hands dress Mordecai. His own voice announces, through the street, the honor he
            wrote for himself a few verses earlier, now attached to the one man he built a gallows
            for.
          </p>
        </div>
        <VerseQuote
          text="And Mordecai came again to the king's gate. But Haman hasted to his house mourning, and having his head covered."
          reference="Esther 6:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Mordecai goes right back to the same gate, as if nothing happened.</strong> He
            does not ask for more, does not gloat, does not even seem to treat this as the turning
            point it is. Haman, by contrast, covers his head, the standard sign of grief and shame in
            this culture. One man absorbs a stunning reversal and keeps working. The other cannot
            hold himself together long enough to walk home.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Zeresh&apos;s Warning: &quot;Thou Shalt Surely Fall&quot; (verse 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Haman goes home to the same people who told him to build the gallows, expecting comfort. He gets something closer to a verdict.</p>
        </div>
        <VerseQuote
          text="And Haman told Zeresh his wife and all his friends every thing that had befallen him. Then said his wise men and Zeresh his wife unto him, If Mordecai be of the seed of the Jews, before whom thou hast begun to fall, thou shalt not prevail against him, but shalt surely fall before him."
          reference="Esther 6:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The same friends who cheerfully suggested a gallows in Esther 5 now tell Haman
            the fight is already over.</strong> Nothing new has happened between the two
            conversations except one parade through the street, yet their tone flips completely,
            from encouragement to resignation.
          </p>
          <p>
            💡 &quot;Before whom thou hast begun to fall&quot; is a strange thing for them to say
            about a single embarrassing afternoon. They are not simply reacting to Haman losing an
            argument. Something about Mordecai being Jewish specifically is what convinces them this
            cannot be reversed, though the text never explains exactly what they knew or believed
            about that connection.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. Rushed Away to the Banquet (verse 14)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>There is no time left to sit with any of it.</p>
        </div>
        <VerseQuote
          text="And while they were yet talking with him, came the king's chamberlains, and hasted to bring Haman unto the banquet that Esther had prepared."
          reference="Esther 6:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>&quot;Hasted&quot; is the last word that describes Haman in this chapter, and
            it is someone else doing the hasting to him.</strong> He does not get to finish
            processing his wife&apos;s warning. He is pulled straight from the worst morning of his
            life into the second banquet Esther promised in the previous chapter, with no gap in
            between to recover.
          </p>
          <p>
            The chapter ends there, mid motion, with Haman walking into a room he still believes is
            his path back to honor.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions Esther 6 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Is the king&apos;s sleeplessness just a coincidence?</strong> What the text says:
            verse 1 gives no cause for the insomnia at all, only that it happened on that
            particular night. How this is read: Esther never names God directly in the whole book,
            but this is the verse most readers point to first as the moment the author expects you
            to notice a hand behind the timing without being told so outright. Nothing in the text
            forces that reading, but the timing itself is what makes the rest of the chapter
            possible.
          </p>
          <p>
            <strong>Why had Mordecai&apos;s loyalty gone unrewarded for so long?</strong> What the
            text says: verse 3 states plainly that nothing had been done for him, with no explanation
            offered by the king&apos;s own servants. How this is read: some readers see simple
            bureaucratic oversight in a busy empire. Others see the delay itself as necessary, since
            an earlier reward would have closed this exact door before tonight ever needed it open.
          </p>
          <p>
            <strong>Did the king know who he was really asking Haman about?</strong> What the text
            says: verse 6 has the king ask about &quot;the man whom the king delighteth to honour&quot;
            with no name attached, and Haman fills in the blank himself. How this is read: the text
            gives no sign the king was testing Haman on purpose. It reads as a genuinely open
            question that Haman&apos;s own pride answered for him, which is part of what makes the
            irony land as hard as it does.
          </p>
          <p>
            <strong>What did Zeresh and the wise men mean by &quot;thou shalt surely fall&quot;?</strong>{" "}
            What the text says: verse 13 ties their certainty specifically to Mordecai being
            &quot;of the seed of the Jews,&quot; without explaining what they believed about that
            connection. How this is read: many readers take this as an echo, even from pagan voices
            outside the story, of a widely known pattern in the ancient world that this particular
            people kept surviving attempts to destroy them. Scripture does not spell out the belief
            behind their words, only the fear it produced.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From Esther 6
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Esther 6:6</h3>
        <VerseQuote
          text="So Haman came in. And the king said unto him, What shall be done unto the man whom the king delighteth to honour? Now Haman thought in his heart, To whom would the king delight to do honour more than to myself?"
          reference="Esther 6:6"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The hinge the whole chapter turns on. Haman answers a question nobody actually asked him,
          and his own pride writes the script for his enemy&apos;s reward.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Esther 6:10</h3>
        <VerseQuote
          text="Then the king said to Haman, Make haste, and take the apparel and the horse, as thou hast said, and do even so to Mordecai the Jew, that sitteth at the king's gate: let nothing fail of all that thou hast spoken."
          reference="Esther 6:10"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The reversal lands in one sentence. Every detail Haman designed for himself becomes a
          direct order to honor the man he built a gallows for.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Esther 6:3</h3>
        <VerseQuote
          text="And the king said, What honour and dignity hath been done to Mordecai for this? Then said the king's servants that ministered unto him, There is nothing done for him."
          reference="Esther 6:3"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A debt left unpaid for long enough to still be sitting there on the one night it would
          matter most. Nothing in the chapter happens without this gap first.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Esther 6:13</h3>
        <VerseQuote
          text="And Haman told Zeresh his wife and all his friends every thing that had befallen him. Then said his wise men and Zeresh his wife unto him, If Mordecai be of the seed of the Jews, before whom thou hast begun to fall, thou shalt not prevail against him, but shalt surely fall before him."
          reference="Esther 6:13"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The same voices that encouraged the gallows now tell Haman his fall has already started.
          Their certainty is the loudest warning in the chapter.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Esther 6:1</h3>
        <VerseQuote
          text="On that night could not the king sleep, and he commanded to bring the book of records of the chronicles; and they were read before the king."
          reference="Esther 6:1"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The smallest detail in the chapter, an ordinary case of insomnia, sets up everything that
          follows. Nothing else in Esther 6 happens without this one sleepless night.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Esther 6
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in Esther chapter 6?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The king cannot sleep, has the palace records read to him, and discovers that Mordecai was
          never rewarded for exposing an assassination plot. Haman arrives that same morning hoping
          to get permission to hang Mordecai, but before he can ask, the king asks him how to honor a
          man, and Haman assumes it means himself. He designs an elaborate public honor, only to be
          ordered to carry it out for Mordecai instead.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why could the king not sleep?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text gives no reason. It simply states that on that particular night, sleep would not
          come, and he called for the chronicles to be read. The lack of an explanation is exactly
          what leads most readers to see providence working quietly behind an ordinary detail.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why had Mordecai not already been rewarded?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Scripture does not say. The king&apos;s own servants confirm that nothing had been done for
          him, with no excuse attached. Whatever the cause, the oversight leaves the reward sitting
          unpaid until the exact night it would matter most.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Haman think the king meant him?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The king never named anyone when he asked how to honor a man he delighted in. Haman&apos;s
          own pride supplied the name, since he could not imagine the king having anyone else in
          mind. His assumption, not a trick by the king, is what sets up the irony.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What honor did Haman design, and for whom did it end up being used?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Haman asked for the king&apos;s own robe, the king&apos;s own horse, and a noble prince to
          lead that horse through the city proclaiming the honor aloud. The king ordered Haman
          himself to carry it out for Mordecai, forcing Haman to dress and parade the man he wanted
          dead.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Zeresh, and what did she say in this chapter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Zeresh was Haman&apos;s wife. After the humiliating parade, she and his wise friends told
          him plainly that because Mordecai was Jewish, Haman would not prevail against him and
          would surely fall. Their tone shifts completely from the gallows plan they suggested only a
          chapter earlier.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Does Esther 6 mention God?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No, not once, which is true of the entire book. The chapter&apos;s timing, especially an
          unexplained sleepless night landing on the one night it changes everything, is usually read
          as the clearest example of the book showing providence without ever naming it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Haman have to lead the parade himself instead of watching it?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The king&apos;s order left no room for a substitute. Haman had already said a noble prince
          should do the leading, never expecting the king would name him as that prince for his own
          enemy. Carrying it out himself turns his humiliation into something he cannot distance
          himself from.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens after Esther 6?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Haman is rushed straight from this humiliation into Esther&apos;s second banquet, where she
          finally names him as the man plotting to destroy her and her people, and his fall becomes
          final and public.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Esther 6 never raises its voice, and it still reverses an entire man&apos;s fortune in fourteen verses.</p>
          <p>
            📌 <strong>Nothing in this chapter looks engineered, and everything in it is exactly
            timed.</strong> A sleepless night, an unrewarded good deed, and a proud man walking in
            at precisely the wrong moment line up with no one in the story arranging any of it.
          </p>
          <p>
            📌 <strong>Pride answers questions nobody asked it.</strong> Haman designs his own
            downfall the moment he assumes the king could only be thinking of him,{" "}
            <ArticleLink href="/blog/proverbs-16-explained">the same pride Proverbs warns goes before a fall</ArticleLink>
            , long before this story was ever written.
          </p>
          <p>
            📌 <strong>A loyalty that looked forgotten was never actually lost.</strong> Mordecai did
            the right thing back in{" "}
            <ArticleLink href="/blog/esther-2-explained">Esther 2</ArticleLink> and waited years with
            no reward and no complaint, right up until the night it mattered most.
          </p>
          <p>
            You may never watch a plan unravel in a single conversation the way Haman&apos;s does
            here. But you know what it feels like to do something right and wait a long time before
            anyone notices.
          </p>
          <p>So here is your one next step.</p>
          <p>
            The next time a good thing you did seems to have gone unnoticed, let{" "}
            <ArticleLink href="/blog/who-was-esther">Esther&apos;s</ArticleLink> story remind you that
            unnoticed is not the same as forgotten.
          </p>
          <p>Mordecai never asked to be honored. The record he left behind was enough, and it was still there when it was needed.</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
