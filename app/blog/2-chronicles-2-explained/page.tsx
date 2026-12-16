import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-2-explained", {
  title: "2 Chronicles 2 Explained: Solomon's Letter to Huram of Tyre",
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

export default function TwoChroniclesTwoExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-2-explained"
      title={<>📖 2 Chronicles 2 Explained: Solomon&apos;s Letter to Huram of Tyre</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>One letter leaves Jerusalem for Tyre, and an entire building project gets underway before a single stone is cut.</p>
            <p>
              <strong>2 Chronicles 2 explained</strong> is the chapter where Solomon turns the vision from the night
              before, recorded in 2 Chronicles 1,
              into an actual plan. He counts a workforce of a hundred fifty three thousand six hundred men, writes to
              the king of Tyre asking for both a master craftsman and shiploads of timber, and gets back a letter
              that praises the God of Israel before it ever gets to business. By the end of the chapter, every piece
              Solomon needs to start building, the labor, the materials, and the one man skilled enough to work them
              all, is in place.
            </p>
            <p>Maybe you have skimmed this chapter as a supply list and moved straight on to the temple&apos;s actual measurements in chapter 3.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Solomon write to Tyre instead of finding a craftsman inside Israel?</li>
            <li>❓ What does it mean that God cannot be contained in heaven, let alone a house Solomon is building him?</li>
            <li>❓ Why does Huram&apos;s reply praise the LORD before it agrees to anything?</li>
            <li>❓ And why does Solomon count the exact same workforce twice in one chapter?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>2 Chronicles 2 is Solomon doing the unglamorous work behind every famous building he is
              remembered for: writing letters, counting laborers, and admitting out loud that no house, however
              large, could ever actually hold the God it is built for.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the decision to build and the workforce it takes,
              the letter Solomon sends to Huram king of Tyre, the humility built into Solomon&apos;s own request, the
              materials and the craftsman he asks for, Huram&apos;s answering letter, and the final count of the same
              laborers named at the start.
            </p>
            <p>A chapter full of logistics turns out to be making a theological point the whole way through.</p>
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
            <ArticleLink href="/blog/2-chronicles-1-explained">2 Chronicles 1</ArticleLink> ended with Solomon back
            in Jerusalem after his night vision at Gibeon, newly rich in wisdom, chariots, and gold that had already
            become as common as stones in his own city.
          </p>
          <p>
            📌 <strong>Chapter 1 gave Solomon the wisdom. Chapter 2 is where that wisdom starts making
            decisions.</strong> The very first verse of this chapter has Solomon determining to build, the wisdom
            God granted him turned into an actual plan rather than a private gift he simply keeps. Nothing here is
            left to guesswork either: the strangers Solomon numbers in verse 17 are the same foreign population his
            father David had already gathered and set to work in{" "}
            <ArticleLink href="/blog/1-chronicles-22-explained">1 Chronicles 22</ArticleLink>, years before Solomon
            ever sat on the throne.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 2 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Decision, and a Workforce Nearly 154,000 Strong (verses 1 and 2)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with one sentence doing the work of an entire building committee.</p>
        </div>
        <VerseQuote
          text="And Solomon determined to build an house for the name of the LORD, and an house for his kingdom."
          reference="2 Chronicles 2:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Notice the chapter does not open with Solomon praying, planning, or gathering advisors. It opens with
            a decision already made. &quot;An house for the name of the LORD&quot; and &quot;an house for his
            kingdom&quot; are named together in the very first verse, the temple and Solomon&apos;s own royal
            residence announced in the same breath as two separate projects.
          </p>
        </div>
        <VerseQuote
          text="And Solomon told out threescore and ten thousand men to bear burdens, and fourscore thousand to hew in the mountain, and three thousand and six hundred to oversee them."
          reference="2 Chronicles 2:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Seventy thousand bearers, eighty thousand stonecutters in the mountains, and three thousand
            six hundred overseers, a hundred fifty three thousand six hundred men in total, counted before Solomon
            has secured a single plank of cedar or a single craftsman.</strong> The labor comes first in this
            chapter. The materials to put that labor to work on come after.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Solomon&apos;s Letter to the King of Tyre (verses 3 and 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With the workforce counted, Solomon&apos;s first outgoing act is a letter, not a groundbreaking ceremony.</p>
        </div>
        <VerseQuote
          text="And Solomon sent to Huram the king of Tyre, saying, As thou didst deal with David my father, and didst send him cedars to build him an house to dwell therein, even so deal with me."
          reference="2 Chronicles 2:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Solomon is not approaching Huram as a stranger. He opens by naming the exact arrangement Huram once
            had with David, sending cedar for a house David built to live in. The request rests on an existing
            relationship between the two kingdoms, not a cold introduction.
          </p>
          <p>Then Solomon explains what makes this particular house different from David&apos;s.</p>
        </div>
        <VerseQuote
          text="Behold, I build an house to the name of the LORD my God, to dedicate it to him, and to burn before him sweet incense, and for the continual shewbread, and for the burnt offerings morning and evening, on the sabbaths, and on the new moons, and on the solemn feasts of the LORD our God. This is an ordinance for ever to Israel."
          reference="2 Chronicles 2:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Every item named here, the incense, the shewbread, the morning and evening offerings, the
            sabbaths, the new moons, the solemn feasts, is something the law of Moses already required.</strong>{" "}
            Solomon is not inventing a new form of worship to justify a new building. He is listing, piece by piece,
            the worship Israel was already commanded to offer, and explaining that it currently has nowhere
            permanent to happen.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A House Too Great to Contain God (verses 5 and 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Right after describing how great the house will be, Solomon undercuts his own claim.</p>
        </div>
        <VerseQuote text="And the house which I build is great: for great is our God above all gods." reference="2 Chronicles 2:5" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;Great is our God above all gods&quot; is Solomon&apos;s actual reason for building large, not a
            boast about the building itself. The size of the house is meant to say something true about who it is
            for.
          </p>
        </div>
        <VerseQuote
          text="But who is able to build him an house, seeing the heaven and heaven of heavens cannot contain him? who am I then, that I should build him an house, save only to burn sacrifice before him?"
          reference="2 Chronicles 2:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Solomon asks his own question and does not fully answer it.</strong> &quot;Who am I then, that
            I should build him an house&quot; sits right next to a massive building project he is already launching.
            He is not calling off the temple. He is making sure nobody, himself included, mistakes the building for
            something that could actually hold God the way a house holds a family.
          </p>
          <p>
            💡 The phrase &quot;heaven and heaven of heavens&quot; stacks language to describe something no single
            word could cover. Even the whole of the sky above the sky, by Solomon&apos;s own words, cannot close God
            inside it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Request: A Master Craftsman and Raw Material (verses 7 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Having admitted the house cannot contain God, Solomon still asks for everything the building will need.</p>
        </div>
        <VerseQuote
          text="Send me now therefore a man cunning to work in gold, and in silver, and in brass, and in iron, and in purple, and crimson, and blue, and that can skill to grave with the cunning men that are with me in Judah and in Jerusalem, whom David my father did provide."
          reference="2 Chronicles 2:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Gold, silver, brass, iron, purple, crimson, and blue each name a different trade, not just a different
            material. Solomon is not asking for one all purpose worker. He is asking for someone able to cross
            between several skills at once, to join a team of craftsmen{" "}
            <ArticleLink href="/blog/1-chronicles-29-explained">David had already provided</ArticleLink> before he
            died.
          </p>
          <p>Solomon then names three kinds of timber.</p>
        </div>
        <VerseQuote
          text="Send me also cedar trees, fir trees, and algum trees, out of Lebanon: for I know that thy servants can skill to cut timber in Lebanon; and, behold, my servants shall be with thy servants,"
          reference="2 Chronicles 2:8"
        />
        <VerseQuote
          text="Even to prepare me timber in abundance: for the house which I am about to build shall be wonderful great."
          reference="2 Chronicles 2:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Cedar and fir were already familiar building timber across the region. Algum, named elsewhere in
            Scripture as almug, is generally identified as a fine, fragrant wood, though which exact tree it names
            is still debated. Naming a rarer third wood alongside the two common ones is Solomon&apos;s way of saying
            ordinary materials will not be enough for this particular house.
          </p>
        </div>
        <VerseQuote
          text="And, behold, I will give to thy servants, the hewers that cut timber, twenty thousand measures of beaten wheat, and twenty thousand measures of barley, and twenty thousand baths of wine, and twenty thousand baths of oil."
          reference="2 Chronicles 2:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Solomon offers payment before Huram has agreed to anything.</strong> Twenty thousand measures
            of wheat, twenty thousand of barley, twenty thousand baths of wine, and twenty thousand baths of oil are
            not a gift for good service. They are wages, named up front, for servants Solomon has no authority over
            himself.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Huram&apos;s Answer: Praise First, Then the Deal (verses 11 to 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Huram&apos;s reply arrives in writing, the same way Solomon&apos;s request went out.</p>
        </div>
        <VerseQuote
          text="Then Huram the king of Tyre answered in writing, which he sent to Solomon, Because the LORD hath loved his people, he hath made thee king over them."
          reference="2 Chronicles 2:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Before Huram says a single word about timber or wages, he states why God has done what he has done:
            because the LORD loved his people enough to give them a king. A foreign king, not an Israelite, is the
            one connecting Solomon&apos;s throne to God&apos;s love for Israel.
          </p>
        </div>
        <VerseQuote
          text="Huram said moreover, Blessed be the LORD God of Israel, that made heaven and earth, who hath given to David the king a wise son, endued with prudence and understanding, that might build an house for the LORD, and an house for his kingdom."
          reference="2 Chronicles 2:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Huram blesses the LORD God of Israel by name, calls him the maker of heaven and earth, and
            credits him for Solomon&apos;s own wisdom, all before agreeing to send a single plank of wood.</strong>{" "}
            A pagan king&apos;s letter opens with worship a reader might expect only from inside Israel.
          </p>
          <p>Then the letter turns practical.</p>
        </div>
        <VerseQuote text="And now I have sent a cunning man, endued with understanding, of Huram my father's," reference="2 Chronicles 2:13" />
        <VerseQuote
          text="The son of a woman of the daughters of Dan, and his father was a man of Tyre, skilful to work in gold, and in silver, in brass, in iron, in stone, and in timber, in purple, in blue, and in fine linen, and in crimson; also to grave any manner of graving, and to find out every device which shall be put to him, with thy cunning men, and with the cunning men of my lord David thy father."
          reference="2 Chronicles 2:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Huram names the craftsman&apos;s mother here as a woman of the tribe of Dan. The parallel account in
            1 Kings describes the same man&apos;s family
            a little differently, a difference this chapter&apos;s Hard Questions section below takes on directly.
          </p>
        </div>
        <VerseQuote text="Now therefore the wheat, and the barley, the oil, and the wine, which my lord hath spoken of, let him send unto his servants:" reference="2 Chronicles 2:15" />
        <VerseQuote
          text="And we will cut wood out of Lebanon, as much as thou shalt need: and we will bring it to thee in floats by sea to Joppa; and thou shalt carry it up to Jerusalem."
          reference="2 Chronicles 2:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Joppa is the same port that later sends Jonah running the wrong way and still later hosts
            Peter&apos;s rooftop vision in Acts 10. Here, centuries earlier, it is simply the place where
            Lebanon&apos;s cedar logs come ashore before the overland trip up to Jerusalem.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The Same Workforce, Counted a Second Time (verses 17 and 18)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes exactly where parts of it began, with a headcount.</p>
        </div>
        <VerseQuote
          text="And Solomon numbered all the strangers that were in the land of Israel, after the numbering wherewith David his father had numbered them; and they were found an hundred and fifty thousand and three thousand and six hundred."
          reference="2 Chronicles 2:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;After the numbering wherewith David his father had numbered them&quot; ties this count
            directly back to 1 Chronicles 22, where David first
            gathered Israel&apos;s resident foreigners and set masons to work stone.</strong> Solomon is not starting
            a new registry. He is confirming the one his father already began, years before the temple&apos;s first
            stone was ever cut.
          </p>
        </div>
        <VerseQuote
          text="And he set threescore and ten thousand of them to be bearers of burdens, and fourscore thousand to be hewers in the mountain, and three thousand and six hundred overseers to set the people a work."
          reference="2 Chronicles 2:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Seventy thousand bearers, eighty thousand hewers, three thousand six hundred overseers. The same three
            numbers from verse 2 appear again here, closing the chapter with the identical count it opened with.
            Whatever else changed across these eighteen verses, the workforce itself did not.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 2 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Does naming &quot;an house for his kingdom&quot; in the very same verse as the temple hint at a
            problem to come?</strong> What the text says: verse 1 names the temple and Solomon&apos;s own royal
            house together, in one sentence, with no comment attached either way. How this is read: this chapter
            itself raises no concern about the pairing. What later Scripture records is the real contrast:{" "}
            <ArticleLink href="/blog/1-kings-6-explained">1 Kings 6</ArticleLink> says the temple took seven years to
            finish, while <ArticleLink href="/blog/1-kings-7-explained">1 Kings 7</ArticleLink> says Solomon&apos;s
            own house took thirteen, nearly twice as long. Whatever the two houses named together in verse 1 meant to
            Solomon in that one breath, his own time ended up weighted toward the second one.
          </p>
          <p>
            <strong>Why does 2 Chronicles 2:14 name the craftsman&apos;s mother from the tribe of Dan, while the
            parallel account in 1 Kings 7:14 calls the same man a widow&apos;s son of the tribe of Naphtali?</strong>{" "}
            What the text says: both verses describe one craftsman Huram sends to Solomon, with a Tyrian father and
            an Israelite mother, but each book names a different tribe for her. How this is read: Scripture never
            explains the difference directly. The explanation most often offered is that his mother was originally
            of Dan and became a widow of a man of Naphtali before remarrying the craftsman&apos;s father, which
            would make both tribal descriptions true of her at different points in her life. Both books agree
            completely on what actually matters for this chapter: a craftsman skilled enough to work gold, silver,
            brass, iron, stone, timber, and three colors of dyed cloth, with ability enough to earn Huram&apos;s own
            confidence in recommending him.
          </p>
          <p>
            <strong>Why does 1 Kings 5:11 say Solomon paid Huram twenty measures of oil while 2 Chronicles 2:10 says
            twenty thousand baths of oil, a far larger number for what looks like the same payment?</strong> What
            the text says: 1 Kings 5:11 names the wheat and oil Solomon gave Huram &quot;year by year,&quot; while 2
            Chronicles 2:10 lists wheat, barley, wine, and oil, each at twenty thousand units, as one named provision
            for the workmen specifically. How this is read: the two numbers describe two different arrangements more
            than they contradict each other. Kings describes an ongoing yearly gift to Huram&apos;s own household,
            while Chronicles names a single, far larger provision set apart for the laborers actually cutting the
            timber. Reading them as a standing royal gift alongside a separate project wage fits both texts without
            forcing either one to be wrong.
          </p>
          <p>
            <strong>Didn&apos;t David already gather Israel&apos;s resident foreigners in
            1 Chronicles 22? Why does Solomon
            number them again in verse 17?</strong> What the text says: verse 17 calls this count a numbering
            &quot;after the numbering wherewith David his father had numbered them,&quot; reaching a precise total
            of a hundred fifty three thousand six hundred. 1 Chronicles 22:2 records David gathering that same
            population and setting masons to work, but never states its own total. How this is read: David&apos;s
            count clearly happened, even though Chronicles never recorded its number when it first mentioned it.
            Solomon&apos;s count in this chapter reads as confirming and organizing a population David had already
            identified, not starting a fresh search for foreign labor his father never thought to use.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 2
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 2:6</h3>
        <VerseQuote
          text="But who is able to build him an house, seeing the heaven and heaven of heavens cannot contain him? who am I then, that I should build him an house, save only to burn sacrifice before him?"
          reference="2 Chronicles 2:6"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The most honest line in the whole chapter, asked by the very king building the house the question doubts.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 2:5</h3>
        <VerseQuote text="And the house which I build is great: for great is our God above all gods." reference="2 Chronicles 2:5" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Solomon&apos;s actual reason for building large, not to impress a visiting nation, but to say something
          true about the size of God.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 2:12</h3>
        <VerseQuote
          text="Huram said moreover, Blessed be the LORD God of Israel, that made heaven and earth, who hath given to David the king a wise son, endued with prudence and understanding, that might build an house for the LORD, and an house for his kingdom."
          reference="2 Chronicles 2:12"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A foreign king&apos;s letter that praises the LORD by name before it ever agrees to send a single log of
          cedar.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 2:9</h3>
        <VerseQuote
          text="Even to prepare me timber in abundance: for the house which I am about to build shall be wonderful great."
          reference="2 Chronicles 2:9"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Solomon naming out loud just how large this project needs to be, before a single craftsman has even been
          assigned to it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 2:1</h3>
        <VerseQuote
          text="And Solomon determined to build an house for the name of the LORD, and an house for his kingdom."
          reference="2 Chronicles 2:1"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The whole chapter in one line: a decision to build two houses, and a workforce of thousands already needed
          just to begin.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 2
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 2 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Solomon counts a workforce of over a hundred fifty thousand men, writes to Huram king of Tyre asking for a
          skilled craftsman and shiploads of timber, and receives back a letter agreeing to the deal. The chapter
          ends with the same workforce counted a second time, ready to begin.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Solomon write to Huram, king of Tyre?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 3 says Solomon asked Huram to deal with him the same way Huram had once dealt with David, sending
          cedar. Tyre had the timber and the skilled craftsmen Israel needed, and an existing relationship between
          the two kingdoms already in place.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is Huram the same as Hiram in 1 Kings?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. Huram and Hiram are two spellings of the same king of Tyre&apos;s name across Chronicles and Kings,
          and <ArticleLink href="/blog/1-kings-5-explained">1 Kings 5</ArticleLink> records this same request for
          timber and craftsmen from its own point of view.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does the chapter list the same workforce numbers twice?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 2 and 18 both give seventy thousand bearers, eighty thousand hewers, and three thousand six hundred
          overseers. The repetition frames the whole chapter: the labor force is counted before the letters are sent
          and confirmed again once the deal with Huram is settled.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;the heaven of heavens cannot contain him&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Solomon&apos;s own words in verse 6, admitting that no building, however great, could actually hold God.
          The temple was built as a place to meet God and offer sacrifice, never as a container large enough to fit
          him.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was algum wood?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          A fine, fragrant wood named alongside cedar and fir in verse 8, also called almug elsewhere in Scripture.
          Which exact species it refers to is still debated among scholars, but it was clearly rarer and more
          valuable than the common building timber of the region.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does the craftsman&apos;s tribe differ between Kings and Chronicles?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          2 Chronicles 2:14 names his mother from the tribe of Dan, while 1 Kings 7:14 calls him a widow&apos;s son
          of the tribe of Naphtali. Scripture does not explain the difference, though a widowed mother moving between
          the two tribes by marriage is the most common explanation offered.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is 2 Chronicles 2 the same event as 1 Kings 5?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. Both chapters record Solomon&apos;s request to the king of Tyre for cedar, fir, and a skilled
          craftsman, and both record the king&apos;s agreement. Chronicles adds detail Kings leaves out, including
          the full workforce count and the craftsman&apos;s named skills.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does Solomon mention the sabbaths, new moons, and feasts in a letter to a foreign king?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 4 lists them to explain exactly what the temple is for: ongoing, regular worship already commanded in
          the law of Moses, not a one time ceremony. Solomon is telling Huram precisely what kind of house he is
          actually building.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How many men worked on the temple according to this chapter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          A hundred fifty three thousand six hundred total: seventy thousand bearers of burdens, eighty thousand
          stonecutters in the mountains, and three thousand six hundred overseers, the same figure given in verses 2,
          17, and 18.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 2 never once shows Solomon lifting a tool, and by the end of it nothing is left unprepared.</p>
          <p>
            📌 <strong>The biggest projects are usually won or lost in the parts nobody remembers later.</strong>{" "}
            Letters, headcounts, and wages make up this entire chapter, and none of the actual building happens
            until every one of them is settled.
          </p>
          <p>
            📌 <strong>You can build something large for God and still say plainly that it cannot hold him.</strong>{" "}
            Solomon&apos;s own question in verse 6 did not stop him from building. It kept him honest about what the
            building could and could not do.
          </p>
          <p>
            📌 <strong>Praise does not have to wait for the deal to close first.</strong> Huram blessed the LORD God
            of Israel by name before he ever agreed to send a single log of cedar. You do not need every detail
            settled before you give God credit for what he has already done.
          </p>
          <p>You are probably not counting a workforce or negotiating timber shipments this week. But you likely have some unglamorous preparation sitting ahead of whatever you actually want to build.</p>
          <p>So here is your one next step.</p>
          <p>Before you start the next thing you are excited about, do the boring part first: count the cost, write the letter, settle the wage. Solomon did, before the temple was ever anything more than a plan.</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
