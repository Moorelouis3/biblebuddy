import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-13-explained", {
  title: "2 Chronicles 13 Explained: Outnumbered Two to One, Judah Still Wins",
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

export default function TwoChroniclesThirteenExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-13-explained"
      title={<>📖 2 Chronicles 13 Explained: Outnumbered Two to One, Judah Still Wins</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Four hundred thousand men line up against eight hundred thousand.</p>
            <p>By the math alone, this chapter should end in one paragraph.</p>
            <p>
              <strong>2 Chronicles 13 explained</strong> is the chapter where a brand new king, barely settled on his father&apos;s
              throne, stops the march of an army twice the size of his own to preach a sermon. Abijah does not open with a battle
              plan. He opens with a history lesson about a promise God made to David, and he keeps talking even after he finds out
              the enemy has already surrounded him from behind.
            </p>
            <p>Maybe you know this chapter only for the staggering body count at the end, and skipped past everything that led there.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ What is the &quot;covenant of salt&quot; Abijah mentions in verse 5?</li>
            <li>❓ Why does Abijah keep preaching once he realizes he has been ambushed?</li>
            <li>❓ Did five hundred thousand soldiers really die in a single battle?</li>
            <li>❓ And why does 1 Kings describe this same king so differently?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter is not really about the size of the two armies. It is about what Judah had that Israel had
              given away, and about what happens the moment Judah actually leans on it instead of just claiming it.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the two armies drawn up on Mount Zemaraim, Abijah&apos;s case for why
              the throne and the priesthood belong to Judah and not to golden calves, the ambush sprung behind Judah&apos;s own lines,
              the cry and the shout that turn the battle, and the long shadow that one day leaves over the rest of Jeroboam&apos;s
              reign.
            </p>
            <p>Read it as a question about where your own confidence actually comes from when you are badly outnumbered.</p>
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
            <ArticleLink href="/blog/2-chronicles-12-explained">2 Chronicles 12</ArticleLink> ended with a short, honest verdict on
            Rehoboam: he did evil, because he never prepared his heart to seek the Lord, even after a humbling that spared Jerusalem
            from Shishak&apos;s army. That chapter closed with his death and one plain line left hanging over his whole reign, wars
            between Rehoboam and Jeroboam continually.
          </p>
          <p>
            📌 <strong>This chapter picks up that unfinished war under a new king.</strong> Abijah, the son Rehoboam had already
            marked out as heir, now has to fight the war his father never settled, against the same Jeroboam who tore the kingdom in
            two back in <ArticleLink href="/blog/2-chronicles-10-explained">2 Chronicles 10</ArticleLink>.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 13 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A King Begins His Reign in the Middle of a War (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Chronicles wastes no time on a peaceful introduction.</p>
        </div>
        <VerseQuote
          text="Now in the eighteenth year of king Jeroboam began Abijah to reign over Judah. He reigned three years in Jerusalem. His mother's name also was Michaiah the daughter of Uriel of Gibeah. And there was war between Abijah and Jeroboam."
          reference="2 Chronicles 13:1 and 2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Abijah&apos;s very first sentence as king is about a war he inherited, not one he started.</strong> He did not
            have years to settle in before facing Jeroboam. The fight that closed out his father&apos;s reign is simply still running
            when his own begins.
          </p>
        </div>
        <VerseQuote
          text="And Abijah set the battle in array with an army of valiant men of war, even four hundred thousand chosen men: Jeroboam also set the battle in array against him with eight hundred thousand chosen men, being mighty men of valour."
          reference="2 Chronicles 13:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Eight hundred thousand against four hundred thousand.</strong> Whatever these numbers meant to the chapter&apos;s
            first readers, the point the text wants you to feel is plain: Judah faces an enemy twice its size, led by chosen, valiant
            men, not raw recruits. There is no hint anywhere in this chapter that Abijah had a battlefield advantage.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. &quot;Ought Ye Not to Know&quot;: Abijah Makes His Case (verses 4 to 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Instead of giving the order to charge, Abijah climbs a mountain and starts talking.</p>
        </div>
        <VerseQuote
          text="And Abijah stood up upon mount Zemaraim, which is in mount Ephraim, and said, Hear me, thou Jeroboam, and all Israel; Ought ye not to know that the LORD God of Israel gave the kingdom over Israel to David for ever, even to him and to his sons by a covenant of salt?"
          reference="2 Chronicles 13:4 and 5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 A <strong>covenant of salt</strong> was understood in the ancient world as a covenant meant to last, since salt does not
            spoil or break down the way most things do. Abijah is not giving a motivational speech. He is reminding both armies of a
            specific, permanent promise God made to David, the same promise behind every king who ever sits in Jerusalem.
          </p>
          <p>Then he turns from the promise to how Jeroboam actually got his throne.</p>
        </div>
        <VerseQuote
          text="Yet Jeroboam the son of Nebat, the servant of Solomon the son of David, is risen up, and hath rebelled against his lord. And there are gathered unto him vain men, the children of Belial, and have strengthened themselves against Rehoboam the son of Solomon, when Rehoboam was young and tenderhearted, and could not withstand them."
          reference="2 Chronicles 13:6 and 7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Abijah calls Jeroboam a servant who rose up against his own lord, not a rightful rival king.</strong> It is a
            harsh word choice on purpose. The same split that Abijah is now relitigating gets described here as rebellion, with young
            Rehoboam too inexperienced to stop it, not as a legitimate transfer of power.
          </p>
          <p>From history, Abijah moves to what Jeroboam built in its place.</p>
        </div>
        <VerseQuote
          text="And now ye think to withstand the kingdom of the LORD in the hand of the sons of David; and ye be a great multitude, and there are with you golden calves, which Jeroboam made you for gods. Have ye not cast out the priests of the LORD, the sons of Aaron, and the Levites, and have made you priests after the manner of the nations of other lands? so that whosoever cometh to consecrate himself with a young bullock and seven rams, the same may be a priest of them that are no gods."
          reference="2 Chronicles 13:8 and 9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>A great multitude is not the same thing as God&apos;s kingdom.</strong> Abijah grants that Israel has the
            larger army and then immediately says that size is not what this fight is actually about. He points at the golden calves
            and the manufactured priesthood as proof that numbers were never Israel&apos;s real problem.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. &quot;God Himself Is With Us for Our Captain&quot; (verses 10 to 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Having described what Israel gave up, Abijah describes exactly what Judah still has.</p>
        </div>
        <VerseQuote
          text="But as for us, the LORD is our God, and we have not forsaken him; and the priests, which minister unto the LORD, are the sons of Aaron, and the Levites wait upon their business: And they burn unto the LORD every morning and every evening burnt sacrifices and sweet incense: the shewbread also set they in order upon the pure table; and the candlestick of gold with the lamps thereof, to burn every evening: for we keep the charge of the LORD our God; but ye have forsaken him."
          reference="2 Chronicles 13:10 and 11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Every detail here, the sons of Aaron, the Levites, the daily sacrifices, the shewbread, the golden lampstand, points
            back to the exact worship God commanded through Moses. Abijah is not boasting about Judah&apos;s own goodness. He is
            pointing at the pattern God gave, which Judah kept and Israel threw away.
          </p>
          <p>Then comes the line the whole speech has been building toward.</p>
        </div>
        <VerseQuote
          text="And, behold, God himself is with us for our captain, and his priests with sounding trumpets to cry alarm against you. O children of Israel, fight ye not against the LORD God of your fathers; for ye shall not prosper."
          reference="2 Chronicles 13:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice who Abijah names as the actual commander of Judah&apos;s army.</strong> Not himself. He hands Judah&apos;s
            whole four hundred thousand men over to God as their captain, and then warns Israel, plainly and without insult, that
            fighting God never ends in anyone&apos;s favor.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Ambush, the Cry, and the Shout (verses 13 to 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>While Abijah is still talking, Jeroboam is already moving.</p>
        </div>
        <VerseQuote
          text="But Jeroboam caused an ambushment to come about behind them: so they were before Judah, and the ambushment was behind them. And when Judah looked back, behold, the battle was before and behind: and they cried unto the LORD, and the priests sounded with the trumpets."
          reference="2 Chronicles 13:13 and 14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Judah&apos;s situation goes from bad to worse in the space of one verse.</strong> Outnumbered two to one was
            already the hard part. Surrounded front and back, with nowhere left to retreat, is the moment the sermon on the mountain
            gets tested against something real.
          </p>
          <p>
            👀 Look at what Judah does the instant they realize they are trapped. Not panic, not a change of plan, just a cry to the
            Lord and trumpets sounding exactly as Abijah had just described them. The speech and the response to the ambush are the
            same faith, in two different moments.
          </p>
        </div>
        <VerseQuote
          text="Then the men of Judah gave a shout: and as the men of Judah shouted, it came to pass, that God smote Jeroboam and all Israel before Abijah and Judah. And the children of Israel fled before Judah: and God delivered them into their hand."
          reference="2 Chronicles 13:15 and 16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The text does not credit Judah&apos;s swordsmanship for the turn in this battle.</strong> It is the shout, tied
            to the cry of verse 14, that God answers. Chronicles is careful to say God smote Israel, not simply that Judah won.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Five Hundred Thousand Fall, and Jeroboam Loses His Grip (verses 17 to 22)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Chronicles gives the result in a number large enough to stop you.</p>
        </div>
        <VerseQuote
          text="And Abijah and his people slew them with a great slaughter: so there fell down slain of Israel five hundred thousand chosen men. Thus the children of Israel were brought under at that time, and the children of Judah prevailed, because they relied upon the LORD God of their fathers."
          reference="2 Chronicles 13:17 and 18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Read the reason Chronicles gives for the win, right in the same sentence as the casualty count.</strong> Not
            Abijah&apos;s speech, not the trumpets by themselves, but because Judah relied on the Lord God of their fathers. Everything
            in the speech from verses 4 through 12 was pointing at exactly this moment.
          </p>
          <p>The victory does not stop at the battlefield.</p>
        </div>
        <VerseQuote
          text="And Abijah pursued after Jeroboam, and took cities from him, Bethel with the towns thereof, and Jeshanah with the towns thereof, and Ephrain with the towns thereof. Neither did Jeroboam recover strength again in the days of Abijah: and the LORD struck him, and he died."
          reference="2 Chronicles 13:19 and 20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Bethel is not just any city.</strong> It is one of the two places Jeroboam set up a golden calf back in{" "}
            <ArticleLink href="/blog/1-kings-12-explained">1 Kings 12</ArticleLink>. Abijah taking it back is Chronicles underlining,
            in geography, the same point Abijah already made in words: the calves never actually protected the man who built them.
          </p>
          <p>Chronicles closes the chapter with a short note on the two men left standing.</p>
        </div>
        <VerseQuote
          text="But Abijah waxed mighty, and married fourteen wives, and begat twenty and two sons, and sixteen daughters. And the rest of the acts of Abijah, and his ways, and his sayings, are written in the story of the prophet Iddo."
          reference="2 Chronicles 13:21 and 22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Iddo the seer was already named back in 2 Chronicles 12 as one of the Chronicler&apos;s sources for Rehoboam&apos;s
            reign. Here he shows up again as the record keeper for Abijah&apos;s, a small thread tying father and son to the same
            prophetic archive.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 13 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does 1 Kings describe this same king so much more harshly than this chapter does?</strong> What the text says:
            this chapter shows Abijah making a confident, Scripture grounded case for Judah&apos;s cause and winning a battle while
            calling God his captain.{" "}
            <ArticleLink href="/blog/1-kings-15-explained">1 Kings 15</ArticleLink> calls him Abijam and says plainly that he walked in
            all the sins of his father, with a heart that was not perfect toward the Lord. How this is read: these are not two
            different men, they are two different lenses on the same reign. Kings tends to measure a king against the personal
            standard of David&apos;s whole hearted devotion, where Abijah falls short. Chronicles, written for a later generation that
            needed encouragement, highlights the one moment this king did lean fully on God, without claiming that moment summed up
            his whole character.
          </p>
          <p>
            <strong>Who was Abijah&apos;s mother, Michaiah the daughter of Uriel of Gibeah, or Maachah the daughter of Absalom?</strong>{" "}
            What the text says: verse 2 of this chapter names her Michaiah, daughter of Uriel of Gibeah.{" "}
            <ArticleLink href="/blog/2-chronicles-11-explained">2 Chronicles 11:20</ArticleLink> named Abijah&apos;s mother as Maachah,
            daughter of Absalom, and 1 Kings 15:2 agrees with that second name. How this is read: most Bible teachers treat these as
            the same woman under two names, since ancient Hebrew often used a person&apos;s name loosely across sources, and read
            &quot;daughter of Absalom&quot; as granddaughter, through a marriage between Uriel of Gibeah and Absalom&apos;s own
            daughter Tamar. Scripture does not spell out that family tree directly, so this stays the common explanation rather than a
            certainty.
          </p>
          <p>
            <strong>Did eight hundred thousand, four hundred thousand, and five hundred thousand men really take part in one battle?</strong>{" "}
            What the text says: verses 3 and 17 give these exact numbers for the two armies and the dead. How this is read: some
            scholars read them as literal, pointing out that Chronicles elsewhere records similarly large armies for this period.
            Others note that the Hebrew word translated &quot;thousand&quot; here can, in some Old Testament contexts, describe a
            smaller military unit or clan rather than a literal one thousand men, which would shrink the numbers considerably without
            changing the chapter&apos;s point. Scripture does not settle which reading is correct, and the chapter&apos;s message, that
            Judah prevailed because they relied on the Lord and not on numbers, holds either way.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 13
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 13:5</h3>
        <VerseQuote
          text="Ought ye not to know that the LORD God of Israel gave the kingdom over Israel to David for ever, even to him and to his sons by a covenant of salt?"
          reference="2 Chronicles 13:5"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The legal foundation for everything Abijah says next, a promise to David&apos;s line pictured as permanent as salt, not as
          negotiable as an election.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 13:12</h3>
        <VerseQuote
          text="And, behold, God himself is with us for our captain, and his priests with sounding trumpets to cry alarm against you."
          reference="2 Chronicles 13:12"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Abijah names the real commander of Judah&apos;s army before a single sword is drawn, and it is not himself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 13:14</h3>
        <VerseQuote
          text="And when Judah looked back, behold, the battle was before and behind: and they cried unto the LORD, and the priests sounded with the trumpets."
          reference="2 Chronicles 13:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The moment the sermon gets tested by an actual ambush, and Judah&apos;s first move is a cry, not a change of plan.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 13:18</h3>
        <VerseQuote
          text="Thus the children of Israel were brought under at that time, and the children of Judah prevailed, because they relied upon the LORD God of their fathers."
          reference="2 Chronicles 13:18"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The chapter&apos;s own explanation for the win, naming reliance on God, not strategy or numbers, as the actual reason.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 13:20</h3>
        <VerseQuote
          text="Neither did Jeroboam recover strength again in the days of Abijah: and the LORD struck him, and he died."
          reference="2 Chronicles 13:20"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A short, final line on the man who split the kingdom, his power broken for good within his own lifetime.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 13
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 13 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Abijah, Judah&apos;s new king, faces Jeroboam&apos;s army at nearly twice the size of his own. He makes a case from mount
          Zemaraim for why David&apos;s line and Judah&apos;s worship are legitimate and Jeroboam&apos;s are not, then wins the
          resulting battle after Judah cries out to God when they find themselves surrounded.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was there war between Abijah and Jeroboam?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 2 says the war continued from Rehoboam&apos;s reign into Abijah&apos;s. It is the same conflict that began with the
          kingdom splitting in 2 Chronicles 10, never resolved between the two kingdoms.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;covenant of salt&quot; mean in verse 5?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It describes a covenant meant to last permanently, since salt was understood as something that does not spoil. Abijah uses
          it to remind Israel that God&apos;s promise of the kingdom to David&apos;s line was not a temporary or breakable
          arrangement.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Abijah&apos;s mother?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 2 names her Michaiah, daughter of Uriel of Gibeah. 2 Chronicles 11:20 and 1 Kings 15:2 both name her Maachah, daughter
          of Absalom, which most Bible teachers read as the same woman under two names.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Judah win even though Israel had twice as many soldiers?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 18 states the reason directly: Judah prevailed because they relied on the Lord God of their fathers. The chapter ties
          the outcome to that reliance, shown in the cry and the shout of verses 14 and 15, not to any advantage in numbers or
          position.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did five hundred thousand soldiers really die in this battle?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 17 gives that number for Israel&apos;s dead. Scholars are divided on whether to read these large Old Testament numbers
          literally or as a Hebrew idiom for military units, but either way the text presents the defeat as catastrophic and decisive
          for Jeroboam.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happened to Jeroboam after this defeat?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 19 and 20 say Abijah took several of his cities, including Bethel, and that Jeroboam never recovered strength again
          during Abijah&apos;s reign before the Lord struck him and he died.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does 1 Kings describe Abijah differently than this chapter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          1 Kings 15 calls him Abijam and says he walked in his father&apos;s sins with a heart that was not perfect toward the Lord.
          This chapter focuses instead on the one battle where he spoke and acted in open reliance on God.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does this chapter connect to what happens next?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 20 ends with Jeroboam&apos;s death, and 2 Chronicles 14 opens with Abijah&apos;s own death soon after, as his son Asa
          takes the throne to a kingdom finally granted ten quiet years, a sharp contrast to the war that filled this entire chapter.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 13 is a battle chapter, but the battle is almost the shortest part of it.</p>
          <p>
            📌 <strong>A promise you actually stand on is stronger than an army you cannot match.</strong> Abijah faced an enemy twice
            his size and opened with theology, not tactics, because the covenant of salt was the only ground steady enough to stand
            on that day.
          </p>
          <p>
            📌 <strong>What you say you believe gets tested the moment you are surrounded.</strong> Judah&apos;s cry to the Lord in
            verse 14 was not a new idea invented under pressure. It was the same trust Abijah had already preached from the mountain,
            just spoken in a different posture.
          </p>
          <p>
            📌 <strong>Chronicles names the real reason for the win, and it is not the reason you would expect from the numbers.</strong>{" "}
            Not courage, not strategy, but reliance on God, stated as plainly as any verdict in this whole book.
          </p>
          <p>You are probably not facing an army twice your size this week.</p>
          <p>So here is your one next step.</p>
          <p>
            Name what you are actually relying on the next time the odds look bad, and ask honestly whether it would hold up the way
            Abijah&apos;s covenant of salt did.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
