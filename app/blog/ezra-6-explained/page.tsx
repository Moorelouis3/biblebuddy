import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("ezra-6-explained", {
  title: "Ezra 6 Explained: The Decree Found and the Temple Finished",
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

export default function EzraSixExplainedPage() {
  return (
    <BlogPostShell
      slug="ezra-6-explained"
      title={<>📖 Ezra 6 Explained: The Decree Found and the Temple Finished</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A scroll buried in a records office finally gets pulled out and read.</p>
            <p>
              <strong>Ezra 6 explained</strong> is the chapter where the long wait ends. Darius
              orders a search, finds Cyrus&apos;s original decree exactly where the Jews said it
              would be, and instead of simply confirming it, adds his own order protecting the
              builders, funding their work from his own treasury, and threatening anyone who
              interferes. The temple gets finished. A Passover gets kept. A long silence turns
              into a loud celebration.
            </p>
            <p>Maybe you have waited on an answer you were not even sure existed anymore.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Darius&apos;s decree give exact measurements for the temple?</li>
            <li>❓ Why would a Persian king threaten execution to protect a Jewish building?</li>
            <li>❓ Why does verse 14 mention Artaxerxes before his part of the story even happens?</li>
            <li>❓ And who are the people who join the Passover meal in the last verses?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Ezra 6 is the record of a pagan king becoming, without ever converting,
              the instrument God used to finish His own house.</strong>
            </p>
            <p>
              Here is the chapter in order: the search through the archives, the decree itself
              read out in full, Darius&apos;s new order protecting and funding the builders, the
              penalty attached to anyone who touches the work, the temple finished and dedicated,
              and a Passover kept by a community wider than just the returned exiles.
            </p>
            <p>Read it as the record of an old promise finally catching up to the present.</p>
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
            <ArticleLink href="/blog/ezra-5-explained">Ezra 5</ArticleLink> ended mid request.
            Tatnai, the Persian governor, had watched the rebuilding resume, questioned the
            builders, and sent Darius a fair, factual letter asking him to check the royal
            archives for a decree the Jews claimed Cyrus had made decades earlier. The chapter
            closed with the answer still unknown to everyone inside the story.
          </p>
          <p>
            📌 <strong>Ezra 6 is that search actually happening, and the answer coming back.</strong>{" "}
            Nothing in the governor&apos;s letter is wasted. Every detail he reported becomes part
            of how the next king responds.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Ezra 6 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. The Search, and Where the Scroll Turns Up (verses 1 and 2)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Darius does exactly what Tatnai asked. He just does not look where anyone expected.</p>
        </div>
        <VerseQuote
          text="Then Darius the king made a decree, and search was made in the house of the rolls, where the treasures were laid up in Babylon."
          reference="Ezra 6:1"
        />
        <VerseQuote
          text="And there was found at Achmetha, in the palace that is in the province of the Medes, a roll, and therein was a record thus written:"
          reference="Ezra 6:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>The search starts in Babylon and ends in Achmetha.</strong> Achmetha is
            better known today as Ecbatana, a summer capital of the Median and Persian kings far
            north of Babylon. The decree had not been filed with the rest of Babylon&apos;s
            records. It had traveled with the court itself, which is likely exactly why it took a
            real search, not a quick lookup, to find it.
          </p>
          <p>
            📌 <strong>The Jews had been telling the truth the whole time.</strong> Nothing about
            their account in the last chapter needed correcting once the actual document surfaced.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The Decree Itself, Read Out in Full (verses 3 to 5)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The record found at Achmetha is quoted directly, in Cyrus&apos;s own words.</p>
        </div>
        <VerseQuote
          text="In the first year of Cyrus the king the same Cyrus the king made a decree concerning the house of God at Jerusalem, Let the house be builded, the place where they offered sacrifices, and let the foundations thereof be strongly laid; the height thereof threescore cubits, and the breadth thereof threescore cubits;"
          reference="Ezra 6:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Threescore means sixty.</strong> Sixty cubits of height and sixty cubits of
            breadth is a striking set of numbers next to Solomon&apos;s original temple, which{" "}
            <ArticleLink href="/blog/1-kings-6-explained">1 Kings 6</ArticleLink> describes
            as sixty cubits long, twenty cubits broad, and thirty cubits high. The figures in
            Cyrus&apos;s decree do not line up neatly with Solomon&apos;s actual building, and
            Bible teachers are honestly divided on why: some read this as an authorized maximum
            size rather than a precise blueprint, others suspect the numbers suffered in copying
            over the centuries. The text itself does not explain the gap.
          </p>
        </div>
        <VerseQuote
          text="With three rows of great stones, and a row of new timber: and let the expenses be given out of the king's house:"
          reference="Ezra 6:4"
        />
        <VerseQuote
          text="And also let the golden and silver vessels of the house of God, which Nebuchadnezzar took forth out of the temple which is at Jerusalem, and brought unto Babylon, be restored, and brought again unto the temple which is at Jerusalem, every one to his place, and place them in the house of God."
          reference="Ezra 6:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Verse 5 is not a new instruction. It is Cyrus&apos;s decree repeating what{" "}
            <ArticleLink href="/blog/ezra-1-explained">Ezra 1</ArticleLink> already recorded him
            doing: handing back the very vessels Nebuchadnezzar had carried off, each one returned
            to the exact place it had been taken from. The paperwork and the earlier narrative
            match each other detail for detail.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Darius Goes Further Than Confirming (verses 6 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Having found Cyrus&apos;s decree, Darius does not simply file a reply. He writes new
            orders of his own, addressed directly to the men who asked the question.
          </p>
        </div>
        <VerseQuote
          text="Now therefore, Tatnai, governor beyond the river, Shetharboznai, and your companions the Apharsachites, which are beyond the river, be ye far from thence:"
          reference="Ezra 6:6"
        />
        <VerseQuote
          text="Let the work of this house of God alone; let the governor of the Jews and the elders of the Jews build this house of God in his place."
          reference="Ezra 6:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;Be ye far from thence&quot; is not a mild suggestion.</strong>{" "}
            Darius orders his own governor to stay away from the project entirely. The honest,
            favorable report Tatnai sent up the chain last chapter ends up working directly in the
            builders&apos; favor.
          </p>
          <p>Then Darius goes further than protection. He adds funding.</p>
        </div>
        <VerseQuote
          text="Moreover I make a decree what ye shall do to the elders of these Jews for the building of this house of God: that of the king's goods, even of the tribute beyond the river, forthwith expenses be given unto these men, that they be not hindered."
          reference="Ezra 6:8"
        />
        <VerseQuote
          text="And that which they have need of, both young bullocks, and rams, and lambs, for the burnt offerings of the God of heaven, wheat, salt, wine, and oil, according to the appointment of the priests which are at Jerusalem, let it be given them day by day without fail:"
          reference="Ezra 6:9"
        />
        <VerseQuote
          text="That they may offer sacrifices of sweet savours unto the God of heaven, and pray for the life of the king, and of his sons."
          reference="Ezra 6:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Verse 10 states Darius&apos;s real motive plainly, and it is not devotion
            to the LORD.</strong> He wants the Jews praying for him and his sons. A Persian king
            is funding the worship of a God he does not personally serve, because a
            well cared for temple in his territory meant a people more likely to stay loyal and
            keep praying for the throne. God uses the arrangement anyway.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. A Decree With a Penalty Attached (verses 11 and 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Darius closes his order the way Persian royal decrees often closed: with teeth.</p>
        </div>
        <VerseQuote
          text="Also I have made a decree, that whosoever shall alter this word, let timber be pulled down from his house, and being set up, let him be hanged thereon; and let his house be made a dunghill for this."
          reference="Ezra 6:11"
        />
        <VerseQuote
          text="And the God that hath caused his name to dwell there destroy all kings and people, that shall put to their hand to alter and to destroy this house of God which is at Jerusalem. I Darius have made a decree; let it be done with speed."
          reference="Ezra 6:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>The penalty is severe on purpose.</strong> A beam torn from the violator&apos;s
            own house becomes the instrument of his execution, and the house itself is leveled
            into a dunghill. This is the language of a king who wants no official in his own
            territory to treat this order as optional.
          </p>
          <p>
            📌 <strong>Notice who Darius calls on to enforce the deeper threat.</strong> He does
            not simply ask his own gods to back him up. He asks the God whose name dwells in that
            house, Israel&apos;s own God, to destroy anyone who tries to undo this decree. A pagan
            emperor is, in his own words, putting the LORD in charge of the consequences.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Obedience, Completion, and a Joyful Dedication (verses 13 to 18)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The order is given. What happens next is immediate, and it is not grudging.</p>
        </div>
        <VerseQuote
          text="Then Tatnai, governor on this side the river, Shetharboznai, and their companions, according to that which Darius the king had sent, so they did speedily."
          reference="Ezra 6:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The same governor who had come asking hard questions one chapter earlier now
            carries out the king&apos;s order on behalf of the very people he once questioned, and
            he does it &quot;speedily,&quot; with no sign of resentment recorded anywhere in the
            text.
          </p>
        </div>
        <VerseQuote
          text="And the elders of the Jews builded, and they prospered through the prophesying of Haggai the prophet and Zechariah the son of Iddo. And they builded, and finished it, according to the commandment of the God of Israel, and according to the commandment of Cyrus, and Darius, and Artaxerxes king of Persia."
          reference="Ezra 6:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Three sources of authority stand behind one finished building.</strong> God
            commanded it through His prophets, and three separate Persian kings backed it with
            their own decrees across years that this single sentence compresses into one breath.
          </p>
        </div>
        <VerseQuote
          text="And this house was finished on the third day of the month Adar, which was in the sixth year of the reign of Darius the king."
          reference="Ezra 6:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 From the first return under Cyrus to this finished building runs about twenty
            years, most of it spent stalled by discouragement rather than construction. A date
            this exact, down to the day of the month, marks how much this moment mattered to the
            people recording it.
          </p>
        </div>
        <VerseQuote
          text="And the children of Israel, the priests, and the Levites, and the rest of the children of the captivity, kept the dedication of this house of God with joy,"
          reference="Ezra 6:16"
        />
        <VerseQuote
          text="And offered at the dedication of this house of God an hundred bullocks, two hundred rams, four hundred lambs; and for a sin offering for all Israel, twelve he goats, according to the number of the tribes of Israel."
          reference="Ezra 6:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Twelve goats for twelve tribes, even though most of those tribes had no
            organized presence in Jerusalem anymore.</strong> The returned community was mainly
            Judah and Benjamin, yet the sin offering is counted for the whole nation, a small
            community still thinking of itself as the full twelve tribes of Israel, not just the
            fraction that made the journey home.
          </p>
        </div>
        <VerseQuote
          text="And they set the priests in their divisions, and the Levites in their courses, for the service of God, which is at Jerusalem; as it is written in the book of Moses."
          reference="Ezra 6:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;As it is written in the book of Moses&quot; covers more ground than
            it first sounds.</strong> The actual division of priests and Levites into rotating
            courses is{" "}
            <ArticleLink href="/blog/1-chronicles-23-explained">David&apos;s organization</ArticleLink>{" "}
            from generations after Moses. Ezra credits the underlying law of priestly service to
            Moses while the specific rotation schedule came later, the same way the earlier
            foundation ceremony back in Ezra 3 followed &quot;the ordinance of David&quot; for its
            own trumpets and cymbals.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Passover Kept by a Wider Community Than Expected (verses 19 to 22)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Less than six weeks after the dedication, the community keeps the oldest feast on the
            calendar.
          </p>
        </div>
        <VerseQuote
          text="And the children of the captivity kept the passover upon the fourteenth day of the first month."
          reference="Ezra 6:19"
        />
        <VerseQuote
          text="For the priests and the Levites were purified together, all of them were pure, and killed the passover for all the children of the captivity, and for their brethren the priests, and for themselves."
          reference="Ezra 6:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The fourteenth day of the first month is the date{" "}
            <ArticleLink href="/blog/exodus-12-explained">Exodus 12</ArticleLink> originally fixed
            for Passover, kept here on the same calendar date generations after the first Passover
            in Egypt. &quot;Purified together&quot; echoes the careful, large scale purification
            Hezekiah&apos;s priests undertook before his own restored Passover in 2 Chronicles
            30, generations earlier, another moment when worship had to be rebuilt almost from
            scratch.
          </p>
          <p>Then verse 21 widens the guest list in a way earlier chapters did not expect.</p>
        </div>
        <VerseQuote
          text="And the children of Israel, which were come again out of captivity, and all such as had separated themselves unto them from the filthiness of the heathen of the land, to seek the LORD God of Israel, did eat,"
          reference="Ezra 6:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This is not the same offer that got refused in{" "}
            <ArticleLink href="/blog/ezra-4-explained">Ezra 4</ArticleLink>.</strong> There, people
            who mixed worship of the LORD with other gods asked to join the building project and
            were turned away. Here, people already living in the land who had actually turned from
            that mixed worship, &quot;separated themselves... from the filthiness of the
            heathen,&quot; to seek the LORD alone are welcomed to the table. The line was never
            about ancestry. It was always about which God a person actually served.
          </p>
        </div>
        <VerseQuote
          text="And kept the feast of unleavened bread seven days with joy: for the LORD had made them joyful, and turned the heart of the king of Assyria unto them, to strengthen their hands in the work of the house of God, the God of Israel."
          reference="Ezra 6:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>&quot;King of Assyria&quot; is a striking label for Darius, a Persian king
            who never ruled Assyria&apos;s empire at all.</strong> The last chapter already called
            Cyrus &quot;king of Babylon&quot; the same way, once his empire absorbed
            Babylon&apos;s throne. Persia had likewise swallowed the old Assyrian territory
            generations earlier, so the title travels with the land and the throne rather than the
            original nation. Seven days of joy, the feast of unleavened bread Leviticus 23
            commands alongside Passover, closes the chapter.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions Ezra 6 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does Cyrus&apos;s decree give the temple sixty cubits of height and
            sixty cubits of breadth, when Solomon&apos;s original temple was sixty cubits long,
            twenty broad, and thirty high?</strong> What the text says: Ezra 6:3 quotes the
            decree&apos;s exact numbers, sixty cubits for height and sixty for breadth, while 1
            Kings 6:2 gives Solomon&apos;s temple as sixty long, twenty broad, and thirty high.
            How this is read: the two sets of figures do not describe the same shape, and Bible
            teachers are genuinely divided on why. Some read Cyrus&apos;s decree as authorizing a
            maximum allowable size funded by the treasury rather than an exact architectural copy
            of Solomon&apos;s building. Others suspect a number was altered somewhere in the long
            copying history of the text. Ezra does not stop to settle it, and neither should a
            reader pretend more certainty than the text itself offers.
          </p>
          <p>
            <strong>Why would a Persian emperor threaten execution and property destruction to
            protect a temple built for a God he did not worship?</strong> What the text says:
            Ezra 6:11 and 12 set a penalty of execution on a beam torn from the violator&apos;s own
            house, his home turned into a dunghill, and a plea that Israel&apos;s own God destroy
            any king or people who interferes. How this is read: Darius&apos;s stated reason in
            verse 10 is political, not devotional: a secure, functioning temple meant a people
            praying for his throne and his sons. The severity matches how ancient royal decrees
            commonly closed, with a curse formula meant to be taken seriously by every official in
            the empire, not evidence that Darius had become a worshiper of the LORD himself.
          </p>
          <p>
            <strong>Why does verse 14 credit the temple&apos;s completion to Cyrus, Darius, and
            Artaxerxes together, when Artaxerxes&apos; own part of this book does not begin until
            the next chapter, after the temple here is already finished?</strong> What the text
            says: Ezra 6:14 names all three kings in one sentence, and verse 15 then dates the
            building&apos;s completion to the sixth year of Darius, years before Artaxerxes sends
            Ezra to Jerusalem in Ezra 7. How this is read: Ezra is writing this book with the
            benefit of hindsight, after Artaxerxes&apos; later decree had already strengthened and
            protected the temple&apos;s ongoing worship. Verse 14 credits the full sweep of
            Persian kings whose decrees supported the house of God across its history, not a claim
            that Artaxerxes had any part in authorizing the building before it stood finished.
          </p>
          <p>
            <strong>Who are the people in verse 21 who had &quot;separated themselves... from the
            filthiness of the heathen of the land&quot; to join the Passover meal?</strong> What
            the text says: verse 21 distinguishes &quot;the children of Israel, which were come
            again out of captivity&quot; from a second group, people already in the land who had
            turned from pagan practice to seek the LORD. How this is read: these were not the same
            neighbors refused in Ezra 4, who wanted to mix the LORD with other gods while keeping
            their old worship intact. These are people who actually abandoned that mixed worship.
            The community that said no to syncretism said yes to genuine conversion, which shows
            the line in Ezra 4 was drawn over worship, not ancestry.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From Ezra 6
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Ezra 6:7</h3>
        <VerseQuote
          text="Let the work of this house of God alone; let the governor of the Jews and the elders of the Jews build this house of God in his place."
          reference="Ezra 6:7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The order that ends sixteen years of discouragement in one sentence, aimed straight at
          the governor who had every legal right to keep asking questions.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Ezra 6:10</h3>
        <VerseQuote
          text="That they may offer sacrifices of sweet savours unto the God of heaven, and pray for the life of the king, and of his sons."
          reference="Ezra 6:10"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A pagan king&apos;s own honest motive for funding Israel&apos;s worship, and proof that
          God does not need pure motives in a ruler to accomplish His purposes through one.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Ezra 6:14</h3>
        <VerseQuote
          text="And the elders of the Jews builded, and they prospered through the prophesying of Haggai the prophet and Zechariah the son of Iddo. And they builded, and finished it, according to the commandment of the God of Israel, and according to the commandment of Cyrus, and Darius, and Artaxerxes king of Persia."
          reference="Ezra 6:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Prophecy and empire named in the same breath, God&apos;s word and three kings&apos;
          decrees both standing behind the same finished building.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Ezra 6:16</h3>
        <VerseQuote
          text="And the children of Israel, the priests, and the Levites, and the rest of the children of the captivity, kept the dedication of this house of God with joy,"
          reference="Ezra 6:16"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The word the chapter keeps returning to for a project that took twenty years and
          survived discouragement, opposition, and a long silence: joy.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Ezra 6:22</h3>
        <VerseQuote
          text="And kept the feast of unleavened bread seven days with joy: for the LORD had made them joyful, and turned the heart of the king of Assyria unto them, to strengthen their hands in the work of the house of God, the God of Israel."
          reference="Ezra 6:22"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The chapter&apos;s own explanation for everything that just happened: not Persian policy
          alone, but the LORD turning a foreign king&apos;s heart toward His people&apos;s work.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Ezra 6
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is Ezra 6 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          King Darius searches the royal archives, finds Cyrus&apos;s original decree authorizing
          the temple, and issues his own order protecting the builders, funding the work, and
          setting a harsh penalty for anyone who interferes. The temple is finished, dedicated with
          joy, and a Passover is kept by a community wider than just the returned exiles.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Where was Cyrus&apos;s decree found?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Not in Babylon, where the search began. Verse 2 says it turned up at Achmetha, also
          known as Ecbatana, a summer capital of the Median and Persian kings. The document had
          traveled with the royal court rather than staying filed with Babylon&apos;s other
          records.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Darius fund the temple himself?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 8 orders expenses paid out of royal tribute collected from the region, and verse
          10 gives the reason directly: so the Jews would offer sacrifices and pray for the king
          and his sons. His motive was political loyalty, not personal faith in Israel&apos;s God.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was the penalty for disobeying Darius&apos;s decree?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 11 orders a beam pulled from the violator&apos;s own house, used to execute him,
          with his house then leveled into a dunghill. It is among the harshest penalties attached
          to any royal decree in the Old Testament, a sign of how seriously Darius wanted this
          order enforced.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How long did it take to finish the temple?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 15 dates its completion to the third day of the month Adar, the sixth year of
          Darius, roughly twenty years after the first exiles returned under Cyrus. Most of that
          time was spent stalled rather than building, until the prophets Haggai and Zechariah
          pushed the work forward again.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why were twelve goats offered at the dedication?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 17 explains it directly: one sin offering goat for each of the twelve tribes of
          Israel, even though the returned community was mainly Judah and Benjamin. The sacrifice
          treated the whole nation as present, not just the portion that had actually made the
          journey home.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who were the people who joined the Passover in verse 21?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          People already living in the land, not among the returned exiles, who had turned away
          from pagan practice to seek the LORD. They are distinct from the neighbors refused in
          Ezra 4, who wanted to mix the LORD with other gods rather than abandon that mixed
          worship entirely.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why is Darius called the king of Assyria in verse 22?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Persia had absorbed Assyria&apos;s former territory generations earlier, the same way
          Cyrus is called king of Babylon in Ezra 5 after conquering it. The title follows the
          land and the throne rather than the nation that originally held it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Does Ezra 6 mean the temple matched Solomon&apos;s exactly?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Not necessarily. The dimensions in Cyrus&apos;s decree, sixty cubits of height and sixty
          of breadth, do not match Solomon&apos;s original temple in 1 Kings 6. Scholars are
          divided on why, and the text does not resolve the difference itself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens after Ezra 6?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The book jumps forward decades to a new king, Artaxerxes, and a new central figure, Ezra
          the priest and scribe himself, whose journey to Jerusalem and reforms fill the rest of
          the book starting in Ezra 7.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Ezra 6 closes a story that opened all the way back in Ezra 1, and it closes it with joy.</p>
          <p>
            📌 <strong>What was true all along eventually surfaces.</strong> The decree the Jews
            had been resting on for years was exactly where they said it was, filed under a king
            who had been dead for decades.
          </p>
          <p>
            📌 <strong>God can run His purposes through a ruler who never serves Him.</strong>{" "}
            Darius funded the temple to keep a province loyal, and that self interested decision
            still finished God&apos;s house.
          </p>
          <p>
            📌 <strong>The door that closed in Ezra 4 was never closed to everyone.</strong> It
            stayed open to anyone willing to actually turn from mixed worship, which is exactly
            what the Passover guests in this chapter did.
          </p>
          <p>You are probably not waiting on a king to search an archive for you this week.</p>
          <p>So here is your one next step.</p>
          <p>
            Name the thing you have been resting on an old promise for, and let Ezra 6 remind you
            that a promise does not expire just because the wait has gone on longer than you
            planned.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
