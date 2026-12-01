import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-kings-6-explained", {
  title: "1 Kings 6 Explained: Solomon Builds the Temple of the LORD",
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

export default function OneKingsSixExplainedPage() {
  return (
    <BlogPostShell
      slug="1-kings-6-explained"
      title={<>📖 1 Kings 6 Explained: Solomon Builds the Temple of the LORD</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>No hammer. No axe. Not one iron tool heard on site the whole time it went up.</p>
            <p>
              <strong>1 Kings 6 explained</strong> is the chapter where the temple itself finally
              rises, measured out cubit by cubit, cedar board by cedar board, until a king who
              started with a letter to a foreign ally ends with a gold covered room built to hold
              the ark of the covenant.
            </p>
            <p>Maybe you have poured real time into something and wondered whether anyone would notice the care that went into the parts nobody sees.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does the Bible care how wide the porch was?</li>
            <li>❓ Why does God interrupt a building project to talk about obedience?</li>
            <li>❓ What was the oracle, and why was it built as a perfect cube?</li>
            <li>❓ And why does the chapter bother naming two different calendar months?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>1 Kings 6 is the chapter where a promise spoken to David becomes a room
              you could actually walk into, and God still finds a way to say the room was never
              the point.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: the opening measurements,
              the strange silence at the building site, the warning tucked into the middle of the
              construction report, the gold covered oracle built for the ark, the two towering
              cherubim inside it, the carvings on every wall and door, and the seven years it took
              to finish.
            </p>
            <p>Read it slowly. A chapter built almost entirely from numbers still has a sentence buried in it worth more than the whole building.</p>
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
            <ArticleLink href="/blog/1-kings-5-explained">1 Kings 5</ArticleLink> closed with
            cedar already floating down from Lebanon, a labor force in the hundreds of thousands
            organized across Israel, and stone already being cut by Solomon&apos;s builders and
            Hiram&apos;s builders side by side. Nothing had actually been built yet. The chapter
            ended mid motion, materials ready, foundation stones shaped, the house itself still
            unbuilt.
          </p>
          <p>
            1 Kings 6 is where all of that preparation finally becomes walls. The deal, the
            timber, and the labor force from the previous chapter were never the point. They were
            only ever the setup for this one.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Kings 6 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. The Building Begins, Dated to the Month (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens by pinning the start of construction to two different calendars at once.</p>
        </div>
        <VerseQuote
          text="And it came to pass in the four hundred and eightieth year after the children of Israel were come out of the land of Egypt, in the fourth year of Solomon's reign over Israel, in the month Zif, which is the second month, that he began to build the house of the LORD."
          reference="1 Kings 6:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The writer dates this moment two ways: counting forward from the exodus out of
            Egypt, and counting from the start of Solomon&apos;s own reign. Zif was the second
            month of the Hebrew calendar, roughly spring. Measuring the temple&apos;s start against
            the exodus ties this building directly back to the nation&apos;s oldest memory of God
            rescuing them, not just to Solomon&apos;s own timeline.
          </p>
          <p>Then come the basic dimensions, stated plainly before anything else.</p>
        </div>
        <VerseQuote
          text="And the house which king Solomon built for the LORD, the length thereof was threescore cubits, and the breadth thereof twenty cubits, and the height thereof thirty cubits."
          reference="1 Kings 6:2"
        />
        <VerseQuote
          text="And the porch before the temple of the house, twenty cubits was the length thereof, according to the breadth of the house; and ten cubits was the breadth thereof before the house."
          reference="1 Kings 6:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>A cubit was roughly the length of a forearm, about a foot and a half, so
            the house itself ran about ninety feet long, thirty feet wide, and forty five feet
            high.</strong> That is a modest footprint by the standard of a modern church building.
            The temple was never meant to hold a crowd. It was built as a house for God to dwell
            in, with the nation worshiping in the courtyard outside it, not a sanctuary built to
            seat a congregation.
          </p>
          <p>
            The parallel account names exactly where this house stood. 2 Chronicles 3:1 says
            Solomon built it &quot;in mount Moriah, where the Lord appeared unto David his father,
            in the place that David had prepared in the threshingfloor of Ornan the Jebusite.&quot;
            That is the same ground{" "}
            <ArticleLink href="/blog/2-samuel-24-explained">
              David bought from Araunah the Jebusite to stop a plague
            </ArticleLink>
            , the spelling shifting slightly between the two books. And Moriah is the same region
            named in{" "}
            <ArticleLink href="/blog/genesis-22-explained">
              Genesis 22, where Abraham offered Isaac
            </ArticleLink>
            . Whether every tradition that pins the exact spot to that same hill is provable from
            the text, the region itself is named plainly in both places. The temple rose on ground
            already heavy with Israel&apos;s history before a single wall went up.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Stone Cut in Silence (verses 4 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Before describing the interior, the chapter lingers on how the building actually went up.</p>
        </div>
        <VerseQuote
          text="And for the house he made windows of narrow lights."
          reference="1 Kings 6:4"
        />
        <VerseQuote
          text="And against the wall of the house he built chambers round about, against the walls of the house round about, both of the temple and of the oracle: and he made chambers round about: The nethermost chamber was five cubits broad, and the middle was six cubits broad, and the third was seven cubits broad: for without in the wall of the house he made narrowed rests round about, that the beams should not be fastened in the walls of the house."
          reference="1 Kings 6:5 and 6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Three stories of side chambers wrapped around the main hall, each story slightly
            wider than the one below it, because the wall itself stepped inward as it rose,
            leaving ledges for the floor beams to rest on without ever cutting into the temple
            wall. &quot;The oracle&quot; names the innermost room, the Most Holy Place, mentioned
            here for the first time before the chapter ever describes what it looked like inside.
          </p>
          <p>Then comes the detail the chapter is most remembered for.</p>
        </div>
        <VerseQuote
          text="And the house, when it was in building, was built of stone made ready before it was brought thither: so that there was neither hammer nor axe nor any tool of iron heard in the house, while it was in building."
          reference="1 Kings 6:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Every stone arrived already shaped.</strong> The cutting, the finishing,
            and the fitting all happened at the quarry, far from the site itself, so that putting
            the temple together looked more like assembly than construction. The text&apos;s own
            reason is practical: dressing stone with hammer and chisel next to a holy site under
            construction would have been loud, messy work, better done elsewhere. Readers across
            the centuries have also heard a quieter lesson in it, that what gets built for God is
            prepared long before it ever shows up in public. The text itself only states the
            logistics. The application is worth sitting with, but it is not a second meaning
            hidden in the verse.
          </p>
          <p>Two more short notes close out this section.</p>
        </div>
        <VerseQuote
          text="The door for the middle chamber was in the right side of the house: and they went up with winding stairs into the middle chamber, and out of the middle into the third."
          reference="1 Kings 6:8"
        />
        <VerseQuote
          text="So he built the house, and finished it; and covered the house with beams and boards of cedar."
          reference="1 Kings 6:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Winding stairs connected the three levels of side chambers, entered through a
            single door on the south side. Verse 9 already calls the structure finished before the
            chapter has described a single piece of the gold or carving still to come. The shell
            went up first. Everything that made it beautiful came after.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A Word Tucked Inside the Walls (verses 11 to 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Right in the middle of a construction report, the narrative stops entirely.</p>
        </div>
        <VerseQuote
          text="And the word of the LORD came to Solomon, saying, Concerning this house which thou art in building, if thou wilt walk in my statutes, and execute my judgments, and keep all my commandments to walk in them; then will I perform my word with thee, which I spake unto David thy father:"
          reference="1 Kings 6:11 and 12"
        />
        <VerseQuote
          text="And I will dwell among the children of Israel, and will not forsake my people Israel."
          reference="1 Kings 6:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>These three verses are the real center of the chapter, even though they sit
            between two sections about cedar beams.</strong> God does not say the building secures
            His presence. He says obedience does. The promise He made to David through{" "}
            <ArticleLink href="/blog/2-samuel-7-explained">Nathan the prophet</ArticleLink>{" "}
            was never conditioned on the size of the house or the weight of the gold inside it. It
            was always conditioned on whether the king and the people who worshiped there actually
            kept His commandments.
          </p>
          <p>
            ⚠️ Solomon will say almost the same thing out loud at the temple&apos;s dedication, not
            long after this chapter: &quot;Will God indeed dwell on the earth? behold, the heaven
            and heaven of heavens cannot contain thee; how much less this house that I have
            builded?&quot; A building this size and this costly still could not contain God. 1
            Kings 6:13 already answers how He would actually dwell among His people anyway, not by
            being contained in a structure, but by staying faithful to a people who stayed faithful
            to Him.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Cedar, Gold, and a Cube for God to Dwell In (verses 14 to 22)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With the warning given, the chapter returns to the building and finally goes inside it.</p>
        </div>
        <VerseQuote
          text="So Solomon built the house, and finished it. And he built the walls of the house within with boards of cedar, both the floor of the house, and the walls of the ceiling: and he covered them on the inside with wood, and covered the floor of the house with planks of fir."
          reference="1 Kings 6:14 and 15"
        />
        <VerseQuote
          text="And he built twenty cubits on the sides of the house, both the floor and the walls with boards of cedar: he even built them for it within, even for the oracle, even for the most holy place."
          reference="1 Kings 6:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The back twenty cubits of the sixty cubit house were walled off entirely in cedar to
            form the oracle, the Most Holy Place, leaving forty cubits for the main hall in front
            of it, named in verse 17 as the temple proper.
          </p>
          <p>Then the chapter describes exactly what covered every inch of it.</p>
        </div>
        <VerseQuote
          text="And the cedar of the house within was carved with knops and open flowers: all was cedar; there was no stone seen."
          reference="1 Kings 6:18"
        />
        <VerseQuote
          text="And the oracle he prepared in the house within, to set there the ark of the covenant of the LORD. And the oracle in the forepart was twenty cubits in length, and twenty cubits in breadth, and twenty cubits in the height thereof: and he overlaid it with pure gold; and so covered the altar which was of cedar."
          reference="1 Kings 6:19 and 20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Twenty cubits long, twenty wide, twenty high. The oracle was built as a
            perfect cube, the one room in the whole structure built to hold the ark of the
            covenant.</strong> Knops were rounded, bud-like carvings, paired here with open
            flowers, covering cedar that was never left bare as plain wood. No stone showed
            anywhere inside the house, every surface wrapped in wood and then in gold.
          </p>
          <p>That shape is not the last cube in Scripture. Revelation 21:16 describes the New Jerusalem the same way centuries later, its length, breadth, and height all equal. A room built as a perfect cube to hold God&apos;s presence in Jerusalem finds its final echo in a whole city built the same way, at the very end of the Bible.</p>
        </div>
        <VerseQuote
          text="So Solomon overlaid the house within with pure gold: and he made a partition by the chains of gold before the oracle; and he overlaid it with gold."
          reference="1 Kings 6:21"
        />
        <VerseQuote
          text="And the whole house he overlaid with gold, until he had finished all the house: also the whole altar that was by the oracle he overlaid with gold."
          reference="1 Kings 6:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Gold chains marked the boundary in front of the oracle rather than a solid wall,
            visible but not meant to be crossed carelessly. By verse 22, the gold has stopped being
            a detail about one room and become a description of the entire house, floor to
            ceiling, nothing left uncovered.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Two Cherubim With Wings Touching (verses 23 to 28)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Inside the gold covered cube, two carved figures were placed to stand guard over the ark.</p>
        </div>
        <VerseQuote
          text="And within the oracle he made two cherubims of olive tree, each ten cubits high."
          reference="1 Kings 6:23"
        />
        <VerseQuote
          text="And five cubits was the one wing of the cherub, and five cubits the other wing of the cherub: from the uttermost part of the one wing unto the uttermost part of the other were ten cubits. And the other cherub was ten cubits: both the cherubims were of one measure and one size. The height of the one cherub was ten cubits, and so was it of the other cherub."
          reference="1 Kings 6:24 to 26"
        />
        <VerseQuote
          text="And he set the cherubims within the inner house: and they stretched forth the wings of the cherubims, so that the wing of the one touched the one wall, and the wing of the other cherub touched the other wall; and their wings touched one another in the midst of the house."
          reference="1 Kings 6:27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Carved from olive wood, each cherub stood ten cubits tall with a ten cubit
            wingspan, so that set side by side their outstretched wings reached wall to wall and
            met in the exact middle of the room.</strong> That same twenty cubit span is the width
            of the oracle itself. The cherubim were not an accent in the corner. Their wings filled
            the entire ceiling of the room where the ark would sit.
          </p>
          <p>
            💡 Cherubim were not a new image by this point in Israel&apos;s story. Smaller gold
            cherubim already stood on the mercy seat above the ark itself, described back in{" "}
            <ArticleLink href="/blog/exodus-25-explained">
              the pattern God gave Moses for the tabernacle
            </ArticleLink>
            . These two were the same picture scaled up to the size of a room, standing guard the
            way cherubim had guarded Eden&apos;s entrance after Adam and Eve were sent out of it.
          </p>
        </div>
        <VerseQuote
          text="And he overlaid the cherubims with gold."
          reference="1 Kings 6:28"
        />

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Carved Walls, Carved Doors (verses 29 to 35)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The same three images repeat across every surface the chapter still has left to describe.</p>
        </div>
        <VerseQuote
          text="And he carved all the walls of the house round about with carved figures of cherubims and palm trees and open flowers, within and without."
          reference="1 Kings 6:29"
        />
        <VerseQuote
          text="And the floor of the house he overlaid with gold, within and without."
          reference="1 Kings 6:30"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Cherubim, palm trees, and open flowers cover every wall, named together so often in
            this chapter that they function as the temple&apos;s single repeating design, not
            three unrelated decorations. Palm trees and flowers point back toward the garden
            imagery of Eden; cherubim point toward the guardians stationed at its gate. The whole
            house was carved to look like a way back into a garden humanity had been shut out of.
          </p>
          <p>The doors carried the same pattern.</p>
        </div>
        <VerseQuote
          text="And for the entering of the oracle he made doors of olive tree: the lintel and side posts were a fifth part of the wall. The two doors also were of olive tree; and he carved upon them carvings of cherubims and palm trees and open flowers, and overlaid them with gold, and spread gold upon the cherubims, and upon the palm trees."
          reference="1 Kings 6:31 and 32"
        />
        <VerseQuote
          text="So also made he for the door of the temple posts of olive tree, a fourth part of the wall. And the two doors were of fir tree: the two leaves of the one door were folding, and the two leaves of the other door were folding. And he carved thereon cherubims and palm trees and open flowers: and covered them with gold fitted upon the carved work."
          reference="1 Kings 6:33 to 35"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Olive wood for the oracle&apos;s doors, fir for the outer temple doors, both carved
            with the same cherubim and garden imagery and both covered in gold afterward. The
            builders were not improvising new designs from room to room. They were repeating one
            picture everywhere a person&apos;s eyes could land.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. Seven Years, Two Names for Time (verses 36 to 38)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes the way it opened, with a careful note of dates.</p>
        </div>
        <VerseQuote
          text="And he built the inner court with three rows of hewed stone, and a row of cedar beams."
          reference="1 Kings 6:36"
        />
        <VerseQuote
          text="In the fourth year was the foundation of the house of the LORD laid, in the month Zif: And in the eleventh year, in the month Bul, which is the eighth month, was the house finished throughout all the parts thereof, and according to all the fashion of it. So was he seven years in building it."
          reference="1 Kings 6:37 and 38"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The foundation went down in the month Zif of Solomon&apos;s fourth year.
            The last detail was finished in the month Bul of his eleventh year. Seven years from
            start to finish.</strong> Many Bible chronologies place the start of this project
            around 966 BC, though the exact calendar date depends on how a reader lines up
            Solomon&apos;s reign with the surrounding ancient world, and careful readers hold that
            number loosely. What the text itself insists on is simpler and sturdier: this was not
            a project rushed through in a single building season. Seven years of cedar, gold, and
            carving went into a house that would stand for centuries before it was ever
            destroyed.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Kings 6 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does the chapter stop a construction report to deliver a conditional
            warning?</strong> What the text says: verses 11 through 13 interrupt the description
            of cedar and chambers with God&apos;s own word to Solomon, tying His promise and His
            presence directly to obedience rather than to the building itself. How this is read:
            placing the warning in the exact middle of the chapter, between the shell of the house
            and its gold covered interior, is widely read as a deliberate structure, not an
            accident of editing. However beautiful the house becomes in the verses that follow,
            the reader has already been told plainly that the beauty was never the condition for
            God&apos;s presence.
          </p>
          <p>
            <strong>Is this the same hill where Abraham offered Isaac?</strong> What the text
            says: 1 Kings 6 itself never names the location. 2 Chronicles 3:1 names it &quot;mount
            Moriah,&quot; the same region Genesis 22:2 calls &quot;the land of Moriah&quot; where
            Abraham was told to offer Isaac. How this is read: the region named in both passages
            is the same, which most readers take as more than coincidence, a place of costly
            obedience in Genesis becoming the site of worship built on costly obedience here. The
            text supports the connection between the two regions plainly; it does not pinpoint the
            exact rock or ridge involved, so that level of precision is tradition, not Scripture.
          </p>
          <p>
            <strong>Why no hammer or axe heard during construction?</strong> What the text says:
            verse 7 states plainly that every stone arrived already dressed, so no iron tool was
            heard on site. How this is read: the plain reason given is practical, stone finishing
            is loud and messy work better done at the quarry. Many readers have also drawn a
            devotional lesson from the quiet, that a life built for God is shaped long before it
            is ever seen in public. Both can be true at once, the practical reason being what the
            verse actually states, and the lesson being a fair application a reader draws from it
            without claiming the text itself encodes it.
          </p>
          <p>
            <strong>Why does a perfect cube matter for the oracle?</strong> What the text says:
            verse 20 gives the oracle&apos;s length, breadth, and height as all twenty cubits. How
            this is read: the shape is unusual enough in the chapter&apos;s own measurements,
            every other room and porch in 1 Kings 6 has different lengths and widths, that most
            readers take the cube as deliberate rather than coincidental. Revelation 21:16 later
            describes the New Jerusalem with the same equal measurements, which many readers see as
            an echo of this room, though the Bible itself never states that connection in so many
            words.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Kings 6
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Kings 6:12 and 13</h3>
        <VerseQuote
          text="If thou wilt walk in my statutes, and execute my judgments, and keep all my commandments to walk in them; then will I perform my word with thee, which I spake unto David thy father: And I will dwell among the children of Israel, and will not forsake my people Israel."
          reference="1 Kings 6:12 and 13"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The whole point of the chapter in two verses: a house this grand still depended entirely on obedience, not on cedar or gold.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Kings 6:7</h3>
        <VerseQuote
          text="And the house, when it was in building, was built of stone made ready before it was brought thither: so that there was neither hammer nor axe nor any tool of iron heard in the house, while it was in building."
          reference="1 Kings 6:7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The most quoted detail in the chapter, a holy site rising in near silence because every stone was shaped somewhere else first.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Kings 6:20</h3>
        <VerseQuote
          text="And the oracle in the forepart was twenty cubits in length, and twenty cubits in breadth, and twenty cubits in the height thereof: and he overlaid it with pure gold; and so covered the altar which was of cedar."
          reference="1 Kings 6:20"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A perfect cube built to hold the ark of the covenant, gold on every surface, with an echo that reaches all the way to Revelation.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Kings 6:27</h3>
        <VerseQuote
          text="And he set the cherubims within the inner house: and they stretched forth the wings of the cherubims, so that the wing of the one touched the one wall, and the wing of the other cherub touched the other wall; and their wings touched one another in the midst of the house."
          reference="1 Kings 6:27"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Two carved guardians with wings spanning the entire room, the same image once small enough to sit on the mercy seat, now filling a ceiling.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Kings 6:38</h3>
        <VerseQuote
          text="And in the eleventh year, in the month Bul, which is the eighth month, was the house finished throughout all the parts thereof, and according to all the fashion of it. So was he seven years in building it."
          reference="1 Kings 6:38"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Seven years between a foundation and a finished house, a reminder that nothing in this chapter was rushed.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Kings 6
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 1 Kings 6?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Solomon builds the temple in Jerusalem over seven years, starting in the fourth year of
          his reign. The chapter describes the building&apos;s dimensions, the silent stonework,
          God&apos;s conditional word tied to the project, the gold covered interior and oracle,
          two large cherubim carved for the inner room, and the carved cherubim, palm trees, and
          flowers covering nearly every surface.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How big was Solomon&apos;s temple?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          About ninety feet long, thirty feet wide, and forty five feet high, based on a cubit of
          roughly a foot and a half. It was built as a house for God to dwell in, not a building
          meant to seat a crowd of worshipers inside it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was there no hammer or axe heard while it was being built?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 7 says every stone arrived already dressed, cut and finished at the quarry before
          being brought to the site. The practical reason was to keep the loud, messy work of
          stone cutting away from the holy site itself, though many readers have also drawn a
          devotional lesson from the quiet.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was the oracle in Solomon&apos;s temple?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The oracle was the Most Holy Place, the innermost room of the temple, built as a perfect
          twenty cubit cube and overlaid entirely in gold. It held the ark of the covenant and the
          two large cherubim carved to guard over it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was the temple built on the same hill where Abraham offered Isaac?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          2 Chronicles 3:1 names the site as mount Moriah, the same region Genesis 22:2 names as
          the place Abraham was told to offer Isaac. The two passages agree on the region. The
          exact spot within it is tradition built on top of that shared name, not something 1
          Kings 6 itself states.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does God interrupt the building description with a warning?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 11 through 13 tie God&apos;s promise and presence directly to Solomon and
          Israel&apos;s obedience, not to the size or beauty of the building. Placed in the exact
          middle of the chapter, before any of the gold or carving is described, it makes clear
          the house itself was never going to be enough on its own.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How long did it take to build the temple?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Seven years, from the foundation laid in the month Zif of Solomon&apos;s fourth year to
          the finished house in the month Bul of his eleventh year.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What did the cherubim in the temple look like?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Two carved olive wood cherubim, each ten cubits tall with a ten cubit wingspan, set so
          their outstretched wings touched the opposite walls and met each other in the exact
          middle of the oracle. They were a larger version of the smaller gold cherubim already
          described on the ark&apos;s mercy seat.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why were cherubim, palm trees, and flowers carved on everything?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The same three images repeat across the walls and doors throughout the chapter, pointing
          back toward Eden&apos;s garden imagery and the cherubim who guarded its entrance after
          Adam and Eve were sent out. The temple was carved to look like a way back into a garden,
          not a random decorative choice.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Solomon&apos;s temple actually contain God?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. Solomon himself says as much at the temple&apos;s dedication soon after this chapter,
          asking how a house could contain the One the heaven of heavens cannot contain. 1 Kings
          6:13 had already answered how God would dwell among His people anyway, through
          faithfulness to a covenant, not through being physically housed in a building.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Kings 6 reads like a construction report, and that is exactly why the one sentence that is not about construction stands out so clearly.</p>
          <p>
            📌 <strong>A building this costly still was not the point.</strong> God interrupted
            the cedar and the gold to say His presence depended on obedience, not on the size of
            the house built for Him.
          </p>
          <p>
            📌 <strong>What gets built for God is often shaped where no one is watching.</strong>{" "}
            Every stone of the temple arrived already finished, cut and dressed far from the site
            itself, long before it was ever set in place.
          </p>
          <p>
            📌 <strong>The most guarded room was built to look like a way back into a
            garden.</strong> Cherubim, palm trees, and open flowers covering the oracle&apos;s
            walls were not decoration for its own sake. They pictured the very thing humanity lost
            at Eden&apos;s gate.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Whatever you are building right now, in your home, your work, or your own walk with
            God, ask honestly whether it is resting on obedience or only on how impressive it
            looks from the outside.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
