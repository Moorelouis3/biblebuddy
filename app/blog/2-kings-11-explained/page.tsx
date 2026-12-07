import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-kings-11-explained", {
  title: "2 Kings 11 Explained: Athaliah's Massacre and the Hidden King Joash",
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

export default function TwoKingsElevenExplainedPage() {
  return (
    <BlogPostShell
      slug="2-kings-11-explained"
      title={<>📖 2 Kings 11 Explained: Athaliah&apos;s Massacre and the Hidden King Joash</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A grandmother kills her own grandsons to keep a throne that was never hers to take.</p>
            <p>One baby survives the slaughter, hidden in a bedroom, then smuggled into the one building Athaliah would never think to search.</p>
            <p>
              <strong>2 Kings 11 explained</strong> is the only chapter in the whole Old Testament where the
              line of David disappears from Judah&apos;s throne, for six full years, replaced by a queen from
              the one family God had already promised to erase. And it is the chapter where that promise to
              David gets tested harder than almost anywhere else in Kings.
            </p>
            <p>Maybe you have watched something you trusted God with look completely lost for a long stretch of time.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Athaliah kill her own grandsons?</li>
            <li>❓ How does one baby survive a massacre meant to leave no royal child alive?</li>
            <li>❓ Why does the rightful king stay hidden for six whole years before anyone acts?</li>
            <li>❓ What does Athaliah mean when she screams &quot;Treason&quot; at her own grandson&apos;s coronation?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>The chapter that could have ended God&apos;s promise to David instead becomes the
              chapter that proves it cannot be erased, not even by a woman willing to kill every child in her
              own family to try.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: the massacre, the rescue, six hidden
              years inside the temple, a priest&apos;s careful plan, a coronation, a cry of treason, and a
              covenant renewed in the same breath that ends Baal worship in Judah too.
            </p>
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
            <ArticleLink href="/blog/2-kings-8-explained">2 Kings 8</ArticleLink> named the woman behind this
            chapter twice. Jehoram of Judah married &quot;the daughter of Ahab,&quot; and later the same
            chapter calls her &quot;Athaliah, the daughter of Omri king of Israel,&quot; Ahab&apos;s own
            father. Both phrases point at the same household: the dynasty that built Samaria, married Jezebel
            into Israel&apos;s throne, and spent a generation spreading Baal worship. Athaliah carried that
            same household straight into Judah, first as Jehoram&apos;s wife, then as mother to his son
            Ahaziah, who &quot;walked in the way of the house of Ahab&quot; exactly as his father had.
          </p>
          <p>
            <ArticleLink href="/blog/2-kings-9-explained">2 Kings 9</ArticleLink> ended that line of kings.
            Jehu killed Ahaziah while he fled from Jezreel, the same chariot ride that also ended Joram of
            Israel and Jezebel herself. Every man standing between Athaliah and the throne of Judah was
            suddenly gone. 2 Kings 11 opens with Athaliah hearing that news and deciding, on her own, exactly
            what to do about it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Kings 11 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Massacre and a Rescue (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with a sentence that answers the question nobody wants asked out loud.</p>
        </div>
        <VerseQuote
          text="And when Athaliah the mother of Ahaziah saw that her son was dead, she arose and destroyed all the seed royal."
          reference="2 Kings 11:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ &quot;All the seed royal&quot; means her own grandsons, the surviving sons of the son she just
            lost. Athaliah does not mourn Ahaziah and wait to see who Judah crowns next. She moves immediately
            to make sure nobody with David&apos;s blood is left alive to crown at all, so that the only throne
            left standing is her own.
          </p>
          <p>One child escapes, and the text names exactly who saved him.</p>
        </div>
        <VerseQuote
          text="But Jehosheba, the daughter of king Joram, sister of Ahaziah, took Joash the son of Ahaziah, and stole him from among the king's sons which were slain; and they hid him, even him and his nurse, in the bedchamber from Athaliah, so that he was not slain."
          reference="2 Kings 11:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Jehosheba is Ahaziah&apos;s own sister, Athaliah&apos;s own daughter, pulling her infant nephew
            out of a pile of royal children marked for death. 2 Chronicles 22:11 adds one more detail this
            chapter does not: Jehosheba was also &quot;the wife of Jehoiada the priest.&quot; The man who
            plans this chapter&apos;s rescue and the woman who carries it out are already married to each
            other before the crisis even starts.
          </p>
          <p>
            📌 <strong>One woman from this same compromised family chooses to save a child instead of using
            him, in the exact moment her own mother is choosing the opposite.</strong> Scripture does not
            explain why Jehosheba acted differently than Athaliah. It simply records that she did, at real
            risk to herself.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Six Years While Athaliah Reigns (verse 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The rescue is only the beginning. What follows is not a quick reversal.</p>
        </div>
        <VerseQuote
          text="And he was with her hid in the house of the LORD six years. And Athaliah did reign over the land."
          reference="2 Kings 11:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 For six years, a usurper with no claim to David&apos;s line sits on David&apos;s throne, while
            the rightful king grows up inside the one building in Jerusalem she cannot casually search. The
            text states both facts in the same sentence, side by side, without resolving the tension between
            them for you.
          </p>
          <p>
            💡 <ArticleLink href="/blog/2-kings-8-explained">2 Kings 8</ArticleLink> had already said the LORD
            would not destroy Judah, for David&apos;s sake, no matter how badly a king failed. That promise is
            not being quietly kept somewhere out of sight during these six years. It is hiding in a bedroom,
            then growing up inside a temple, waiting on a timeline nobody but God is keeping.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A Priest Builds a Plan Instead of a Riot (verses 4 to 8)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            In the seventh year, Jehoiada finally acts, and nothing about how he does it is sudden or careless.
          </p>
        </div>
        <VerseQuote
          text="And the seventh year Jehoiada sent and fetched the rulers over hundreds, with the captains and the guard, and brought them to him into the house of the LORD, and made a covenant with them, and took an oath of them in the house of the LORD, and shewed them the king's son."
          reference="2 Kings 11:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Jehoiada does not reveal the boy to a crowd. He reveals him to officers he has already
            bound by covenant and oath, inside the temple, before anyone outside that room knows Joash is
            alive.</strong> Compare this to how{" "}
            <ArticleLink href="/blog/2-kings-9-explained">Jehu moved against Ahab&apos;s house</ArticleLink>, by
            letter and by speed, testing loyalty after the fact. Jehoiada secures loyalty first, then moves.
          </p>
          <p>The weapons he hands out are not generic armory stock either.</p>
        </div>
        <VerseQuote
          text="And to the captains over hundreds did the priest give king David's spears and shields, that were in the temple of the LORD."
          reference="2 Kings 11:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Arming the guard with King David&apos;s own weapons, kept for generations inside the temple, is
            not a practical detail about which spears happened to be nearby. It ties this entire operation
            back to the original king the whole covenant was made with. The men protecting Joash are, quite
            literally, carrying David&apos;s own armor to defend David&apos;s own line.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. A Coronation Inside the Temple (verses 9 to 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The officers do exactly what Jehoiada commanded, and the boy comes out to be crowned.</p>
        </div>
        <VerseQuote
          text="And he brought forth the king's son, and put the crown upon him, and gave him the testimony; and they made him king, and anointed him; and they clapped their hands, and said, God save the king."
          reference="2 Kings 11:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Joash receives two things at once: a crown, and &quot;the testimony,&quot; a copy of
            God&apos;s covenant law placed in his hands the same moment the crown goes on his head. His
            kingship is tied to that law from his very first second as king, not only to his bloodline.
          </p>
          <p>
            📌 <strong>A seven year old boy is anointed king in the same room he has been hiding in his entire
            life, by the same people who kept that secret for six years without it ever leaking.</strong>{" "}
            Nothing about this coronation is a surprise to the men running it. It has been planned since before
            Joash could walk.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. &quot;Treason, Treason&quot; (verses 13 to 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The noise of the coronation reaches Athaliah before any messenger does.</p>
        </div>
        <VerseQuote
          text="And when Athaliah heard the noise of the guard and of the people, she came to the people into the temple of the LORD."
          reference="2 Kings 11:13"
        />
        <VerseQuote
          text="And when she looked, behold, the king stood by a pillar, as the manner was, and the princes and the trumpeters by the king, and all the people of the land rejoiced, and blew with trumpets: and Athaliah rent her clothes, and cried, Treason, Treason."
          reference="2 Kings 11:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Athaliah walks in on a grandson she thought was dead six years ago, already crowned and
            celebrated, and the word she reaches for is &quot;treason.&quot; Judah restoring David&apos;s own
            line to David&apos;s own throne is what she calls the crime. Her own massacre, six years earlier,
            is the one act in this story she never names at all.
          </p>
          <p>Jehoiada gives one order in response, with one deliberate limit attached to it.</p>
        </div>
        <VerseQuote
          text="But Jehoiada the priest commanded the captains of the hundreds, the officers of the host, and said unto them, Have her forth without the ranges: and him that followeth her kill with the sword. For the priest had said, Let her not be slain in the house of the LORD."
          reference="2 Kings 11:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Jehoiada will not let her die inside the temple, even now.</strong> The same building
            that hid Joash for six years is kept clear of her blood. Whatever judgment falls on Athaliah, it
            happens outside the sanctuary, not inside it.
          </p>
        </div>
        <VerseQuote
          text="And they laid hands on her; and she went by the way by the which the horses came into the king's house: and there was she slain."
          reference="2 Kings 11:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Six years after killing every royal child she could reach, Athaliah dies at the hands of the same
            kingdom she tried to rule by force.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. A Covenant Renewed, and Baal&apos;s House Comes Down in Judah Too (verses 17 to 21)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            With Athaliah gone, Jehoiada&apos;s first act is not a celebration. It is a covenant, made between
            three parties at once.
          </p>
        </div>
        <VerseQuote
          text="And Jehoiada made a covenant between the LORD and the king and the people, that they should be the LORD's people; between the king also and the people."
          reference="2 Kings 11:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The crown alone was never going to be enough to undo six years of a household built around
            Baal. Jehoiada renews the same covenant every king of Judah was supposed to be ruling under all
            along, binding the LORD, the king, and the people together before anything else happens.
          </p>
          <p>Then the people themselves finish what Jehu finished in Israel one chapter earlier.</p>
        </div>
        <VerseQuote
          text="And all the people of the land went into the house of Baal, and brake it down; his altars and his images brake they in pieces thoroughly, and slew Mattan the priest of Baal before the altars. And the priest appointed officers over the house of the LORD."
          reference="2 Kings 11:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <ArticleLink href="/blog/2-kings-10-explained">
              2 Kings 10 ended Baal worship in Israel
            </ArticleLink>{" "}
            through Jehu&apos;s trap and a slaughtered crowd. Judah ends its own Baal worship here through a
            lawful covenant and a people acting together, not through deception. Same false god torn down in
            both kingdoms, by two very different kinds of obedience.
          </p>
        </div>
        <VerseQuote
          text="And all the people of the land rejoiced, and the city was in quiet: and they slew Athaliah with the sword beside the king's house."
          reference="2 Kings 11:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;The city was in quiet&quot; is the detail worth sitting with.</strong> Six years
            of a stolen throne end not in a prolonged civil war but in one day, because the plan behind it was
            patient enough to wait for the right moment instead of forcing an early one.
          </p>
          <p>The chapter closes on a single sentence, almost an afterthought, that says everything about what kind of king Judah now has.</p>
        </div>
        <VerseQuote
          text="Seven years old was Jehoash when he began to reign."
          reference="2 Kings 11:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            A kingdom that nearly lost David&apos;s line entirely now hands it to a child who cannot yet read
            the testimony placed in his own hands. What that boy does with a throne he never asked for and
            barely remembers hiding for is where the next chapter picks up.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Kings 11 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Was Jehoiada&apos;s coup against Athaliah a lawful restoration or simply a different
            group seizing power?</strong> What the text says: verse 4 shows Jehoiada binding captains and
            guards by covenant and oath inside the temple before revealing Joash, and verse 17 has him renew
            the covenant between the LORD, the king, and the people immediately after Athaliah&apos;s death.
            How this is read: 2 Chronicles 22:10 to 12 and 23:3 make clear Joash was already the rightful heir
            by birth, hidden rather than invented, and Jehoiada moves to restore a true line rather than
            install a new one. The careful oaths and the covenant afterward mark this as something the text
            treats as a return to lawful order, not a power grab dressed up as one.
          </p>
          <p>
            <strong>Was it right to kill Athaliah, the king&apos;s own grandmother?</strong> What the text
            says: verse 1 records her killing &quot;all the seed royal,&quot; her own grandsons, without any
            qualifier softening it, and 2 Chronicles 24:7 later calls her outright &quot;that wicked woman.&quot;
            How this is read: Scripture does not treat her death as an ordinary family tragedy. It is framed as
            the end of a woman who tried to destroy an entire royal line, including children, to keep power
            that was never rightfully hers. Jehoiada&apos;s one clear limit, refusing to let her be killed
            inside the temple, shows the judgment was deliberate and bounded, not a free for all act of
            revenge.
          </p>
          <p>
            <strong>Why did God let Athaliah reign for six years before anything was done about it?</strong>{" "}
            What the text says: verse 3 states both facts together, Joash hidden in the temple and Athaliah
            reigning over the land, with no explanation offered for the delay. How this is read: the text never
            claims the six years were empty. Jehosheba&apos;s rescue, the boy&apos;s survival, and Jehoiada&apos;s
            careful planning all had to happen inside that same stretch of time. A promise taking years to come
            back into view is not the same thing as a promise that quietly failed.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Kings 11
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Kings 11:1</h3>
        <VerseQuote
          text="And when Athaliah the mother of Ahaziah saw that her son was dead, she arose and destroyed all the seed royal."
          reference="2 Kings 11:1"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          One sentence names the worst act in this entire chapter, with no softening. A grandmother clearing
          her own family out of the way of a throne she wants for herself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Kings 11:3</h3>
        <VerseQuote
          text="And he was with her hid in the house of the LORD six years. And Athaliah did reign over the land."
          reference="2 Kings 11:3"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A rightful king and a stolen throne exist in Judah at the exact same time, for six years. The text
          lets that uncomfortable overlap sit in plain sight rather than resolving it quickly.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Kings 11:12</h3>
        <VerseQuote
          text="And he brought forth the king's son, and put the crown upon him, and gave him the testimony; and they made him king, and anointed him; and they clapped their hands, and said, God save the king."
          reference="2 Kings 11:12"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A crown and God&apos;s own law handed to a seven year old in the same moment. From his very first
          second as king, Joash is placed under the covenant, not above it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Kings 11:14</h3>
        <VerseQuote
          text="And all the people of the land rejoiced, and blew with trumpets: and Athaliah rent her clothes, and cried, Treason, Treason."
          reference="2 Kings 11:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The woman who destroyed her own grandchildren calls the restoration of their family&apos;s rightful
          line a crime. She never once uses that word for what she did herself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Kings 11:17</h3>
        <VerseQuote
          text="And Jehoiada made a covenant between the LORD and the king and the people, that they should be the LORD's people; between the king also and the people."
          reference="2 Kings 11:17"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Before anything else happens, the covenant gets renewed. A crown restores a bloodline. A covenant
          restores a whole nation&apos;s relationship with God, and Jehoiada refuses to settle for only the
          first one.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Kings 11
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 2 Kings 11?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Athaliah, grandmother of the murdered King Ahaziah, kills every other royal child she can reach and
          takes Judah&apos;s throne for herself. Her own daughter Jehosheba secretly saves the infant Joash,
          who is hidden inside the temple for six years while Athaliah reigns. In the seventh year, the priest
          Jehoiada arms loyal guards with King David&apos;s own weapons, crowns Joash, and has Athaliah put to
          death outside the temple, before renewing the covenant with God and tearing down the house of Baal in
          Judah.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Athaliah in the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          She was the daughter of Ahab&apos;s household who married into Judah&apos;s royal line through
          Jehoram, became mother to King Ahaziah, and seized Judah&apos;s throne herself after Jehu killed her
          son. She is the only woman to rule Judah outright in the Old Testament, and her six year reign is the
          one break in David&apos;s unbroken line on that throne.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Jehosheba, and why did she save Joash?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 2 names her as the daughter of king Joram and sister of Ahaziah, making her Athaliah&apos;s own
          daughter and Joash&apos;s aunt. 2 Chronicles 22:11 adds that she was also the wife of Jehoiada the
          priest. The text does not explain her motive beyond the rescue itself, but it places her, alone among
          her own family, on the side of saving the child rather than destroying him.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Where was Joash hidden for six years?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 3 says he was hidden &quot;in the house of the LORD,&quot; the temple itself, after first being
          hidden in a bedchamber right after the massacre according to verse 2. Hiding a future king inside the
          very building Athaliah&apos;s household had spent years turning away from kept him in the one place
          she had the least reason to search thoroughly.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Jehoiada wait so long to act?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text does not state a reason directly, but what the chapter shows him doing in the seventh year,
          binding multiple captains and guards by covenant and oath before ever revealing Joash, suggests the
          delay bought time to build loyalty carefully rather than risk the child&apos;s life on a rushed or
          leaked plan.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;gave him the testimony&quot; mean in verse 12?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It refers to a copy of God&apos;s covenant law placed in the new king&apos;s hands at his coronation,
          alongside the crown. Joash becomes king under that law from his very first moment on the throne, not
          only by right of birth.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Jehoiada refuse to let Athaliah be killed inside the temple?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 15 has him give that instruction specifically, &quot;Let her not be slain in the house of the
          LORD.&quot; Even in carrying out her death, Jehoiada keeps the sanctuary itself free of her blood, a
          deliberate boundary on an otherwise total judgment.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Mattan, the priest of Baal killed in verse 18?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text only identifies him by his title, the priest serving Baal&apos;s temple in Jerusalem during
          Athaliah&apos;s reign. His death, alongside the destruction of Baal&apos;s altars and images, ends the
          same false worship in Judah that Jehu had already ended in Israel one chapter earlier.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does 2 Kings 11 connect to God&apos;s promise to David?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          <ArticleLink href="/blog/2-samuel-7-explained">God&apos;s covenant with David</ArticleLink> promised
          his line a lasting throne, and Athaliah&apos;s massacre comes closer than any other event in Kings to
          wiping that line out entirely. Joash surviving, hidden and then crowned, is this chapter&apos;s own
          proof that the promise outlasted the one person who tried hardest to end it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Joash too young to actually rule at seven years old?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 21 states his age plainly and leaves the obvious problem unaddressed in this chapter. The next
          chapter answers it in practice: Jehoiada, the man who hid and crowned him, continues guiding him long
          after the coronation, which is exactly what a seven year old king actually needed.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Kings 11 is the closest David&apos;s promised line ever comes to disappearing completely.</p>
          <p>
            📌 <strong>One person&apos;s attempt to erase a promise is not the same as the promise actually
            ending.</strong> Athaliah killed every royal child she could reach, and one hidden baby was still
            enough.
          </p>
          <p>
            📌 <strong>Six quiet years are not six wasted years.</strong> A rescue, a hiding place, and a
            careful plan all needed that exact stretch of time to come together before anyone could safely
            act.
          </p>
          <p>
            📌 <strong>A crown without a covenant was never going to be enough.</strong> Jehoiada restores
            Joash to the throne and immediately renews Judah&apos;s covenant with God, because a rightful king
            still needed a right relationship with the LORD underneath him.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Think of a promise from God that currently looks as buried as Joash was for those six years.
            This chapter is not asking you to explain the delay. It is asking you to trust that hidden is not
            the same as gone.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
