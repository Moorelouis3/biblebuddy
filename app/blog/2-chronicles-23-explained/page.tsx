import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-23-explained", {
  title: "2 Chronicles 23 Explained: The Day the Hidden King Was Crowned",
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

export default function TwoChroniclesTwentyThreeExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-23-explained"
      title={<>📖 2 Chronicles 23 Explained: The Day the Hidden King Was Crowned</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>For six years, a seven year old boy has lived inside the temple, hidden from the one woman who wants him dead.</p>
            <p>Then, in a single day, a priest arms the Levites, crowns the boy, and has the usurper dragged out into the street.</p>
            <p>
              <strong>2 Chronicles 23 explained</strong> is the chapter where everything the previous chapter barely
              managed to save finally gets acted on. Jehoiada the priest, married to the woman who smuggled Joash out
              of the massacre, spends a chapter turning a secret into a coronation, and a coronation into the end of
              six years of a stolen throne.
            </p>
            <p>Maybe you only know this chapter as the one where the wicked queen finally gets what is coming to her.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Jehoiada need an army of Levites just to crown a child?</li>
            <li>❓ Why can Athaliah not be killed inside the temple she is standing in?</li>
            <li>❓ What does it mean that the boy king is given a &quot;testimony&quot; along with his crown?</li>
            <li>❓ And why does the chapter end with the whole city suddenly calm again?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter is not really about one dramatic afternoon. It is about what it costs to
              undo six years of a stolen throne without the whole nation falling apart in the process.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order. The secret alliance Jehoiada builds before anyone
              outside the temple knows, the careful plan that puts armed Levites everywhere Athaliah is not, the
              crowning itself, the one word she screams when she finally understands what is happening, the death
              sentence that cannot be carried out where she is standing, and the quiet that settles over Jerusalem
              once it is over.
            </p>
            <p>Read it as the chapter where a hidden promise finally gets to stop hiding.</p>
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
            <ArticleLink href="/blog/2-chronicles-22-explained">2 Chronicles 22</ArticleLink> ended on the
            narrowest possible margin. Ahaziah was dead, swept into Jehu&apos;s purge of Ahab&apos;s house.
            Athaliah, his own mother, had responded by murdering every other member of the royal family she could
            reach, trying to end David&apos;s line in a single afternoon. One infant, Joash, survived only because
            his aunt Jehoshabeath stole him out of the slaughter and hid him in the house of God. That chapter
            closed with six words carrying the weight of the whole story: hidden six years, and Athaliah reigned
            over the land.
          </p>
          <p>
            📌 <strong>Chapter 23 opens in year seven, the year the hiding stops.</strong> Jehoshabeath&apos;s
            husband, Jehoiada the priest, is the man who spends this chapter turning a six year secret into an
            actual kingdom.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 23 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Priest Builds an Alliance Before Anyone Else Knows (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with a date that matters, and a list of names that matters just as much.</p>
        </div>
        <VerseQuote
          text="And in the seventh year Jehoiada strengthened himself, and took the captains of hundreds, Azariah the son of Jeroham, and Ishmael the son of Jehohanan, and Azariah the son of Obed, and Maaseiah the son of Adaiah, and Elishaphat the son of Zichri, into covenant with him."
          reference="2 Chronicles 23:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Seven years is exactly how long Joash has been hidden, and &quot;strengthened himself&quot;
            is the same phrase Chronicles used for Jehoram when he murdered his own brothers to secure a throne.</strong>{" "}
            Here the phrase describes the opposite kind of move: a man gathering allies to give a throne back, not
            to grab one. Five captains of hundreds, named individually, are the first people let in on a secret
            that has apparently kept perfectly for six and a half years.
          </p>
        </div>
        <VerseQuote
          text="And they went about in Judah, and gathered the Levites out of all the cities of Judah, and the chief of the fathers of Israel, and they came to Jerusalem."
          reference="2 Chronicles 23:2"
        />
        <VerseQuote
          text="And all the congregation made a covenant with the king in the house of God. And he said unto them, Behold, the king's son shall reign, as the LORD hath said of the sons of David."
          reference="2 Chronicles 23:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice who Jehoiada brings in before he brings in weapons: Levites and family heads, not
            soldiers first.</strong> The first move toward removing a sitting ruler is a covenant made in the
            house of God, not a plot made in a back room. And the reason given is not that Joash is a better
            option or a popular one. It is that this is what the LORD already said about David&apos;s sons, a
            promise{" "}
            <ArticleLink href="/blog/2-samuel-7-explained">God made to David</ArticleLink> generations earlier
            and has kept alive, barely, through every chapter since.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. A Plan Built So No One Has to Fight (verses 4 to 11)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jehoiada does not simply announce the plan. He assigns it, position by position.</p>
        </div>
        <VerseQuote
          text="This is the thing that ye shall do; A third part of you entering on the sabbath, of the priests and of the Levites, shall be porters of the doors;"
          reference="2 Chronicles 23:4"
        />
        <VerseQuote
          text="And a third part shall be at the king's house; and a third part at the gate of the foundation: and all the people shall be in the courts of the house of the LORD."
          reference="2 Chronicles 23:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The sabbath matters here. Priests already rotated duty on the sabbath, so splitting the Levites
            into thirds on that exact day means twice the usual number of armed men are present at once without
            it looking like anything unusual is happening. Athaliah has ruled for six years without apparently
            suspecting a thing, and this is part of why.
          </p>
        </div>
        <VerseQuote
          text="But let none come into the house of the LORD, save the priests, and they that minister of the Levites; they shall go in, for they are holy: but all the people shall keep the watch of the LORD."
          reference="2 Chronicles 23:6"
        />
        <VerseQuote
          text="And the Levites shall compass the king round about, every man with his weapons in his hand; and whosoever else cometh into the house, he shall be put to death: but be ye with the king when he cometh in, and when he goeth out."
          reference="2 Chronicles 23:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Only the ordained can enter the holy spaces, the same restriction{" "}
            <ArticleLink href="/blog/numbers-18-explained">God gave Israel in the wilderness</ArticleLink> long
            before there was a temple to guard.</strong> Jehoiada is not improvising a security plan on the fly.
            He is applying a rule that has governed who may approach the LORD&apos;s house since Moses, and using
            it to make sure the one person who absolutely cannot be allowed in is kept out by law before she is
            ever kept out by force.
          </p>
        </div>
        <VerseQuote
          text="So the Levites and all Judah did according to all things that Jehoiada the priest had commanded, and took every man his men that were to come in on the sabbath, with them that were to go out on the sabbath: for Jehoiada the priest dismissed not the courses."
          reference="2 Chronicles 23:8"
        />
        <VerseQuote
          text="Moreover Jehoiada the priest delivered to the captains of hundreds spears, and bucklers, and shields, that had been king David's, which were in the house of God."
          reference="2 Chronicles 23:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 David&apos;s own weapons, stored in the temple for generations, arm the men protecting David&apos;s
            last surviving heir. The same king whose covenant this coronation is fulfilling supplies the hardware
            for his own promise to be kept.
          </p>
        </div>
        <VerseQuote
          text="And he set all the people, every man having his weapon in his hand, from the right side of the temple to the left side of the temple, along by the altar and the temple, by the king round about."
          reference="2 Chronicles 23:10"
        />
        <VerseQuote
          text="Then they brought out the king's son, and put upon him the crown, and gave him the testimony, and made him king. And Jehoiada and his sons anointed him, and said, God save the king."
          reference="2 Chronicles 23:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;Gave him the testimony&quot; is easy to read past. It almost certainly means a written copy
            of God&apos;s law was placed in the boy king&apos;s hands along with the crown, the same requirement{" "}
            <ArticleLink href="/blog/deuteronomy-17-explained">God laid on every future king of Israel</ArticleLink>{" "}
            centuries earlier: write out a copy of the law for himself and read it all his days. Joash becomes
            king with a crown in one hand and Scripture in the other, before he is old enough to understand either
            one.
          </p>
          <p>
            📌 <strong>&quot;God save the king&quot; is the exact cry{" "}
            <ArticleLink href="/blog/1-kings-1-explained">Judah shouted at Solomon&apos;s own
            coronation</ArticleLink>, generations earlier.</strong> The line that nearly went extinct one chapter
            ago is crowned with the same words that once crowned its most glorious king.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Treason, Treason (verses 12 and 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Six years of a stolen throne end the moment the noise reaches the palace.</p>
        </div>
        <VerseQuote
          text="Now when Athaliah heard the noise of the people running and praising the king, she came to the people into the house of the LORD:"
          reference="2 Chronicles 23:12"
        />
        <VerseQuote
          text="And she looked, and, behold, the king stood at his pillar at the entering in, and the princes and the trumpets by the king: and all the people of the land rejoiced, and sounded with trumpets, also the singers with instruments of musick, and such as taught to sing praise. Then Athaliah rent her clothes, and said, Treason, Treason."
          reference="2 Chronicles 23:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Read that word again, and notice who is actually saying it.</strong> Athaliah seized the
            throne through a massacre of her own grandchildren. The boy she is looking at now is the rightful
            king she tried to murder as an infant. And the word she screams is &quot;treason,&quot; as if the
            crime being committed is against her. &quot;The king stood at his pillar&quot; marks the spot kings
            of Judah customarily stood at their coronation, the detail that tells Athaliah in one glance exactly
            what she is looking at.
          </p>
          <p>
            💡 Every detail she sees, the trumpets, the singers, the princes positioned exactly where royal
            ceremony calls for them, has been building toward this moment for six years without her noticing a
            single piece of it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Not in the House of the LORD (verses 14 and 15)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jehoiada&apos;s response is immediate, and it comes with one very specific instruction.</p>
        </div>
        <VerseQuote
          text="Then Jehoiada the priest brought out the captains of hundreds that were set over the host, and said unto them, Have her forth of the ranges: and whoso followeth her, let him be slain with the sword. For the priest said, Slay her not in the house of the LORD."
          reference="2 Chronicles 23:14"
        />
        <VerseQuote
          text="So they laid hands on her; and when she was come to the entering of the horse gate by the king's house, they slew her there."
          reference="2 Chronicles 23:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Jehoiada will not let Athaliah&apos;s death happen one step inside the temple, even though
            she is standing in it right now and even though she has already shed far more blood than this
            execution ever will.</strong> The same instinct that kept the palace nursery holy enough to hide a
            baby for six years keeps the sanctuary clean of this death sentence too. She is walked out, past the
            horse gate, into ordinary ground, before judgment is finally carried out.
          </p>
          <p>
            👀 This is the second time in two chapters that a priest&apos;s wife and a priest&apos;s own house
            protect what the royal family could not protect for itself. Jehoshabeath hid the child in the temple.
            Jehoiada refuses to let the temple be stained by the death of the woman who hunted him.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. A Covenant Renewed, A House of Baal Torn Down (verses 16 and 17)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Removing Athaliah is only half of what this chapter sets right.</p>
        </div>
        <VerseQuote
          text="And Jehoiada made a covenant between him, and between all the people, and between the king, that they should be the LORD's people."
          reference="2 Chronicles 23:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>There are two different covenants in this one chapter, and they are not the same
            thing.</strong> Verse 3 was a covenant to put Joash on the throne. Verse 16 is a covenant about who
            the whole nation actually belongs to. A new king on the right throne means nothing by itself if the
            people underneath him never renew their own loyalty to the God that throne was always supposed to
            represent.
          </p>
        </div>
        <VerseQuote
          text="Then all the people went to the house of Baal, and brake it down, and brake his altars and his images in pieces, and slew Mattan the priest of Baal before the altars."
          reference="2 Chronicles 23:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Athaliah brought the house of Ahab&apos;s religion into Judah along with her marriage, and
            apparently built it a literal temple in Jerusalem during her six year reign. The same crowd that just
            shouted &quot;God save the king&quot; walks straight from that celebration to tearing the building
            down, altar by altar, with the same energy they just used to crown Joash.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The House of the LORD Set Back in Order (verses 18 and 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jehoiada&apos;s last act in this chapter is the least dramatic one, and maybe the most lasting.</p>
        </div>
        <VerseQuote
          text="Also Jehoiada appointed the offices of the house of the LORD by the hand of the priests the Levites, whom David had distributed in the house of the LORD, to offer the burnt offerings of the LORD, as it is written in the law of Moses, with rejoicing and with singing, as it was ordained by David."
          reference="2 Chronicles 23:18"
        />
        <VerseQuote
          text="And he set the porters at the gates of the house of the LORD, that none which was unclean in any thing should enter in."
          reference="2 Chronicles 23:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 For six years, worship in Jerusalem had almost certainly drifted under a queen who built temples to
            Baal. Jehoiada does not simply remove the problem and walk away. He restores the exact structure
            David originally set up generations earlier, offering by offering, gatekeeper by gatekeeper, as if a
            coup is only finished once ordinary worship is running again.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. The City Was Quiet (verses 20 and 21)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes with the boy actually sitting where he was crowned to sit.</p>
        </div>
        <VerseQuote
          text="And he took the captains of hundreds, and the nobles, and the governors of the people, and all the people of the land, and brought down the king from the house of the LORD: and they came through the high gate into the king's house, and set the king upon the throne of the kingdom."
          reference="2 Chronicles 23:20"
        />
        <VerseQuote
          text="And all the people of the land rejoiced: and the city was quiet, after that they had slain Athaliah with the sword."
          reference="2 Chronicles 23:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The whole chapter moves from a secret, to a coronation, to a death sentence, to a torn
            down temple, to one short sentence: the city was quiet.</strong> Six years of Athaliah&apos;s rule
            ends not in a civil war or a riot, but in quiet, because every piece of this day was planned, covenant
            by covenant, position by position, so that removing her never required the nation to tear itself
            apart to do it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 23 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does this chapter put so much weight on Levites and covenants when{" "}
            <ArticleLink href="/blog/2-kings-11-explained">2 Kings 11</ArticleLink> tells the same story mainly
            through palace guards and captains?</strong> What the text says: 2 Chronicles 23 names five captains
            of hundreds but spends far more verses on Levites, priestly duties, and two separate covenants than 2
            Kings 11 does for the identical events. How this is read: both accounts agree completely on what
            happened, Athaliah removed, Joash crowned, Baal&apos;s house destroyed, and neither contradicts the
            other on a single fact. Kings, writing mainly political history, highlights the royal guard securing
            the palace. Chronicles, written for a nation rebuilding its relationship with God after the exile,
            highlights the priesthood and the covenant because that is the detail its original readers most
            needed to see: a throne restored the same way true worship gets restored, through the Levites doing
            exactly what the law already required of them.
          </p>
          <p>
            <strong>Why can Athaliah not be executed inside the temple, when she has already murdered her own
            grandchildren without any such restriction?</strong> What the text says: verse 14 has Jehoiada give
            one explicit instruction, take her out of the ranges and do not slay her in the house of the LORD.
            How this is read: the command protects the holiness of the space, not Athaliah herself. The same
            principle that kept ordinary people out of the temple&apos;s holy areas in verse 6 applies here too;
            bloodshed, even justified bloodshed, does not belong inside the sanctuary. Her death is not softened
            or delayed, only moved a short distance to ground where it will not defile the house she has already
            tried to take from God&apos;s own line.
          </p>
          <p>
            <strong>Is killing Mattan the priest of Baal at his own altars a double standard, since Jehoiada just
            refused to let blood touch the house of the LORD?</strong> What the text says: verse 17 places
            Mattan&apos;s death at the altars of a different building entirely, the house of Baal the crowd has
            just torn down, not the temple of the LORD. How this is read: the two locations are treated by
            completely different rules on purpose. The LORD&apos;s house is kept clean of any bloodshed, including
            judgment that is fully deserved. Baal&apos;s house gets torn down and its priest killed at its own
            altars because the text is drawing as sharp a contrast as possible between the two buildings, one
            protected even from justified violence, the other destroyed along with everyone serving at it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 23
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 23:3</h3>
        <VerseQuote
          text="And all the congregation made a covenant with the king in the house of God. And he said unto them, Behold, the king's son shall reign, as the LORD hath said of the sons of David."
          reference="2 Chronicles 23:3"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that turns six years of hiding into a plan, grounded entirely in a promise God made to David
          generations before Athaliah ever sat on his throne.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 23:11</h3>
        <VerseQuote
          text="Then they brought out the king's son, and put upon him the crown, and gave him the testimony, and made him king. And Jehoiada and his sons anointed him, and said, God save the king."
          reference="2 Chronicles 23:11"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A seven year old crowned with Scripture placed in his hands along with his crown, and the same shout once
          given to Solomon now given to the line nearly erased one chapter earlier.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 23:13</h3>
        <VerseQuote
          text="Then Athaliah rent her clothes, and said, Treason, Treason."
          reference="2 Chronicles 23:13"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A usurper calling the rightful king&apos;s coronation a crime, the clearest picture in the chapter of how
          completely stolen power can turn someone&apos;s sense of right and wrong upside down.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 23:16</h3>
        <VerseQuote
          text="And Jehoiada made a covenant between him, and between all the people, and between the king, that they should be the LORD's people."
          reference="2 Chronicles 23:16"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A reminder that a right king on the right throne still was not the finish line. The nation itself had to
          recommit to whose people it actually was.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 23:21</h3>
        <VerseQuote
          text="And all the people of the land rejoiced: and the city was quiet, after that they had slain Athaliah with the sword."
          reference="2 Chronicles 23:21"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Six years of a stolen throne closed out in one short, almost understated sentence, the quiet that only
          comes after something has actually been set right rather than merely survived.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 23
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 23 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jehoiada the priest ends Athaliah&apos;s six year reign by secretly organizing Levites and officials, then
          crowning the hidden seven year old heir Joash in the temple. Athaliah is executed outside the sanctuary,
          the temple of Baal is torn down, and worship at the house of the LORD is restored to the order David
          originally set up.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Jehoiada?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jehoiada was the high priest of Judah, married to Jehoshabeath, the princess who hid the infant Joash
          during Athaliah&apos;s massacre described in 2 Chronicles 22. He spends this chapter organizing the
          coronation and personally anoints Joash as king.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Jehoiada wait seven years to act?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text does not explain the exact timing, only that it happened in the seventh year. A young child
          needed time to grow enough to be presented publicly, and a plan this coordinated, involving Levites from
          every city of Judah, could not have been organized or kept secret quickly.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was &quot;the testimony&quot; given to Joash?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 11 says Joash was given the testimony along with his crown, almost certainly a written copy of
          God&apos;s law, the same requirement Deuteronomy 17 lays on every king of Israel. He received Scripture
          in his hands at the same moment he received the throne.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why could Athaliah not be killed inside the temple?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 14 has Jehoiada specifically order that she not be slain in the house of the LORD. The sanctuary
          itself was kept free of bloodshed, even an execution the text treats as fully justified, so she was taken
          outside to the horse gate before the sentence was carried out.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Mattan, and why was he killed?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 17 names Mattan as the priest of Baal, killed at the altars of the temple Athaliah&apos;s household
          had apparently built in Jerusalem. His death happens as the crowd tears that building down, in the same
          moment the people renew their covenant to belong to the LORD alone.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How old was Joash when he became king?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          2 Chronicles 24:1, the very next chapter, states he was seven years old when he began to reign. That
          means he was an infant when Jehoshabeath hid him and still a young child when Jehoiada finally crowned
          him here.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does this chapter mention two separate covenants?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 3 records a covenant specifically about putting Joash on the throne. Verse 16 records a different,
          broader covenant that the whole nation would be the LORD&apos;s people. Crowning the right king and
          recommitting the nation to God were treated as two separate steps, not one.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does this chapter connect to the rest of the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          This is the moment the promise God made to David, that his line would always have a descendant on the
          throne, survives its closest call in the entire Old Testament and is publicly restored. Joash&apos;s line
          continues forward through the rest of Judah&apos;s kings, eventually reaching Jesus.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did the people destroy the house of Baal right after crowning the king?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 17 connects the two directly. The covenant in verse 16 committed the nation to belonging to the
          LORD alone, and tearing down the rival temple Athaliah had built was the immediate, practical proof that
          the covenant was not just words.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 23 is the payoff to a promise that spent an entire chapter looking like it might not survive at all.</p>
          <p>
            📌 <strong>A promise kept in secret still has to be acted on in the open eventually.</strong>{" "}
            Jehoiada hid nothing wasteful in those seven years. He used every one of them to build the exact
            alliance this day required.
          </p>
          <p>
            📌 <strong>Removing what is wrong is not the same as restoring what is right.</strong> Athaliah&apos;s
            death and Baal&apos;s temple falling were only half this chapter&apos;s work. Rebuilding ordinary
            worship, offering by offering, was the other half, and it got just as much attention.
          </p>
          <p>
            📌 <strong>Stolen power can make someone call justice a crime.</strong> Athaliah&apos;s own word for
            her removal, treason, is the clearest evidence in the chapter of how far six years on a throne that
            was never hers had bent her view of right and wrong.
          </p>
          <p>You are probably not organizing a coup against anyone this week.</p>
          <p>So here is your one next step.</p>
          <p>
            If you are waiting on a promise that feels six years hidden with nothing visible happening, let
            Jehoiada&apos;s patient planning remind you that a quiet season can still be the exact time something
            real is being prepared, even when nothing on the surface looks like it yet.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
