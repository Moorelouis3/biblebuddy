import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-30-explained", {
  title: "2 Chronicles 30 Explained: Hezekiah Invites a Broken Nation to Passover",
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

export default function TwoChroniclesThirtyExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-30-explained"
      title={<>📖 2 Chronicles 30 Explained: Hezekiah Invites a Broken Nation to Passover</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A king in Jerusalem writes letters to people who mock him before he even finishes sending them.</p>
            <p>
              <strong>2 Chronicles 30 explained</strong> is Hezekiah&apos;s invitation to a Passover the nation had not
              properly kept in generations, sent not only to his own kingdom of Judah but across the border to the
              northern kingdom of Israel, the estranged relatives who had rejected the temple in Jerusalem for over two
              hundred years.
            </p>
            <p>Maybe you have reached out to someone with an honest invitation and gotten laughed at for it.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Hezekiah move the Passover to a month the law never scheduled it for?</li>
            <li>❓ Why do some of the runners get mocked while others actually come?</li>
            <li>❓ How can a crowd eat the Passover while still ceremonially unclean, and not get struck down for it?</li>
            <li>❓ And why does a seven day feast turn into fourteen?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This is the chapter where a king decides that reuniting a broken nation around God matters
              more than keeping the calendar exactly as written.</strong>
            </p>
            <p>
              Here is the chapter in order: the letters sent north and south, the content of Hezekiah&apos;s appeal,
              the mixed response of mockery and humility, the altars torn down before the feast could even start, the
              Passover itself kept by an unclean crowd, Hezekiah&apos;s prayer on their behalf, and the joy that
              follows, bigger than anything Jerusalem had seen in centuries.
            </p>
            <p>Read it as the moment reform stops being about one building and starts being about one whole family of tribes.</p>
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
            <ArticleLink href="/blog/2-chronicles-29-explained">2 Chronicles 29</ArticleLink> showed Hezekiah reopen
            the temple doors his father Ahaz had shut, lead a sixteen day cleansing of the building, and offer a sin
            offering for the whole kingdom. That chapter ended with a detail easy to read past: the king commanded
            the sacrifices to be made &quot;for all Israel,&quot; not only for Judah, even though the northern tribes
            had not been part of his kingdom for two centuries.
          </p>
          <p>
            📌 <strong>Chapter 29 made that offer in sacrifice. Chapter 30 makes it in writing.</strong> Everything
            that follows is Hezekiah acting on the word &quot;all&quot; he had already used before anyone in the
            north had heard a thing about it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 30 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Letters Sent North, Not Just South (verses 1 to 5)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with the scope of the invitation stated plainly, before anything else.</p>
        </div>
        <VerseQuote
          text="And Hezekiah sent to all Israel and Judah, and wrote letters also to Ephraim and Manasseh, that they should come to the house of the LORD at Jerusalem, to keep the passover unto the LORD God of Israel."
          reference="2 Chronicles 30:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Ephraim and Manasseh were two of the largest tribes in the northern kingdom.</strong> Naming
            them by name, rather than just saying Israel, makes clear this letter was meant to reach specific people
            in specific places, not drift vaguely toward a kingdom that had rejected Jerusalem&apos;s worship since{" "}
            <ArticleLink href="/blog/1-kings-8-explained">Solomon&apos;s own temple dedication</ArticleLink> split
            apart under his son.
          </p>
        </div>
        <VerseQuote
          text="For the king had taken counsel, and his princes, and all the congregation in Jerusalem, to keep the passover in the second month."
          reference="2 Chronicles 30:2"
        />
        <VerseQuote
          text="For they could not keep it at that time, because the priests had not sanctified themselves sufficiently, neither had the people gathered themselves together to Jerusalem."
          reference="2 Chronicles 30:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The law set Passover in the first month. Moving it to the second was not a casual decision. It was
            already a real provision inside the law itself, given generations earlier for anyone kept from the feast
            by uncleanness or distance.
          </p>
        </div>
        <VerseQuote
          text="The fourteenth day of the second month at even they shall keep it, and eat it with unleavened bread and bitter herbs."
          reference="Numbers 9:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Read next to <ArticleLink href="/blog/numbers-9-explained">Numbers 9</ArticleLink>, this is
            not Hezekiah bending the rules. It is Hezekiah applying a rule Moses had already given for exactly this
            kind of delay.</strong> The original provision covered individuals defiled by a death or away on a
            journey. Here an entire nation, unprepared after years of neglect, qualifies the same way.
          </p>
          <p>Decree made, Hezekiah sends it out everywhere.</p>
        </div>
        <VerseQuote
          text="So they established a decree to make proclamation throughout all Israel, from Beersheba even to Dan, that they should come to keep the passover unto the LORD God of Israel at Jerusalem: for they had not done it of a long time in such sort as it was written."
          reference="2 Chronicles 30:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Beersheba to Dan is the standard way Scripture names the whole length of the land, south to north. This
            is not a regional notice. It is a call to literally every Israelite town that still existed.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. What the Letter Actually Said (verses 6 to 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter quotes the content of the message the runners carried, and it is worth reading slowly.</p>
        </div>
        <VerseQuote
          text="Ye children of Israel, turn again unto the LORD God of Abraham, Isaac, and Israel, and he will return to the remnant of you, that are escaped out of the hand of the kings of Assyria."
          reference="2 Chronicles 30:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ &quot;The remnant of you, that are escaped&quot; is a quiet, heavy phrase. Assyria had already crushed
            much of the northern kingdom by this point in its history. Hezekiah is not writing to a whole, intact
            nation. He is writing to whoever is left.
          </p>
        </div>
        <VerseQuote
          text="And be not ye like your fathers, and like your brethren, which trespassed against the LORD God of their fathers, who therefore gave them up to desolation, as ye see."
          reference="2 Chronicles 30:7"
        />
        <VerseQuote
          text="Now be ye not stiffnecked, as your fathers were, but yield yourselves unto the LORD, and enter into his sanctuary, which he hath sanctified for ever: and serve the LORD your God, that the fierceness of his wrath may turn away from you."
          reference="2 Chronicles 30:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice what the letter does not do. It does not pretend the past was fine.</strong> It names
            the fathers&apos; trespass and its real cost, desolation visible to anyone looking, before it ever gets
            to the invitation. An honest call back to God does not need to soften what went wrong to be worth
            answering.
          </p>
          <p>Then it ends with the actual reason to come.</p>
        </div>
        <VerseQuote
          text="For if ye turn again unto the LORD, your brethren and your children shall find compassion before them that lead them captive, so that they shall come again into this land: for the LORD your God is gracious and merciful, and will not turn away his face from you, if ye return unto him."
          reference="2 Chronicles 30:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Compassion for captive family members, and a real hope of return, both promised on the single
            condition of turning back. The letter is not a demand for ritual compliance. It is a plea built entirely
            on God&apos;s own character, gracious and merciful, stated as fact rather than as a guess.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Mocked by Some, Humbled by Others (verses 10 to 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The letter does not land the same way everywhere it goes.</p>
        </div>
        <VerseQuote
          text="So the posts passed from city to city through the country of Ephraim and Manasseh even unto Zebulun: but they laughed them to scorn, and mocked them."
          reference="2 Chronicles 30:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>The runners were not ignored. They were ridiculed, to their faces, in town after town.</strong>{" "}
            Scripture does not soften this. A sincere, costly invitation back to God can be met with contempt, and
            that is not a sign the invitation was wrong to send.
          </p>
          <p>But the next verse turns, in the same breath.</p>
        </div>
        <VerseQuote
          text="Nevertheless divers of Asher and Manasseh and of Zebulun humbled themselves, and came to Jerusalem."
          reference="2 Chronicles 30:11"
        />
        <VerseQuote
          text="Also in Judah the hand of God was to give them one heart to do the commandment of the king and of the princes, by the word of the LORD."
          reference="2 Chronicles 30:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 Not every northern town mocked, and not every southern town simply obeyed a royal order out of habit.
            Verse 12 credits one heart in Judah directly to God&apos;s hand, the same way{" "}
            <ArticleLink href="/blog/2-chronicles-29-explained">
              the previous chapter called the Levites&apos; own readiness a work God had prepared
            </ArticleLink>
            . Willing response, in both kingdoms, is traced to the same source.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Clearing Jerusalem Before the Feast Could Start (verses 13 and 14)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>A great crowd gathers in Jerusalem, and before the Passover itself, they take care of something else first.</p>
        </div>
        <VerseQuote
          text="And there assembled at Jerusalem much people to keep the feast of unleavened bread in the second month, a very great congregation."
          reference="2 Chronicles 30:13"
        />
        <VerseQuote
          text="And they arose and took away the altars that were in Jerusalem, and all the altars for incense took they away, and cast them into the brook Kidron."
          reference="2 Chronicles 30:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The brook Kidron is the same dumping ground{" "}
            <ArticleLink href="/blog/2-chronicles-29-explained">the previous chapter</ArticleLink> already used for
            the uncleanness carried out of the temple during the sixteen day cleansing. These altars were almost
            certainly leftovers from Ahaz&apos;s reign, when he built altars &quot;in every corner of Jerusalem.&quot;
            The crowd itself, not just the king&apos;s officials, does this work with their own hands before the
            feast can properly begin.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Passover Kept, Priests Ashamed Into Readiness (verses 15 to 17)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The feast itself finally begins, a month late by the letter of the calendar.</p>
        </div>
        <VerseQuote
          text="Then they killed the passover on the fourteenth day of the second month: and the priests and the Levites were ashamed, and sanctified themselves, and brought in the burnt offerings into the house of the LORD."
          reference="2 Chronicles 30:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Shame moves the priests here, not a command.</strong> Standing in front of a crowd that had
            traveled from as far as Zebulun and Asher, with the people already more ready than they were, the
            priests sanctify themselves on the spot. Being outpaced by someone else&apos;s readiness can do what a
            direct order sometimes cannot.
          </p>
        </div>
        <VerseQuote
          text="For there were many in the congregation that were not sanctified: therefore the Levites had the charge of the killing of the passovers for every one that was not clean, to sanctify them unto the LORD."
          reference="2 Chronicles 30:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Normally a worshipper killed his own Passover lamb. Here the Levites take over that task for anyone
            still ceremonially unclean, a workaround built on the spot to let an unprepared crowd still take part
            rather than turning them away at the door.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. An Unclean Crowd Eats Anyway, and Hezekiah Prays (verses 18 to 20)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Even the Levites&apos; workaround could not cover everyone, and the text says so directly.</p>
        </div>
        <VerseQuote
          text="For a multitude of the people, even many of Ephraim, and Manasseh, Issachar, and Zebulun, had not cleansed themselves, yet did they eat the passover otherwise than it was written. But Hezekiah prayed for them, saying, The good LORD pardon every one"
          reference="2 Chronicles 30:18"
        />
        <VerseQuote
          text="That prepareth his heart to seek God, the LORD God of his fathers, though he be not cleansed according to the purification of the sanctuary."
          reference="2 Chronicles 30:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>&quot;Otherwise than it was written&quot; is the text openly admitting a real violation of the
            law&apos;s own terms, not explaining it away.</strong> Hezekiah does not argue the rule did not apply. He
            prays, asking pardon on the basis of a prepared heart rather than a technically correct ritual. The king
            puts himself between the people and the law&apos;s demand.
          </p>
        </div>
        <VerseQuote
          text="And the LORD hearkened to Hezekiah, and healed the people."
          reference="2 Chronicles 30:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 One short verse answers the whole tension of the previous three. The prayer of a king on behalf of an
            imperfect crowd is heard, and the word &quot;healed&quot; suggests more than forgiveness alone, a real
            mercy covering a real gap in what the people managed to get right.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. Seven Days Becomes Fourteen (verses 21 to 23)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The feast of unleavened bread runs its normal seven days, and then something unplanned happens.</p>
        </div>
        <VerseQuote
          text="And the children of Israel that were present at Jerusalem kept the feast of unleavened bread seven days with great gladness: and the Levites and the priests praised the LORD day by day, singing with loud instruments unto the LORD."
          reference="2 Chronicles 30:21"
        />
        <VerseQuote
          text="And the whole assembly took counsel to keep other seven days: and they kept other seven days with gladness."
          reference="2 Chronicles 30:23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>This is not the first time in Scripture a feast ran seven and seven.</strong>{" "}
            <ArticleLink href="/blog/1-kings-8-explained">Solomon&apos;s own temple dedication</ArticleLink> did the
            exact same thing generations earlier.
          </p>
        </div>
        <VerseQuote
          text="And at that time Solomon held a feast, and all Israel with him, a great congregation, from the entering in of Hamath unto the river of Egypt, before the LORD our God, seven days and seven days, even fourteen days."
          reference="1 Kings 8:65"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Chronicles seems to be drawing a deliberate line back to Solomon&apos;s own all Israel gathering, the
            last time the whole nation had celebrated together like this before it split in two. The length of the
            feast is not a random detail. It is the same shape as the one moment Hezekiah is trying to call the
            nation back toward.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          8. More Joy Than Jerusalem Had Seen Since Solomon (verses 24 to 27)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The scale of what the king and princes provide for the second week is enormous.</p>
        </div>
        <VerseQuote
          text="For Hezekiah king of Judah did give to the congregation a thousand bullocks and seven thousand sheep; and the princes gave to the congregation a thousand bullocks and ten thousand sheep: and a great number of priests sanctified themselves."
          reference="2 Chronicles 30:24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Two thousand bullocks and seventeen thousand sheep, from the king and princes alone, on top of
            whatever the people already brought for the first week. Generosity, not just obedience, carries the
            second half of the feast.
          </p>
        </div>
        <VerseQuote
          text="So there was great joy in Jerusalem: for since the time of Solomon the son of David king of Israel there was not the like in Jerusalem."
          reference="2 Chronicles 30:26"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>That comparison is not casual praise. It spans roughly two and a half centuries.</strong>{" "}
            Every king between Solomon and Hezekiah, good and bad alike, had presided over nothing the writer
            considers equal to this gathering. The chapter closes on the priests blessing the people, their prayer
            described as reaching all the way to heaven.
          </p>
        </div>
        <VerseQuote
          text="Then the priests the Levites arose and blessed the people: and their voice was heard, and their prayer came up to his holy dwelling place, even unto heaven."
          reference="2 Chronicles 30:27"
        />
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 30 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Was it actually lawful to move the Passover to the second month?</strong> What the text says:
            verse 3 states the reason plainly, the priests were not sanctified enough and the people had not
            gathered in time, and Numbers 9:10 and 11 already provided exactly this option for anyone defiled or on
            a journey when the first month&apos;s date arrived. How this is read: Hezekiah is not improvising around
            the law. He is applying a provision Moses already gave, scaled up from individuals to an entire nation
            unprepared after generations of neglect.
          </p>
          <p>
            <strong>How could an unclean crowd eat the Passover and be healed instead of judged, when the law is
            clear that the unclean should be cut off?</strong> What the text says: verse 18 admits directly that many
            ate &quot;otherwise than it was written,&quot; and Hezekiah&apos;s prayer in verses 18 and 19 asks pardon
            specifically for &quot;every one that prepareth his heart to seek God,&quot; even one &quot;not cleansed
            according to the purification of the sanctuary.&quot; How this is read: the text does not pretend this
            was lawful. It presents God answering a king&apos;s intercession with mercy toward a sincere but
            imperfect people, a pattern that shows real character matters more to God than ritual precision alone,
            without ever claiming the ritual itself stopped mattering.
          </p>
          <p>
            <strong>Why does 2 Kings 18 never mention this Passover at all, when it covers the rest of
            Hezekiah&apos;s reign in detail?</strong> What the text says: 2 Kings 18 describes Hezekiah removing the
            high places, breaking the bronze serpent, and rebelling against Assyria, but has no account of a northern
            and southern Passover gathering. How this is read: Kings is tracking the two kingdoms&apos; political and
            military fate side by side and summarizes Hezekiah&apos;s reforms briefly. Chronicles, written for a
            post exile priestly audience focused on worship and the hope of a reunited covenant people, slows down
            exactly here because a Passover drawing Ephraim and Manasseh back to Jerusalem is the clearest sign in
            either book that the broken kingdoms could still be one family again.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 30
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 30:9</h3>
        <VerseQuote
          text="For if ye turn again unto the LORD, your brethren and your children shall find compassion before them that lead them captive, so that they shall come again into this land: for the LORD your God is gracious and merciful, and will not turn away his face from you, if ye return unto him."
          reference="2 Chronicles 30:9"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The heart of the whole letter, a promise of mercy built entirely on God&apos;s own character rather than on
          anything the people had yet earned.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 30:12</h3>
        <VerseQuote
          text="Also in Judah the hand of God was to give them one heart to do the commandment of the king and of the princes, by the word of the LORD."
          reference="2 Chronicles 30:12"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Even willing obedience in Judah is credited to God&apos;s own hand, not just to the king&apos;s authority.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 30:18 and 19</h3>
        <VerseQuote
          text="But Hezekiah prayed for them, saying, The good LORD pardon every one That prepareth his heart to seek God, the LORD God of his fathers, though he be not cleansed according to the purification of the sanctuary."
          reference="2 Chronicles 30:18 and 19"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king praying over the exact gap between what the law required and what a sincere, unprepared crowd
          managed to do.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 30:20</h3>
        <VerseQuote text="And the LORD hearkened to Hezekiah, and healed the people." reference="2 Chronicles 30:20" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The shortest verse in the chapter, and the one that answers whether imperfect worship offered honestly can
          still be received.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 30:26</h3>
        <VerseQuote
          text="So there was great joy in Jerusalem: for since the time of Solomon the son of David king of Israel there was not the like in Jerusalem."
          reference="2 Chronicles 30:26"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A joy measured against two and a half centuries of kings, the clearest sign in the chapter of how rare this
          gathering really was.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 30
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 30 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          King Hezekiah sends letters across Judah and into the northern kingdom of Israel, inviting everyone to keep
          the Passover in Jerusalem a month later than usual, since the priests and people were not ready in time.
          Some mock the invitation, others come humbled, and the crowd that gathers keeps a Passover so joyful the
          text says Jerusalem had seen nothing like it since Solomon.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Hezekiah move the Passover to the second month?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 3 says the priests had not sanctified themselves enough and the people had not gathered to Jerusalem
          in time for the first month&apos;s date. Numbers 9:10 and 11 already allowed this exact delay for anyone
          ceremonially unclean or away on a journey, so Hezekiah applied an existing provision rather than inventing
          a new one.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did some people mock Hezekiah&apos;s invitation?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 10 says the runners carrying the letters through Ephraim, Manasseh, and Zebulun were laughed to scorn
          and mocked. The text never explains the mockers&apos; reasoning, only that it happened, alongside others in
          the very same towns who humbled themselves and came.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who were Ephraim and Manasseh, and why does the letter name them specifically?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Ephraim and Manasseh were two of the largest and most influential tribes of the northern kingdom of Israel,
          which had split away from Jerusalem&apos;s rule generations earlier. Naming them directly made the
          invitation concrete rather than a vague gesture toward a whole separated kingdom.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How could people eat the Passover while still unclean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 18 admits plainly that many ate it &quot;otherwise than it was written.&quot; Hezekiah prayed for
          them rather than turning them away, asking God to pardon everyone who prepared their heart to seek Him even
          without the required purification, and verse 20 says the LORD heard that prayer and healed the people.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did the Levites kill the Passover lambs instead of the people themselves?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 17 says many in the congregation were not sanctified, so the Levites took over the task of killing
          the Passover lambs for everyone who was not clean, since an unclean worshipper handling the sacrifice
          himself was not permitted under the law.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did the seven day feast get extended to fourteen days?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 23 says the whole assembly took counsel together and chose to keep another seven days with gladness.
          This mirrors Solomon&apos;s own all Israel feast at the temple&apos;s dedication in 1 Kings 8:65, which also
          ran seven days and seven days, fourteen in all.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does 2 Kings never mention this Passover?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          2 Kings 18 covers Hezekiah&apos;s reforms and his conflict with Assyria but never describes a Passover
          gathering. Chronicles, written with a focus on temple worship and the hope of a reunited covenant people,
          slows down for this event in a way Kings never does for any single feast.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did the northern kingdom of Israel still exist as its own nation at this point?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes, though weakened. Verse 6 describes &quot;the remnant of you, that are escaped out of the hand of the
          kings of Assyria,&quot; showing Assyria had already dealt the northern kingdom serious losses by this time,
          even before its final fall.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What altars did the people tear down in verse 14?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text does not name them directly, but they were almost certainly leftovers from Ahaz&apos;s reign, who
          had built altars to other gods throughout Jerusalem. The crowd cast them into the brook Kidron, the same
          place used to dispose of the temple&apos;s uncleanness one chapter earlier.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is the main lesson of 2 Chronicles 30?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          That an honest invitation back to God can be met with both mockery and humility in the same town, and that
          God responds to a sincere, imperfect response with mercy rather than demanding ritual perfection before He
          will receive someone turning back to Him.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 30 is the chapter where reform stops staying inside Judah&apos;s own borders.</p>
          <p>
            📌 <strong>An honest invitation will get mocked by some and answered by others, often in the very same
            town.</strong> Hezekiah&apos;s letters did not succeed everywhere, and the chapter does not pretend they
            did.
          </p>
          <p>
            📌 <strong>Readiness is not always a requirement for being welcomed.</strong> A crowd that showed up
            without the right preparation still got to keep the feast, because the king chose to pray for them
            rather than turn them away at the door.
          </p>
          <p>
            📌 <strong>A sincere heart, offered honestly to God, matters more than flawless technique.</strong> God
            heard Hezekiah&apos;s prayer and healed a people who had broken the letter of the law while seeking Him
            with everything they had.
          </p>
          <p>You are probably not organizing a national feast this week.</p>
          <p>So here is your one next step.</p>
          <p>
            Think of the one person you have been afraid to invite back because you were not sure they would come,
            and send the invitation anyway, the way Hezekiah did, before you know how it will land.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
