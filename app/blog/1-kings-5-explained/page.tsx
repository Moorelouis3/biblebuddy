import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-kings-5-explained", {
  title: "1 Kings 5 Explained: Hiram, Cedar, and Building the Temple",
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

export default function OneKingsFiveExplainedPage() {
  return (
    <BlogPostShell
      slug="1-kings-5-explained"
      title={<>📖 1 Kings 5 Explained: Hiram, Cedar, and Building the Temple</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>The temple does not start with a stone. It starts with a letter.</p>
            <p>
              <strong>1 Kings 5 explained</strong> is the chapter where that call happens. A foreign
              king hears that Israel has a new ruler and sends his own servants to Jerusalem.
              Solomon writes back with an explanation, then a request. What follows is a trade deal,
              a labor draft, and a quarry full of stone, all before a single beam of the temple is
              set in place.
            </p>
            <p>Maybe you have started a big project and realized the hardest part was never the building itself. It was everything that had to be arranged first.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Who was Hiram, and why did he care who ruled Israel?</li>
            <li>❓ Why couldn&apos;t David build the temple himself?</li>
            <li>❓ Was the thirty thousand man labor force the same thing Pharaoh once did to Israel?</li>
            <li>❓ And why does the Bible spend a whole chapter on timber and wheat?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>1 Kings 5 is the chapter where a promise made years earlier, in a tent, to
              a different king, finally starts turning into cut stone and floated cedar.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: Hiram&apos;s opening message,
              Solomon&apos;s explanation of why now and not before, the deal they strike, the
              covenant it becomes, the labor force that made it possible, and the stones already
              being shaped before the next chapter even begins.
            </p>
            <p>Read it slowly. A chapter with no miracle in it still shows exactly how a promise from God gets built, one arrangement at a time.</p>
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
            <ArticleLink href="/blog/1-kings-4-explained">1 Kings 4</ArticleLink> closed out a
            description of Solomon&apos;s kingdom at its height: a government that ran smoothly,
            borders that stretched to the edge of the promise made to Abraham, and a king whose
            wisdom had already made him famous among nations that had never sent him a single
            soldier.
          </p>
          <p>
            That wisdom is about to be tested in a different way. A kingdom at peace with full
            tables is one kind of achievement. Building God a house is another. 1 Kings 5 is where
            the actual work of the temple begins, not with a hammer, but with a letter.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Kings 5 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Hiram Reaches Out, Remembering David (verse 1)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with someone else making the first move.</p>
        </div>
        <VerseQuote
          text="And Hiram king of Tyre sent his servants unto Solomon; for he had heard that they had anointed him king in the room of his father: for Hiram was ever a lover of David."
          reference="1 Kings 5:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Tyre was a wealthy coastal city to the north, famous across the ancient world for its
            sailors, its timber trade, and its skilled craftsmen. Hiram had been an ally of
            David&apos;s, and that loyalty did not end with David&apos;s death. News of a new king
            in Jerusalem traveled fast enough that Hiram&apos;s own envoys arrived almost before
            Solomon had settled into the throne.
          </p>
          <p>
            💡 &quot;A lover of David&quot; describes a real political friendship, not a vague
            compliment. Tyre and Israel had history together, and Hiram&apos;s first instinct was
            to extend that same relationship to David&apos;s son without being asked.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Solomon&apos;s Answer: Rest Instead of War (verses 2 to 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Solomon writes back, and his reply opens with an explanation nobody asked him to give.</p>
        </div>
        <VerseQuote
          text="Thou knowest how that David my father could not build an house unto the name of the LORD his God for the wars which were about him on every side, until the LORD put them under the soles of his feet."
          reference="1 Kings 5:3"
        />
        <VerseQuote
          text="But now the LORD my God hath given me rest on every side, so that there is neither adversary nor evil occurrent."
          reference="1 Kings 5:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>David was not forbidden from building the temple because he was unworthy. He
            was prevented because his whole reign was spent fighting.</strong> A house for God needed
            a kingdom at rest to build it, and David never got one. Solomon did, and he names that
            rest as the reason the work can finally start.
          </p>
          <p>Then Solomon states the actual plan, and ties it to a promise from a previous generation.</p>
        </div>
        <VerseQuote
          text="And, behold, I purpose to build an house unto the name of the LORD my God, as the LORD spake unto David my father, saying, Thy son, whom I will set upon thy throne in thy room, he shall build an house unto my name."
          reference="1 Kings 5:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            That line is not Solomon inventing a mission for himself. It is God&apos;s own word to
            David, carried to Solomon through{" "}
            <ArticleLink href="/blog/2-samuel-7-explained">
              Nathan the prophet, years before Solomon was even king
            </ArticleLink>
            . &quot;He shall build an house unto my name&quot; was spoken once, to a different man,
            about a son who had not been born yet. 1 Kings 5 is that exact sentence finally reaching
            the stage of lumber orders.
          </p>
          <p>Then comes the actual request, and an honest admission tucked inside it.</p>
        </div>
        <VerseQuote
          text="Now therefore command thou that they hew me cedar trees out of Lebanon; and my servants shall be with thy servants: and unto thee will I give hire for thy servants according to all that thou shalt appoint: for thou knowest that there is not among us any that can skill to hew timber like unto the Sidonians."
          reference="1 Kings 5:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Solomon, the wisest king Israel ever had, plainly admits his own people do not have
            the skill for this particular job. The Sidonians, Hiram&apos;s people, were the
            recognized experts at cutting Lebanon&apos;s cedar. Building God&apos;s house did not
            require Solomon to pretend Israel could do everything alone. It required him to be
            honest about where help was needed and pay fairly for it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Hiram&apos;s Joy, and a Deal in Wood and Food (verses 7 to 11)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Hiram&apos;s reaction to the request is worth noticing before the terms of the deal itself.</p>
        </div>
        <VerseQuote
          text="And it came to pass, when Hiram heard the words of Solomon, that he rejoiced greatly, and said, Blessed be the LORD this day, which hath given unto David a wise son over this great people."
          reference="1 Kings 5:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Hiram was not a worshiper of the LORD. He ruled a Phoenician city with its own gods.
            Yet here he blesses Israel&apos;s God by name, and does it with real joy, not polite
            diplomacy. A foreign king recognizing God&apos;s hand on Solomon, before the temple has
            a single stone in place, is its own small preview of what the finished house will
            eventually draw from the nations around it.
          </p>
          <p>The actual terms follow immediately, and they are specific.</p>
        </div>
        <VerseQuote
          text="And Hiram sent to Solomon, saying, I have considered the things which thou sentest to me for: and I will do all thy desire concerning timber of cedar, and concerning timber of fir."
          reference="1 Kings 5:8"
        />
        <VerseQuote
          text="My servants shall bring them down from Lebanon unto the sea: and I will convey them by sea in floats unto the place that thou shalt appoint me, and will cause them to be discharged there, and thou shalt receive them: and thou shalt accomplish my desire, in giving food for my household."
          reference="1 Kings 5:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The logistics are as real as the theology.</strong> Cedar logs cut in the
            mountains of Lebanon could not simply be carried to Jerusalem overland. Hiram&apos;s men
            floated them down to the Mediterranean coast and towed them by sea to wherever Solomon
            chose to land them, almost certainly Joppa, before the final overland haul up to
            Jerusalem. Hiram did not ask for money back. He asked for food, since Tyre&apos;s coastal
            land was better suited to trade than to feeding a whole kingdom from its own fields.
          </p>
        </div>
        <VerseQuote
          text="So Hiram gave Solomon cedar trees and fir trees according to all his desire."
          reference="1 Kings 5:10"
        />
        <VerseQuote
          text="And Solomon gave Hiram twenty thousand measures of wheat for food to his household, and twenty measures of pure oil: thus gave Solomon to Hiram year by year."
          reference="1 Kings 5:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;Year by year&quot; signals this was not a one time trade for a single shipment.
            It was an ongoing arrangement, wheat and oil flowing north on a schedule for as long as
            the building and the relationship lasted.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. A League of Peace, and a Promise Finally Kept (verse 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>One short verse sits between the trade deal and the labor force, and it is doing more work than its length suggests.</p>
        </div>
        <VerseQuote
          text="And the LORD gave Solomon wisdom, as he promised him: and there was peace between Hiram and Solomon; and they two made a league together."
          reference="1 Kings 5:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This verse answers a question the chapter never directly asks: how did two
            kings from two different nations and two different religions end up this well
            aligned?</strong> The text says it plainly. The wisdom God gave Solomon{" "}
            <ArticleLink href="/blog/1-kings-3-explained">at Gibeon</ArticleLink> is the same wisdom
            now managing a cross border trade agreement without a single recorded dispute.
            &quot;Made a league&quot; describes a formal treaty, not just good feelings, the kind of
            binding agreement two kingdoms would have put their names to.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Thirty Thousand Men, One Month at a Time (verses 13 to 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With the material secured, the chapter turns to the much larger problem of labor.</p>
        </div>
        <VerseQuote
          text="And king Solomon raised a levy out of all Israel; and the levy was thirty thousand men."
          reference="1 Kings 5:13"
        />
        <VerseQuote
          text="And he sent them to Lebanon, ten thousand a month by courses: a month they were in Lebanon, and two months at home: and Adoniram was over the levy."
          reference="1 Kings 5:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Thirty thousand men sounds enormous until the rotation is explained. Only ten
            thousand served in Lebanon at any one time, each man away for a single month before two
            months back home with his own family and fields. It is still a draft, a king
            conscripting labor out of the general population of Israel, but it was structured to
            spread the burden rather than let it fall permanently on any one household.
          </p>
          <p>Two more groups round out the workforce.</p>
        </div>
        <VerseQuote
          text="And Solomon had threescore and ten thousand that bare burdens, and fourscore thousand hewers in the mountains;"
          reference="1 Kings 5:15"
        />
        <VerseQuote
          text="Beside the chief of Solomon's officers which were over the work, three thousand and three hundred, which ruled over the people that wrought in the work."
          reference="1 Kings 5:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Seventy thousand carried materials, eighty thousand cut stone in the mountains, and
            three thousand three hundred supervised the whole operation. Added to the Lebanon levy,
            this is a workforce in the hundreds of thousands, organized well before a single wall of
            the temple exists.
          </p>
          <p>
            A name worth remembering sits quietly in verse 14. Adoniram, the officer placed over the
            levy here, is widely taken to be the same man named Adoram who later serves King
            Rehoboam as the officer over tribute, and whom all Israel stones to death the day they
            reject Solomon&apos;s son as king. If that identification is right, the man managing this
            labor force at the height of Solomon&apos;s glory is still at his post decades later, the
            day the kingdom splits over exactly this kind of forced service.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Stones Cut Before a Single Wall Rises (verses 17 and 18)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter ends not with a wall standing, but with the raw material already being shaped for one.</p>
        </div>
        <VerseQuote
          text="And the king commanded, and they brought great stones, costly stones, and hewed stones, to lay the foundation of the house."
          reference="1 Kings 5:17"
        />
        <VerseQuote
          text="And Solomon's builders and Hiram's builders did hew them, and the stonesquarers: so they prepared timber and stones to build the house."
          reference="1 Kings 5:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice who is doing the cutting. Not only Solomon&apos;s builders. Hiram&apos;s
            builders too, working the same stone side by side.</strong> The temple&apos;s foundation
            is being prepared by two nations&apos; craftsmen together before Israelite and Phoenician
            hands ever lay a single block in place. The chapter closes mid motion, timber floated,
            stone cut, nothing yet built, which is exactly where 1 Kings 6 is about to pick up.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Kings 5 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Was the thirty thousand man levy forced slavery, the same thing Pharaoh did to
            Israel in Egypt?</strong> What the text says: verse 13 states plainly that Solomon
            &quot;raised a levy out of all Israel,&quot; and Adoniram was set over it. How this is
            read: the picture gets more complicated two chapters later. 1 Kings 9:22 says
            specifically that Solomon made no bondmen of the children of Israel, reserving that
            harsher permanent servitude for the Canaanite peoples who remained in the land, while
            Israelites served in rotation and in positions of command. 2 Chronicles 2:17 and 18 goes
            further, describing the heavy laborers, the bearers and hewers, as counted from the
            foreigners living in the land rather than from Israel at all. The most common way readers
            hold these texts together is that Israelites served in a structured, rotating national
            service while the hardest and most permanent labor fell on others, which is a real
            difference from Egypt&apos;s slavery even though the word &quot;levy&quot; still makes a
            careful reader uneasy, especially remembering{" "}
            <ArticleLink href="/blog/exodus-1-explained">
              Israel&apos;s own history as forced labor under Pharaoh
            </ArticleLink>
            .
          </p>
          <p>
            <strong>Is the Adoniram of verse 14 the same official stoned to death in 1 Kings
            12?</strong> What the text says: 1 Kings 5:14 names Adoniram over the Lebanon levy. 1
            Kings 12:18 names an officer over tribute, spelled Adoram, whom all Israel stones when
            Rehoboam refuses to lighten the labor demands his father built. How this is read: many
            readers take these as the same man, the names being a known variant spelling, which would
            mean the official running this very labor system is still in that same office when it
            finally costs him his life decades later. Scripture never states the identification as a
            fact beyond question, so it is held as likely rather than certain.
          </p>
          <p>
            <strong>Why does Hiram, a pagan king, bless the LORD by name?</strong> What the text
            says: verse 7 has Hiram say &quot;Blessed be the LORD this day&quot; without any sign he
            has abandoned his own gods. How this is read: the text does not present Hiram as a
            convert. It presents him recognizing, from the outside, that something real was behind
            David&apos;s son. Scripture elsewhere shows God willing to let even those outside His
            covenant see and speak truly about His hand on His people, without that recognition being
            the same thing as saving faith.
          </p>
          <p>
            <strong>Why does the Bible give a whole chapter to a construction contract and a
            labor roster?</strong> What the text says: the chapter is built almost entirely from
            trade terms, numbers, and work assignments, with no miracle or dramatic confrontation in
            it. How this is read: Scripture treats the ordinary, unglamorous arrangements behind a
            holy project as worth recording honestly, not just the finished result. A promise from God
            still has to move through real timber contracts and a real payroll to become a real
            building.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Kings 5
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Kings 5:5</h3>
        <VerseQuote
          text="And, behold, I purpose to build an house unto the name of the LORD my God, as the LORD spake unto David my father, saying, Thy son, whom I will set upon thy throne in thy room, he shall build an house unto my name."
          reference="1 Kings 5:5"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A promise spoken to David years earlier, through the prophet Nathan, finally stated back as the plan of action it was always meant to become.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Kings 5:4</h3>
        <VerseQuote
          text="But now the LORD my God hath given me rest on every side, so that there is neither adversary nor evil occurrent."
          reference="1 Kings 5:4"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The simple reason David never got to build the temple and Solomon did, a kingdom finally at rest instead of at war.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Kings 5:12</h3>
        <VerseQuote
          text="And the LORD gave Solomon wisdom, as he promised him: and there was peace between Hiram and Solomon; and they two made a league together."
          reference="1 Kings 5:12"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that explains why a foreign trade deal went this smoothly, a gift from God quietly running underneath a business arrangement.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Kings 5:7</h3>
        <VerseQuote
          text="And it came to pass, when Hiram heard the words of Solomon, that he rejoiced greatly, and said, Blessed be the LORD this day, which hath given unto David a wise son over this great people."
          reference="1 Kings 5:7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A foreign king praising Israel&apos;s God by name before a single stone of the temple is cut, an early hint of what the finished house would one day draw from the nations.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Kings 5:18</h3>
        <VerseQuote
          text="And Solomon's builders and Hiram's builders did hew them, and the stonesquarers: so they prepared timber and stones to build the house."
          reference="1 Kings 5:18"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Two nations&apos; craftsmen shaping the same stones together, the quiet, practical start of a building meant for far more than one nation alone.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Kings 5
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 1 Kings 5?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Hiram king of Tyre reaches out to the newly crowned Solomon, and the two strike a deal:
          Hiram supplies cedar and fir timber from Lebanon, and Solomon pays with wheat and oil. The
          two kings form a formal treaty, Solomon raises a massive labor force from Israel and from
          his workforce of stone cutters, and the chapter ends with the foundation stones already
          being cut for the temple.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Hiram king of Tyre?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He ruled the Phoenician coastal city of Tyre, known for its ships, its trade, and its
          skilled timber workers and craftsmen. He had been an ally of David, and that loyalty
          carried over to Solomon as soon as Hiram heard a new king had been anointed.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why couldn&apos;t David build the temple himself?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Solomon explains in verse 3 that David spent his reign surrounded by wars on every side,
          leaving him no season of rest in which to build. Solomon inherited a kingdom already at
          peace, which is the specific condition he names for why the work could finally begin under
          him instead.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Solomon&apos;s labor force the same as the slavery Israel suffered in Egypt?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Not exactly. Solomon did raise a levy of thirty thousand Israelites, but 1 Kings 9:22 says
          he made no permanent bondmen of Israel, reserving that for the Canaanite peoples still in
          the land. The Israelite service described here rotated, one month away and two months at
          home, which is a real difference from Egypt&apos;s unending slavery, even if the word
          &quot;levy&quot; still makes the comparison worth asking about.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Adoniram?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He was the officer Solomon placed over the labor levy sent to Lebanon. Many readers
          identify him with the official named Adoram who appears decades later in 1 Kings 12,
          stoned by Israel the day they reject continuing under that same kind of forced labor.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Solomon need timber from Lebanon instead of using Israel&apos;s own wood?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Lebanon&apos;s cedar and fir were considered the finest building timber in the ancient Near
          East, and Solomon says plainly in verse 6 that his own people lacked the skill to cut it
          the way the Sidonians did. Getting the temple built right meant admitting what Israel could
          not do alone.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was the &quot;league&quot; between Hiram and Solomon?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It was a formal treaty between the two kingdoms, not just a friendly understanding. Verse
          12 ties the peace behind that treaty directly to the wisdom God had already given Solomon.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does 1 Kings 5 connect to 2 Samuel 7?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Solomon&apos;s explanation in verse 5 directly quotes the promise God gave David through
          Nathan the prophet years earlier, that David&apos;s son would be the one to build God a
          house. 1 Kings 5 is that promise finally moving from a spoken word into an actual building
          contract.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Nothing in 1 Kings 5 gets built by the last verse, and that is the point worth sitting with.</p>
          <p>
            📌 <strong>A promise from God still has to travel through ordinary arrangements to
            become real.</strong> Nathan&apos;s word to David about a son who would build God a house
            did not arrive as a finished temple. It arrived as a letter, a trade deal, and a payroll.
          </p>
          <p>
            📌 <strong>Rest is not wasted time. It is what makes certain work possible at
            all.</strong> David&apos;s wars were not a failure on his part, and Solomon&apos;s peace
            was not an accident on his. The temple needed exactly the season Solomon was given.
          </p>
          <p>
            📌 <strong>Being honest about what you cannot do well is not weakness.</strong> Solomon
            admitted Israel lacked the skill Hiram&apos;s people had, paid fairly for it, and the
            temple was better for that honesty.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Look at whatever God has put in front of you to build right now, and ask plainly what
            help you actually need to do it well, the way Solomon asked Hiram, instead of pretending
            you have to do it alone.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
