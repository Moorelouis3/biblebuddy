import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-9-explained", {
  title: "2 Chronicles 9 Explained: The Queen of Sheba and Solomon's Peak",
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

export default function TwoChroniclesNineExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-9-explained"
      title={<>📖 2 Chronicles 9 Explained: The Queen of Sheba and Solomon&apos;s Peak</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A foreign queen crosses a desert on a rumor. She arrives with a wagon train of questions meant to catch Solomon out.</p>
            <p>
              <strong>2 Chronicles 9 explained</strong> is the chapter where every promise made earlier in Solomon&apos;s story gets cashed
              out at once. The wisdom God gave him at Gibeon finally meets a skeptic who travels hundreds of miles to test it in person.
              The gold that funded four chapters of temple building keeps arriving by the ton, year after year, until silver stops being
              worth counting. Then, in the space of three verses, the king who outclassed every other king on earth dies and hands the
              throne to a son who will lose most of it.
            </p>
            <p>Maybe you already know this chapter mainly as the one with the queen of Sheba, and little else.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Did the queen of Sheba come to test Solomon&apos;s wisdom, or his wallet?</li>
            <li>❓ Why does Solomon&apos;s chapter say four thousand stalls for horses, when 1 Kings gives two other numbers?</li>
            <li>❓ Did buying horses from Egypt break a law Solomon himself should have known?</li>
            <li>❓ And why does a chapter this glowing end with a king&apos;s death in three short verses?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter is the top of the mountain in Solomon&apos;s story, and Chronicles places it right there on purpose,
              one chapter before everything starts coming apart in his son&apos;s hands.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the queen&apos;s visit and her hard questions, her verdict once she sees it
              all for herself, the gold arriving faster than anyone could spend it, the throne nobody else had ever copied, and the two
              sentences that close out forty years of Solomon&apos;s reign.
            </p>
            <p>Read it as what it actually is. Not a list of treasures, but a question about what all of it was ever supposed to prove.</p>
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
            <ArticleLink href="/blog/2-chronicles-8-explained">2 Chronicles 8</ArticleLink> closed with Solomon twenty years into his
            reign, the temple and his own palace both finished, the worship calendar running exactly as Moses and David had set it, and
            a fleet of Huram&apos;s ships sailing from Ezion-geber to Ophir and coming home with four hundred and fifty talents of gold.
          </p>
          <p>
            📌 <strong>That voyage was not just a financial windfall. It was the advertisement.</strong> News of a king this wealthy and
            this wise does not stay local, and chapter 9 opens with exactly that news reaching a queen far to the south.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 9 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Queen Arrives With Hard Questions (verses 1 to 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with a reputation traveling faster than any caravan could.</p>
        </div>
        <VerseQuote
          text="And when the queen of Sheba heard of the fame of Solomon, she came to prove Solomon with hard questions at Jerusalem, with a very great company, and camels that bare spices, and gold in abundance, and precious stones: and when she was come to Solomon, she communed with him of all that was in her heart."
          reference="2 Chronicles 9:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Sheba was likely located in what is now Yemen or across the Red Sea in Ethiopia, both known in the ancient world
            for incense, spices, and long distance trade.</strong> Scholars do not agree on which, since both regions carried the name
            and the trade routes of that era connected them closely. Either way, this was not a short trip. It was weeks of travel
            through desert for one purpose: to see if the stories were true.
          </p>
          <p>
            &quot;Prove him with hard questions&quot; is not a polite social call. The Hebrew idea behind it is closer to testing someone
            with riddles, the kind of questioning meant to expose a fraud if there is one hiding behind the reputation.
          </p>
        </div>
        <VerseQuote
          text="And Solomon told her all her questions: and there was nothing hid from Solomon which he told her not."
          reference="2 Chronicles 9:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Every single question, answered.</strong> This is the same wisdom God promised Solomon back in{" "}
            <ArticleLink href="/blog/2-chronicles-1-explained">2 Chronicles 1</ArticleLink>, now being tested in person by someone
            with no reason to flatter him and every incentive to find the gaps.
          </p>
          <p>Then the queen looks past the conversation to everything surrounding it.</p>
        </div>
        <VerseQuote
          text="And when the queen of Sheba had seen the wisdom of Solomon, and the house that he had built, And the meat of his table, and the sitting of his servants, and the attendance of his ministers, and their apparel; his cupbearers also, and their apparel; and his ascent by which he went up into the house of the LORD; there was no more spirit in her."
          reference="2 Chronicles 9:3 and 4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 It is not any single item that overwhelms her. It is the sum of all of it at once: the meals, the staff, their clothing,
            the cupbearers, the walkway up to the temple. &quot;There was no more spirit in her&quot; describes someone who simply runs
            out of composure. A queen who had seen her own kingdom&apos;s wealth had never seen it organized and sustained like this.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. &quot;The Half Was Not Told Me&quot; (verses 5 to 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Once she finds her voice again, the queen gives Solomon a verdict nobody paid her to give.</p>
        </div>
        <VerseQuote
          text="And she said to the king, It was a true report which I heard in mine own land of thine acts, and of thy wisdom: Howbeit I believed not their words, until I came, and mine eyes had seen it: and, behold, the one half of the greatness of thy wisdom was not told me: for thou exceedest the fame that I heard."
          reference="2 Chronicles 9:5 and 6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>She came a skeptic and leaves having underestimated him twice.</strong> She doubted the rumor before she arrived,
            and then discovers even the rumor undersold the reality. Fame this large almost always shrinks on contact. Solomon&apos;s grew.
          </p>
          <p>She then says something that reaches past Solomon entirely.</p>
        </div>
        <VerseQuote
          text="Happy are thy men, and happy are these thy servants, which stand continually before thee, and hear thy wisdom. Blessed be the LORD thy God, which delighted in thee to set thee on his throne, to be king for the LORD thy God: because thy God loved Israel, to establish them for ever, therefore made he thee king over them, to do judgment and justice."
          reference="2 Chronicles 9:7 and 8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 A foreign queen with no covenant with Israel&apos;s God still names him by name and credits him, not luck or Solomon&apos;s own
            talent, for everything she just saw. She even names the reason correctly: Solomon was made king to &quot;do judgment and
            justice,&quot; the exact job description God gave him when he asked for wisdom rather than riches.
          </p>
          <p>Then the gifts she brought finally get set down.</p>
        </div>
        <VerseQuote
          text="And she gave the king an hundred and twenty talents of gold, and of spices great abundance, and precious stones: neither was there any such spice as the queen of Sheba gave king Solomon."
          reference="2 Chronicles 9:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 A hundred and twenty talents of gold is roughly four and a half tons, offered as a gift, not a payment, from a visitor who
            came planning to find fault. The spices get their own note as unmatched, a detail that mattered enough to a culture whose
            incense and perfume trade was its whole economy.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Algum Trees, and a Fair Exchange (verses 10 to 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter pauses the queen&apos;s story for one verse to note cargo arriving from a different direction entirely.</p>
        </div>
        <VerseQuote
          text="And the servants also of Huram, and the servants of Solomon, which brought gold from Ophir, brought algum trees and precious stones. And the king made of the algum trees terraces to the house of the LORD, and to the king's palace, and harps and psalteries for singers: and there were none such seen before in the land of Judah."
          reference="2 Chronicles 9:10 and 11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 This is the same Ophir shipment chapter 8 already described,
            now specifying what came back besides gold. Algum wood, a rare timber not native to Israel, got turned into walkways for the
            temple and the palace, plus instruments for the singers who led worship. Imported wealth became worship furniture, not just
            display pieces.
          </p>
          <p>The queen&apos;s visit then closes with Solomon giving as freely as she did.</p>
        </div>
        <VerseQuote
          text="And king Solomon gave to the queen of Sheba all her desire, whatsoever she asked, beside that which she had brought unto the king. So she turned, and went away to her own land, she and her servants."
          reference="2 Chronicles 9:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Solomon does not simply accept her gift and send her home.</strong> He answers generosity with generosity,
            &quot;whatsoever she asked,&quot; and lets her leave with more than she arrived with. The exchange ends exactly the way it
            started, as a meeting between equals, not a tribute paid upward to a greater power.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Six Hundred Sixty Six Talents a Year (verses 13 to 20)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>From one queen&apos;s gift, the chapter widens to Solomon&apos;s entire annual income.</p>
        </div>
        <VerseQuote
          text="Now the weight of gold that came to Solomon in one year was six hundred and threescore and six talents of gold; Beside that which chapmen and merchants brought. And all the kings of Arabia and governors of the country brought gold and silver to Solomon."
          reference="2 Chronicles 9:13 and 14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Six hundred sixty six talents is close to twenty five tons of gold, in one year, and that figure is only the baseline
            before trade and tribute from Arabia&apos;s kings on top of it. The number is specific enough that nobody reading it in the
            ancient world would have mistaken it for a round, exaggerated guess.
          </p>
          <p>What he did with it shows up next, item by item.</p>
        </div>
        <VerseQuote
          text="And king Solomon made two hundred targets of beaten gold: six hundred shekels of beaten gold went to one target. And three hundred shields made he of beaten gold: three hundred shekels of gold went to one shield. And the king put them in the house of the forest of Lebanon."
          reference="2 Chronicles 9:15 and 16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Targets and shields here were ceremonial, not combat gear. Solid gold armor is decoration, kept in a building named for
            the Lebanon cedar that paneled it, a display of wealth meant to be seen rather than worn into battle.
          </p>
        </div>
        <VerseQuote
          text="Moreover the king made a great throne of ivory, and overlaid it with pure gold. And there were six steps to the throne, with a footstool of gold, which were fastened to the throne, and stays on each side of the sitting place, and two lions standing by the stays: And twelve lions stood there on the one side and on the other upon the six steps. There was not the like made in any kingdom."
          reference="2 Chronicles 9:17 to 19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Twelve lions, one for each tribe of Israel, guarding six steps up to a king covered in gold.</strong> The text
            states plainly that nothing like it existed in any other kingdom on earth, not as boasting but as a simple fact the whole
            ancient world could verify for itself.
          </p>
        </div>
        <VerseQuote
          text="And all the drinking vessels of king Solomon were of gold, and all the vessels of the house of the forest of Lebanon were of pure gold: none were of silver; it was not any thing accounted of in the days of Solomon."
          reference="2 Chronicles 9:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Silver, the standard currency almost everywhere else, had stopped being worth using at Solomon&apos;s table. Nobody bothered
            with it when gold was this available. It is one line, but it says plainly how far from ordinary wealth this reign had
            traveled.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Ships of Tarshish and the Whole Earth Seeking Solomon (verses 21 to 26)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The gold is not only arriving from the south. Another fleet runs a longer, slower route.</p>
        </div>
        <VerseQuote
          text="For the king's ships went to Tarshish with the servants of Huram: every three years once came the ships of Tarshish bringing gold, and silver, ivory, and apes, and peacocks."
          reference="2 Chronicles 9:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 A three year round trip, carrying apes and peacocks alongside gold and ivory, points to a voyage reaching far beyond
            Ophir, likely as far as the western Mediterranean or the coast of Africa. Israel had no navy of its own. Huram&apos;s Phoenician
            sailors make every one of these voyages possible, the same partnership that built the temple.
          </p>
          <p>That reach is what the next two verses name directly.</p>
        </div>
        <VerseQuote
          text="And king Solomon passed all the kings of the earth in riches and wisdom. And all the kings of the earth sought the presence of Solomon, to hear his wisdom, that God had put in his heart."
          reference="2 Chronicles 9:22 and 23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The queen of Sheba was not a one time event. She was the pattern.</strong> Verse 23 says &quot;all the kings of
            the earth&quot; sought him out the same way she did, and verse 24 adds that they kept doing it &quot;a rate year by
            year,&quot; not as a single season of curiosity but as an ongoing arrangement.
          </p>
        </div>
        <VerseQuote
          text="And Solomon had four thousand stalls for horses and chariots, and twelve thousand horsemen; whom he bestowed in the chariot cities, and with the king at Jerusalem."
          reference="2 Chronicles 9:25"
        />
        <VerseQuote
          text="And he reigned over all the kings from the river even unto the land of the Philistines, and to the border of Egypt."
          reference="2 Chronicles 9:26"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;From the river&quot; means the Euphrates. Solomon&apos;s reach ran from Mesopotamia down to Egypt&apos;s border, the fullest
            extent of the land God had ever promised Israel, finally realized under one king at the height of his power. This chapter&apos;s
            Hard Questions section below looks at why 1 Kings gives different numbers for these same stalls.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Horses From Egypt, and the End of a Reign (verses 27 to 31)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter&apos;s final paragraph turns from scale to supply lines, then closes the whole book on Solomon in three verses.</p>
        </div>
        <VerseQuote
          text="And the king made silver in Jerusalem as stones, and cedar trees made he as the sycomore trees that are in the low plains in abundance. And they brought unto Solomon horses out of Egypt, and out of all lands."
          reference="2 Chronicles 9:27 and 28"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Silver treated like common stones in the street, cedar as ordinary as sycamore. Both images describe the same thing: an
            abundance so complete that materials once counted as precious stopped feeling precious at all. Verse 28&apos;s horses from Egypt
            are read carefully in the Hard Questions section below, since that detail sits closer to a real problem than it first looks.
          </p>
        </div>
        <VerseQuote
          text="Now the rest of the acts of Solomon, first and last, are they not written in the book of Nathan the prophet, and in the prophecy of Ahijah the Shilonite, and in the visions of Iddo the seer against Jeroboam the son of Nebat?"
          reference="2 Chronicles 9:29"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Chronicles names three separate prophetic sources behind its own account, none of which survive today. The Chronicler is
            not inventing a biography from nothing. He is pointing readers to records that genuinely existed in his own time.
          </p>
        </div>
        <VerseQuote
          text="And Solomon reigned in Jerusalem over all Israel forty years. And Solomon slept with his fathers, and he was buried in the city of David his father: and Rehoboam his son reigned in his stead."
          reference="2 Chronicles 9:30 and 31"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Forty years of the kind of wealth and wisdom no other king on earth could match, summarized in two sentences
            before handing the throne to someone else entirely.</strong> Nothing in this chapter slows down to reflect on what any of
            it meant. The record simply moves on to{" "}
            <ArticleLink href="/blog/who-was-king-solomon">the next name on the throne</ArticleLink>, and{" "}
            <ArticleLink href="/blog/1-kings-11-explained">1 Kings 11</ArticleLink> is the account that finally explains what Chronicles
            leaves unsaid here: exactly how this much gold and this many foreign alliances pulled Solomon&apos;s own heart away from the God
            who gave him all of it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 9 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Does buying horses from Egypt in verse 28 put Solomon in direct conflict with the law for Israel&apos;s king?</strong>{" "}
            What the text says: 2 Chronicles 9:28 states plainly that horses were brought to Solomon &quot;out of Egypt, and out of all
            lands,&quot;{" "}
            <ArticleLink href="/blog/1-kings-10-explained">1 Kings 10:28 and 29</ArticleLink> adds that Solomon&apos;s own merchants
            ran the trade. Deuteronomy 17:16 had already commanded centuries earlier that Israel&apos;s king &quot;shall not multiply horses
            to himself, nor cause the people to return to Egypt.&quot; How this is read: the text never calls this a sin in the moment,
            and the chapter keeps describing it as part of Solomon&apos;s greatness rather than his failure. But the command in Deuteronomy
            is specific and the match is exact, horses, multiplied, from Egypt, and the same chapter of Deuteronomy also forbids a king
            multiplying silver and gold to himself, which this very chapter describes Solomon doing at a scale no other king on earth
            matched. Many readers see this as Chronicles quietly letting the facts speak before 1 Kings 11 names the heart problem
            directly. The text describes the warning being crossed without yet calling it what it is.
          </p>
          <p>
            <strong>Why does 2 Chronicles 9:25 say Solomon had four thousand stalls for horses, while{" "}
            <ArticleLink href="/blog/1-kings-4-explained">1 Kings 4:26</ArticleLink> says forty thousand, and 1 Kings 10:26 says a
            thousand four hundred chariots?</strong> What the text says: three numbers, from two different books, describing
            overlapping but not identical things: stalls in Chronicles and in 1 Kings 4, actual chariots in 1 Kings 10. How this is
            read: the gap between four thousand and forty thousand stalls is widely treated as a copying error somewhere in the
            centuries of manuscript transmission behind 1 Kings, since four thousand stalls fits far more naturally with twelve thousand
            horsemen and with the fourteen hundred chariots 1 Kings 10 separately records than forty thousand would. Chronicles and
            1 Kings 10 agree closely on the smaller, more plausible numbers. The one large outlier sits alone in a single verse of
            1 Kings, which is the detail most likely to have suffered in transmission rather than two genuinely different counts of
            Solomon&apos;s cavalry.
          </p>
          <p>
            <strong>Was the queen of Sheba&apos;s visit genuine spiritual curiosity, or only trade and diplomacy?</strong> What the text
            says: verse 1 gives a practical reason, she heard of Solomon&apos;s fame and came to test him, and the chapter never states her
            motive as religious. How this is read: her own words in verses 7 and 8 bless the LORD by name and credit him directly for
            Solomon&apos;s throne, which goes well beyond what a purely commercial visit would require her to say. Jesus himself later treats
            her journey as a model of real spiritual seeking, not simple trade, in his own teaching recorded in Matthew 12:42. The text
            supports both a practical visit and a response that turned out to be more than practical once she actually arrived.
          </p>
          <p>
            <strong>Does this chapter present Solomon&apos;s enormous wealth as something God approved of, without reservation?</strong>{" "}
            What the text says: chapter 9 never criticizes the gold, the throne, or the trade routes. Every verse reads as admiration,
            not warning. How this is read: riches were part of what God offered Solomon back in 2 Chronicles 1, as something added to
            the wisdom Solomon actually asked for, so wealth itself is not the problem Scripture names anywhere in Solomon&apos;s story. The
            problem Scripture
            does eventually name, in 1 Kings 11, is what wealth and foreign alliances were quietly doing to Solomon&apos;s loyalty while
            every chapter up to this one kept admiring the results. Chronicles lets the reader enjoy the peak before showing, elsewhere,
            what the peak was already costing.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 9
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 9:6</h3>
        <VerseQuote
          text="Howbeit I believed not their words, until I came, and mine eyes had seen it: and, behold, the one half of the greatness of thy wisdom was not told me: for thou exceedest the fame that I heard."
          reference="2 Chronicles 9:6"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A skeptic&apos;s own verdict, given after she had every chance to find a gap and could not. The fame undersold the reality instead
          of overselling it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 9:8</h3>
        <VerseQuote
          text="Blessed be the LORD thy God, which delighted in thee to set thee on his throne, to be king for the LORD thy God: because thy God loved Israel, to establish them for ever, therefore made he thee king over them, to do judgment and justice."
          reference="2 Chronicles 9:8"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A foreign queen with no covenant of her own still names the right God and the right reason for Solomon&apos;s throne, long before
          any Israelite in this chapter says it out loud.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 9:22</h3>
        <VerseQuote
          text="And king Solomon passed all the kings of the earth in riches and wisdom."
          reference="2 Chronicles 9:22"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The single sentence this entire chapter builds toward, and the exact line the rest of Solomon&apos;s story will eventually put to
          the test.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 9:27</h3>
        <VerseQuote
          text="And the king made silver in Jerusalem as stones, and cedar trees made he as the sycomore trees that are in the low plains in abundance."
          reference="2 Chronicles 9:27"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Two pictures of abundance so complete that materials once treated as precious stop feeling rare at all, a high water mark for
          wealth anywhere in the Old Testament.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 9:31</h3>
        <VerseQuote
          text="And Solomon slept with his fathers, and he was buried in the city of David his father: and Rehoboam his son reigned in his stead."
          reference="2 Chronicles 9:31"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Forty years of unmatched wisdom and wealth, closed out in a single sentence, with the throne already moving on to someone
          whose name this chapter never even mentions until its very last word.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 9
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 9 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The queen of Sheba travels to Jerusalem to test Solomon&apos;s wisdom with hard questions, leaves overwhelmed and convinced, and the
          chapter then catalogs Solomon&apos;s yearly gold income, his golden shields and ivory throne, his trading fleets, and his horses,
          before closing with his death after forty years as king.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was the queen of Sheba?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          A ruler from the kingdom of Sheba, likely located in what is now Yemen or across the Red Sea in Ethiopia, both regions known
          in the ancient world for the spice and incense trade. Scripture never names her personally, only her title and her kingdom.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did the queen of Sheba visit Solomon?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 1 says she heard of his fame and came to test him with hard questions. That likely combined genuine curiosity about his
          wisdom, interest in trade between her kingdom and his, and a desire to verify a reputation that sounded almost too large to
          believe.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What were algum trees?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          A rare, valuable timber imported by ship along with gold and precious stones, used for walkways in the temple and palace and
          for musical instruments. The same wood is called almug trees in the parallel account in 1 Kings 10, a spelling variation
          between the two books rather than two different materials.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why do 2 Chronicles 9 and 1 Kings give different numbers for Solomon&apos;s horses?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          2 Chronicles 9:25 and 1 Kings 10:26 agree closely, four thousand stalls and fourteen hundred chariots. 1 Kings 4:26 alone gives
          forty thousand stalls, a figure most readers treat as a copying error in that one verse rather than a genuinely different
          count of Solomon&apos;s cavalry.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Solomon break God&apos;s law by buying horses from Egypt?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Deuteronomy 17:16 specifically warned Israel&apos;s king against multiplying horses from Egypt, and verse 28 of this chapter
          describes exactly that happening. The text does not call it sin in the moment, but it is the same pattern 1 Kings 11 later
          names directly as part of what pulled Solomon&apos;s heart away from God.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;the half was not told me&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is the queen of Sheba&apos;s own admission in verse 6 that the rumors she had heard about Solomon, as impressive as they
          sounded, still fell short of what she actually witnessed in person. The reality exceeded the reputation.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How much gold did Solomon receive every year?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 13 gives the figure as six hundred sixty six talents of gold in a single year, close to twenty five tons, not counting
          additional gold and silver brought by merchants and the kings of Arabia.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does Jesus refer to the queen of Sheba?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Matthew 12:42 calls her &quot;the queen of the south&quot; and says she will rise up in judgment against a faithless
          generation, because she traveled from the ends of the earth to hear Solomon&apos;s wisdom, while Jesus himself, &quot;a greater
          than Solomon,&quot; stood in front of people who would not even listen.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does this chapter connect to what happens next?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Solomon dies in verse 31 after forty years as king, and his son Rehoboam takes the throne. 2 Chronicles 10 opens immediately
          with Rehoboam facing the people&apos;s demand for relief from his father&apos;s heavy policies, the decision that splits the kingdom in
          two.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 9 reads like a victory lap, and in its own way, it is one. That is exactly why it is worth reading carefully.</p>
          <p>
            📌 <strong>Tested wisdom holds up better than reported wisdom.</strong> The queen of Sheba did not take Solomon&apos;s reputation
            on faith. She traveled hundreds of miles to check it herself, and found it understated rather than exaggerated.
          </p>
          <p>
            📌 <strong>Abundance can describe a blessing and hide a warning in the very same sentence.</strong> Silver as common as
            stones and horses imported from Egypt sit side by side in this chapter, one a gift, the other a command quietly being
            crossed.
          </p>
          <p>
            📌 <strong>No reign, however great, gets more than a sentence at the end.</strong> Forty years of unmatched wisdom and
            wealth closes in two verses, and the throne moves on to someone else before the chapter even finishes.
          </p>
          <p>You are probably not weighing talents of gold or testing anyone with hard questions this week.</p>
          <p>So here is your one next step.</p>
          <p>
            Ask what your own life would look like if someone traveled a long way to test whether what they heard about your faith was
            actually true. That is the same test the queen of Sheba put Solomon through, and it did not end with flattery. It ended with
            an honest verdict.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
