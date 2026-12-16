import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-3-explained", {
  title: "2 Chronicles 3 Explained: The Temple, Its Gold, and the Two Pillars",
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

export default function TwoChroniclesThreeExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-3-explained"
      title={<>📖 2 Chronicles 3 Explained: The Temple, Its Gold, and the Two Pillars</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>The letters are answered. The workforce is counted. Now the actual building starts.</p>
            <p>
              <strong>2 Chronicles 3 explained</strong> is the chapter where Solomon finally breaks ground, on a
              mountain with a story already attached to it, over a threshingfloor his own father once bought at full
              price to stop a plague. This chapter walks through the temple&apos;s measurements, the gold covering
              nearly every surface inside it, two carved cherubim taller than most houses, and two bronze pillars
              given names of their own at the front door.
            </p>
            <p>Maybe you have skimmed this chapter as a list of dimensions and moved on to the furniture in chapter 4.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Solomon build on this exact mountain, and not somewhere new?</li>
            <li>❓ Why does the porch stand far taller than the house it is attached to?</li>
            <li>❓ Who were the cherubim inside the most holy place, and how big were they really?</li>
            <li>❓ And why do the two front pillars get names of their own?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Nothing about where Solomon builds, or what he builds with, is random. Every measurement in
              this chapter is pointing at something that happened long before Solomon was born.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the site itself, the temple&apos;s core
              measurements and its unusually tall porch, the gold layered through the greater house, the most holy
              place and its two massive cherubim, and the veil and pillars that close out the chapter.
            </p>
            <p>A chapter that reads like a builder&apos;s report turns out to be full of history Solomon never had to explain to anyone reading it at the time.</p>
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
            <ArticleLink href="/blog/2-chronicles-2-explained">2 Chronicles 2</ArticleLink> ended with every piece of
            the project finally in place: a workforce over a hundred fifty thousand strong, a skilled craftsman from
            Tyre on his way, and shiploads of cedar, fir, and algum already promised by letter.
          </p>
          <p>
            📌 <strong>Chapter 2 gathered everything the temple would need. Chapter 3 is the first chapter where any
            of it actually gets built.</strong> Every letter Solomon wrote, every laborer he counted, was aimed at
            the ground this chapter finally breaks.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 3 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Where Solomon Builds: Mount Moriah and a Threshingfloor With a History (verses 1 and 2)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens by naming the site before it names a single measurement.</p>
        </div>
        <VerseQuote
          text="Then Solomon began to build the house of the LORD at Jerusalem in mount Moriah, where the Lord appeared unto David his father, in the place that David had prepared in the threshingfloor of Ornan the Jebusite."
          reference="2 Chronicles 3:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Mount Moriah is named only twice in the entire Bible: here, and in{" "}
            <ArticleLink href="/blog/genesis-22-explained">Genesis 22</ArticleLink></strong>, where God tells Abraham
            to take Isaac to &quot;the land of Moriah&quot; and offer him there. Chronicles never comments on the
            connection or explains it further, but the same name landing on the same mountain centuries apart is not
            something the text treats as a coincidence to ignore.
          </p>
          <p>
            💡 The threshingfloor itself has its own story. It belonged to Ornan the Jebusite, and{" "}
            <ArticleLink href="/blog/1-chronicles-21-explained">1 Chronicles 21</ArticleLink> records David buying it
            at full price, on purpose refusing a free gift, to build the altar that stopped a plague over Jerusalem.
            Solomon is not building on empty, unused ground. He is building directly on top of the one spot where his
            father once watched judgment stop.
          </p>
        </div>
        <VerseQuote
          text="And he began to build in the second day of the second month, in the fourth year of his reign."
          reference="2 Chronicles 3:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Solomon did not rush this. His reign was already four years in before the first stone of the temple
            itself was laid, time the previous two chapters spent on wisdom, letters, and a workforce large enough to
            actually finish the job.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The Temple&apos;s Core Measurements, and a Porch Far Taller Than the House (verses 3 and 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With the site named, the chapter turns to numbers, starting with the main structure.</p>
        </div>
        <VerseQuote
          text="Now these are the things wherein Solomon was instructed for the building of the house of God. The length by cubits after the first measure was threescore cubits, and the breadth twenty cubits."
          reference="2 Chronicles 3:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Sixty cubits long and twenty cubits wide, roughly ninety feet by thirty feet in modern terms. That is
            the whole footprint of the house itself, not large by the standard of a modern church building, but
            enormous for a single structure built entirely by hand in the ancient world.
          </p>
          <p>Then comes the porch at the front, and a number that stops most careful readers in their tracks.</p>
        </div>
        <VerseQuote
          text="And the porch that was in the front of the house, the length of it was according to the breadth of the house, twenty cubits, and the height was an hundred and twenty: and he overlaid it within with pure gold."
          reference="2 Chronicles 3:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>A hundred and twenty cubits is four times the height of the house it stands in front of.</strong>{" "}
            The temple&apos;s own walls, by the matching account in{" "}
            <ArticleLink href="/blog/1-kings-6-explained">1 Kings 6</ArticleLink>, stood thirty cubits tall. A porch
            with a footprint of only twenty by ten cubits standing four times taller than the building behind it
            would look less like an entry and more like a narrow tower. This chapter&apos;s own Hard Questions section
            below takes on why that number reads the way it does.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Gold Inside and Out: the Greater House, Parvaim Gold, and Carved Cherubim (verses 5 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Past the porch sits the greater house, the main hall of the temple, and here the chapter starts covering
            nearly everything in gold.
          </p>
        </div>
        <VerseQuote
          text="And the greater house he cieled with fir tree, which he overlaid with fine gold, and set thereon palm trees and chains."
          reference="2 Chronicles 3:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The ceiling itself was fir wood, the same timber Solomon asked Huram for in the previous chapter, now
            covered in gold and carved with palm trees and chain patterns. The wood never stays bare wood for long in
            this chapter.
          </p>
        </div>
        <VerseQuote text="And he garnished the house with precious stones for beauty: and the gold was gold of Parvaim." reference="2 Chronicles 3:6" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Parvaim is named nowhere else in the Bible. Its exact location is unknown, and any specific guess about
            it is speculation beyond what the text actually says. What the verse does say plainly is that this was
            not ordinary local gold. Solomon sourced a particular, named supply for this one building.
          </p>
        </div>
        <VerseQuote
          text="He overlaid also the house, the beams, the posts, and the walls thereof, and the doors thereof, with gold; and graved cherubims on the walls."
          reference="2 Chronicles 3:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Beams, posts, walls, doors. The list is not decorative language, it is an inventory.</strong>{" "}
            Every structural surface named gets gold, and cherubim are carved into the walls themselves before a
            single piece of furniture is even mentioned. The building is covered in the same creatures that once
            guarded the way back to Eden.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Most Holy Place: Twenty Cubits Square, Six Hundred Talents of Gold (verses 8 and 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Inside the greater house sits a second, smaller room, the most sacred space in the whole building.</p>
        </div>
        <VerseQuote
          text="And he made the most holy house, the length whereof was according to the breadth of the house, twenty cubits, and the breadth thereof twenty cubits: and he overlaid it with fine gold, amounting to six hundred talents."
          reference="2 Chronicles 3:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Twenty cubits by twenty cubits, a perfect square, set apart as its own room at the far end of a house
            that is sixty cubits long overall. Six hundred talents of gold covering that one room alone is, by any
            ancient standard, a staggering amount of precious metal poured into a space most of Israel would never
            physically enter.
          </p>
        </div>
        <VerseQuote text="And the weight of the nails was fifty shekels of gold. And he overlaid the upper chambers with gold." reference="2 Chronicles 3:9" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Even the nails holding things together were gold, weighed and recorded down to the shekel. Nothing in
            this room, down to the smallest fastener, was left as plain metal or bare wood.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Two Cherubim With Wings Spanning the Whole Room (verses 10 to 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Inside that gold covered square room stand two carved figures, built to a scale that fills it completely.</p>
        </div>
        <VerseQuote text="And in the most holy house he made two cherubims of image work, and overlaid them with gold." reference="2 Chronicles 3:10" />
        <VerseQuote
          text="And the wings of the cherubims were twenty cubits long: one wing of the one cherub was five cubits, reaching to the wall of the house: and the other wing was likewise five cubits, reaching to the wing of the other cherub. And one wing of the other cherub was five cubits, reaching to the wall of the house: and the other wing was five cubits also, joining to the wing of the other cherub."
          reference="2 Chronicles 3:11 and 12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Each cherub had two wings, each wing five cubits long. Stretch them out and the two cherubim, standing
            side by side, reached wall to wall across the entire twenty cubit room, one wing touching each outer wall
            and their inner wings meeting in the middle.
          </p>
        </div>
        <VerseQuote text="The wings of these cherubims spread themselves forth twenty cubits: and they stood on their feet, and their faces were inward." reference="2 Chronicles 3:13" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>These are not the small cherubim perched on top of the ark of the covenant. They are far larger
            figures standing on the floor, filling the entire room with their wingspan alone.</strong> The ark itself,
            once it is brought in, would sit beneath their outstretched wings rather than carry its own pair bolted
            to the mercy seat, exactly as 1 Kings 6 describes the same two statues from its own angle.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The Veil, and the Pillars Named Jachin and Boaz (verses 14 to 17)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Between the greater house and the most holy place hangs a curtain, described in a single verse.</p>
        </div>
        <VerseQuote text="And he made the vail of blue, and purple, and crimson, and fine linen, and wrought cherubims thereon." reference="2 Chronicles 3:14" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Cherubim appear a third time in this chapter, this time woven into fabric rather than carved in gold or
            stone. Whatever direction a person looked inside this building, carved or stitched cherubim were facing
            back at them.
          </p>
          <p>The chapter&apos;s final verses move outside, to the two bronze pillars standing at the entrance.</p>
        </div>
        <VerseQuote text="Also he made before the house two pillars of thirty and five cubits high, and the chapiter that was on the top of each of them was five cubits." reference="2 Chronicles 3:15" />
        <VerseQuote text="And he made chains, as in the oracle, and put them on the heads of the pillars; and made an hundred pomegranates, and put them on the chains." reference="2 Chronicles 3:16" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 A hundred carved pomegranates hanging from chains at the top of each pillar, the same decorative
            pattern used elsewhere inside the most holy place itself. The entrance was built to match the room it led
            into, not treated as a separate, plainer structure.
          </p>
        </div>
        <VerseQuote
          text="And he reared up the pillars before the temple, one on the right hand, and the other on the left; and called the name of that on the right hand Jachin, and the name of that on the left Boaz."
          reference="2 Chronicles 3:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Jachin is generally understood to mean he shall establish, and Boaz is generally understood to
            mean in him is strength.</strong> Two freestanding pillars, each carrying its own name, stood at the one
            entrance every worshiper would pass through on the way in. Nobody walked into this building without
            walking between those two words first.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 3 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does the porch stand a hundred and twenty cubits tall when the house itself is only thirty
            cubits tall, and 1 Kings never gives the porch a height at all?</strong> What the text says: verse 4
            states the number directly, with no qualifier marking it as unusual or symbolic. 1 Kings 6:3 describes
            the same porch&apos;s length and breadth but is silent on its height entirely. How this is read: a porch four times taller than
            the building it fronts, on a footprint only twenty cubits wide, is an outlier even among the chapter&apos;s
            own generous numbers, and many readers and translators have long suspected a copying error somewhere in
            the number&apos;s transmission, since ancient Hebrew numerals were easy to miscopy. Others read it at face
            value, as a deliberately narrow, tower like entrance meant to be seen from a distance. Scripture itself
            does not resolve which reading is correct, and this article is not certain enough to pick one for you.
          </p>
          <p>
            <strong>Why does 2 Chronicles 3:15 say the two pillars were thirty five cubits high, while{" "}
            <ArticleLink href="/blog/1-kings-7-explained">1 Kings 7:15</ArticleLink> says they were eighteen cubits
            high apiece?</strong> What the text says: both verses describe the same two bronze pillars at the
            temple&apos;s entrance, with Chronicles naming one combined number and Kings naming a height for each
            pillar individually. How this is read: eighteen cubits times two comes to thirty six, within one cubit of
            Chronicles&apos; thirty five, close enough that most readers take Chronicles as describing the pair
            together rather than contradicting Kings about a single pillar&apos;s actual height. Either way, both
            books agree completely on what the pillars were named and where they stood.
          </p>
          <p>
            <strong>Is the Mount Moriah of verse 1 really the same mountain where Abraham offered Isaac in Genesis
            22?</strong> What the text says: both passages use the exact same name, Moriah, and nowhere else in the
            whole Bible does that name appear again. How this is read: Scripture never explicitly states the two mountains are one and the same, but
            the shared name across two of the Bible&apos;s most significant events, a father offering a son and a
            house built for God, is not something most readers treat as accidental. Jewish tradition has long
            identified them as the same site.
          </p>
          <p>
            <strong>Why build on a threshingfloor David had to buy, instead of a fresh, unused site?</strong> What the
            text says: verse 1 names the exact location as &quot;the threshingfloor of Ornan the Jebusite,&quot;
            the same ground 1 Chronicles 21 says David paid six hundred shekels of gold to purchase, on purpose refusing it as a free gift, so that an altar built there
            would actually cost him something. How this is read: the temple does not sit on neutral, anonymous
            ground. It sits on the one place Chronicles already told its readers that judgment stopped and David
            insisted on paying full price to worship God there.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 3
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 3:1</h3>
        <VerseQuote
          text="Then Solomon began to build the house of the LORD at Jerusalem in mount Moriah, where the Lord appeared unto David his father, in the place that David had prepared in the threshingfloor of Ornan the Jebusite."
          reference="2 Chronicles 3:1"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          One verse carrying three layers of history at once: the mountain tied to Abraham, the appearance to David,
          and the threshingfloor David paid for to stop a plague.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 3:17</h3>
        <VerseQuote
          text="And he reared up the pillars before the temple, one on the right hand, and the other on the left; and called the name of that on the right hand Jachin, and the name of that on the left Boaz."
          reference="2 Chronicles 3:17"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The chapter&apos;s closing verse, naming the two pillars every worshiper walked between on the way into the
          temple: he shall establish, and in him is strength.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 3:13</h3>
        <VerseQuote text="The wings of these cherubims spread themselves forth twenty cubits: and they stood on their feet, and their faces were inward." reference="2 Chronicles 3:13" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Two massive carved figures, standing on their own feet, their outstretched wings filling the entire most
          holy place wall to wall.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 3:6</h3>
        <VerseQuote text="And he garnished the house with precious stones for beauty: and the gold was gold of Parvaim." reference="2 Chronicles 3:6" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A place named nowhere else in Scripture, mentioned once to describe the particular gold Solomon chose for
          this one building.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 3:8</h3>
        <VerseQuote
          text="And he made the most holy house, the length whereof was according to the breadth of the house, twenty cubits, and the breadth thereof twenty cubits: and he overlaid it with fine gold, amounting to six hundred talents."
          reference="2 Chronicles 3:8"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A perfect twenty cubit square, covered in six hundred talents of gold, set apart as the most sacred room
          most of Israel would never personally enter.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 3
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 3 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Solomon begins building the temple on Mount Moriah, on the threshingfloor his father David once bought from
          Ornan the Jebusite. The chapter lists the building&apos;s measurements, the gold covering nearly every
          surface, the two massive cherubim in the most holy place, and the two named pillars at the entrance.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Where exactly was the temple built?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          On Mount Moriah in Jerusalem, verse 1 says, specifically on the threshingfloor of Ornan the Jebusite that
          David had already prepared. That same site is recorded in 1 Chronicles 21 as the place David bought at full
          price to build an altar after a plague stopped there.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is Mount Moriah the same mountain where Abraham offered Isaac?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The name Moriah appears only twice in the entire Bible, here and in Genesis 22, where God tells Abraham to
          offer Isaac in &quot;the land of Moriah.&quot; Scripture never states outright that they are the same
          mountain, but the shared name across those two events is widely read as deliberate.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How big was Solomon&apos;s temple?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Sixty cubits long and twenty cubits wide for the main house, roughly ninety feet by thirty feet. The porch
          in front matched the house&apos;s twenty cubit width, and the most holy place at the back was a separate
          twenty cubit square room inside that larger footprint.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was the porch a hundred and twenty cubits tall?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 4 states that number directly, four times taller than the thirty cubit house itself. Many readers
          suspect a copying error somewhere in the number&apos;s history, since a porch that narrow standing that
          tall is unusual even by this chapter&apos;s own standards, while others take it at face value as an
          intentionally tall, tower like entrance.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Do Kings and Chronicles disagree about the pillars&apos; height?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          2 Chronicles 3:15 gives one combined number, thirty five cubits, while 1 Kings 7:15 gives eighteen cubits
          for each pillar. Eighteen doubled comes to thirty six, close enough to Chronicles&apos; number that most
          readers take it as describing the pair together rather than a real contradiction.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What do Jachin and Boaz mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jachin is generally understood to mean he shall establish, and Boaz is generally understood to mean in him
          is strength. Verse 17 names the right hand pillar Jachin and the left hand pillar Boaz, the two names every
          worshiper passed between on the way into the temple.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was the gold of Parvaim?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Parvaim is named only once in the whole Bible, in verse 6, and its exact location is unknown. What the text
          makes clear is that Solomon sourced a specific, named supply of gold rather than using whatever was already
          on hand.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What were the cherubim in the most holy place?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Two large carved figures, each with two five cubit wings, standing on the floor of the twenty cubit square
          most holy place. Spread out, their wings reached wall to wall and met in the middle of the room, far larger
          than the small cherubim attached to the ark&apos;s own mercy seat.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is this the same building 1 Kings 6 describes?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. 1 Kings 6 records the same temple&apos;s construction from its own point of view, with matching
          measurements for the main house and the same cherubim in the most holy place, while Chronicles adds detail
          Kings leaves out, including the gold of Parvaim and the weight of the gold nails.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 3 reads like a surveyor&apos;s report, and underneath every number sits a decision that was never neutral.</p>
          <p>
            📌 <strong>Where you build matters as much as what you build.</strong> Solomon did not choose an empty
            hillside. He built on the exact ground where his father once paid full price to stop a plague, on a
            mountain already carrying Abraham&apos;s story.
          </p>
          <p>
            📌 <strong>Some details in Scripture stay genuinely hard to pin down, and that is allowed.</strong> This
            chapter&apos;s porch height and its pillar measurements have puzzled careful readers for centuries, and
            neither number changes what the temple was for.
          </p>
          <p>
            📌 <strong>Every surface of this building pointed somewhere beyond itself.</strong> Carved cherubim on the
            walls, woven cherubim on the veil, named pillars at the door. Nobody walked through this house without
            being reminded, over and over, what it was actually built for.
          </p>
          <p>You are probably not laying gold on walls or naming pillars this week. But you likely have some ground under your own life that carries more history than you usually stop to notice.</p>
          <p>So here is your one next step.</p>
          <p>Think of one place God has already met you before, the way he met David on this exact threshingfloor, and build something there instead of somewhere easier.</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
