import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-chronicles-25-explained", {
  title: "1 Chronicles 25 Explained: 288 Musicians Chosen by Lot",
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

export default function OneChroniclesTwentyFiveExplainedPage() {
  return (
    <BlogPostShell
      slug="1-chronicles-25-explained"
      title={<>📖 1 Chronicles 25 Explained: 288 Musicians Chosen by Lot</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A harp and a prophecy are not two different jobs in this chapter. They are the same job.</p>
            <p>
              <strong>1 Chronicles 25 explained</strong> is the chapter where David sets apart
              three musical families, Asaph, Heman, and Jeduthun, to serve the temple with
              instruments instead of swords or sacrifices. Their descendants add up to two hundred
              eighty eight trained singers and players, and every single one of them, the famous
              grown son and the newest student alike, gets his turn decided the same way the
              priests just got theirs in the last chapter: by lot.
            </p>
            <p>Maybe you have skimmed a chapter full of music terms and names and moved straight on.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ How can playing a harp count as prophesying?</li>
            <li>❓ Why does one family produce seventeen children and get counted first?</li>
            <li>❓ Why does the teacher draw the same lot as the student?</li>
            <li>❓ And what does any of this have to do with the Psalms you already know?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>1 Chronicles 25 is David deciding that worship in the temple would be led
              by trained musicians, organized as carefully as the priesthood itself.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the three families set apart to
              prophesy with instruments, the oddly large household that leads the list, the total
              count of skilled musicians, the lot that gave a beginner the same chance as a
              veteran, and the twenty four courses that came out of it.
            </p>
            <p>A list of unfamiliar names turns out to be the reason the temple always had music, and never by accident.</p>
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
            <ArticleLink href="/blog/1-chronicles-24-explained">1 Chronicles 24</ArticleLink>{" "}
            organized Aaron&apos;s surviving priestly line into twenty four courses by lot, then
            carried the rest of the Levite genealogy forward one more generation and said that
            those families too were assigned their duties the same way.
          </p>
          <p>
            📌 <strong>1 Chronicles 25 takes the one Levite job chapter 23 already named,
            music, and gives it the exact same treatment the priesthood just received.</strong>{" "}
            Singing and playing instruments in the house of the LORD was not a casual role left to
            whoever felt like showing up. It had families, a chain of command, a headcount, and a
            schedule, same as everything else David organized before Solomon&apos;s temple
            opened.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Chronicles 25 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Three Families Set Apart to Prophesy With Instruments (verse 1)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens by naming the job before it names a single person doing it.</p>
        </div>
        <VerseQuote
          text="Moreover David and the captains of the host separated to the service of the sons of Asaph, and of Heman, and of Jeduthun, who should prophesy with harps, with psalteries, and with cymbals: and the number of the workmen according to their service was:"
          reference="1 Chronicles 25:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 David does not do this alone. &quot;David and the captains of the host&quot; means
            military commanders took part in setting apart musicians, the same mix of king and
            army leadership that organized Israel&apos;s fighting men.
          </p>
          <p>
            📌 <strong>The word to notice is &quot;prophesy.&quot; These men did not simply play
            background music. Scripture calls what they did with harps, psalteries, and cymbals a
            form of prophesying.</strong> That sounds strange until you remember{" "}
            <ArticleLink href="/blog/1-samuel-10-explained">1 Samuel 10</ArticleLink>, where a
            whole company of prophets came down from a high place with a psaltery, a tabret, a
            pipe, and a harp before them, prophesying as they played. Music and prophetic speech
            were never two separate categories in Israel&apos;s worship.{" "}
            <ArticleLink href="/blog/2-kings-3-explained">2 Kings 3</ArticleLink> shows the same
            link later, when Elisha calls for a minstrel and the hand of the LORD comes on him
            only once the music starts.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Three Households, One of Them Unusually Large (verses 2 to 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter names each family in turn, and the sizes are not even close to equal.</p>
        </div>
        <VerseQuote
          text="Of the sons of Asaph; Zaccur, and Joseph, and Nethaniah, and Asarelah, the sons of Asaph under the hands of Asaph, which prophesied according to the order of the king."
          reference="1 Chronicles 25:2"
        />
        <VerseQuote
          text="Of Jeduthun: the sons of Jeduthun; Gedaliah, and Zeri, and Jeshaiah, Hashabiah, and Mattithiah, six, under the hands of their father Jeduthun, who prophesied with a harp, to give thanks and to praise the LORD."
          reference="1 Chronicles 25:3"
        />
        <VerseQuote
          text="Of Heman: the sons of Heman: Bukkiah, Mattaniah, Uzziel, Shebuel, and Jerimoth, Hananiah, Hanani, Eliathah, Giddalti, and Romamtiezer, Joshbekashah, Mallothi, Hothir, and Mahazioth: All these were the sons of Heman the king's seer in the words of God, to lift up the horn. And God gave to Heman fourteen sons and three daughters."
          reference="1 Chronicles 25:4 and 5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Asaph has four sons listed. Jeduthun&apos;s verse names only five, Gedaliah, Zeri,
            Jeshaiah, Hashabiah, and Mattithiah, yet still totals &quot;six.&quot; The missing
            sixth name, Shimei, never gets listed here at all. He only shows up later, drawing the
            tenth course in the chapter&apos;s own numbered list. Heman has fourteen sons and three
            daughters, seventeen children in total, more than Asaph and Jeduthun combined.
          </p>
          <p>
            💡 Verse 5 calls Heman &quot;the king&apos;s seer in the words of God.&quot; A seer is
            another word for a prophet, the same title used for Samuel long before kings existed
            in Israel. Heman was not simply a gifted musician who happened to serve the king. He
            held a prophetic office at the royal court, which is exactly why his children get
            counted as a direct gift from God rather than simply a large family.
          </p>
          <p>
            ⚠️ Heman&apos;s own ancestry makes this even sharper.{" "}
            <ArticleLink href="/blog/1-chronicles-6-explained">1 Chronicles 6</ArticleLink> traces
            him back through his father Joel to his grandfather Shemuel, the Hebrew form of the
            name Samuel. Most readers identify this with Samuel the prophet, whose two sons,
            including one named Joel, are named in{" "}
            <ArticleLink href="/blog/1-samuel-8-explained">1 Samuel 8</ArticleLink> as corrupt
            judges who took bribes. If that identification holds, Heman the prophetic seer was the
            grandson of Israel&apos;s last judge and the son of one of the men whose failure
            pushed Israel to demand a king in the first place. A prophetic gift did not skip a
            generation marked by that kind of failure; it simply kept being passed down the family
            line.
          </p>
          <p>Verse 6 then states the one rule that bound all three households together.</p>
        </div>
        <VerseQuote
          text="All these were under the hands of their father for song in the house of the LORD, with cymbals, psalteries, and harps, for the service of the house of God, according to the king's order to Asaph, Jeduthun, and Heman."
          reference="1 Chronicles 25:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Every son, no matter which family, served under his own father&apos;s
            direction, and every father served under the king&apos;s order.</strong> Talent did
            not put anyone outside that chain. Even Heman, a seer in his own right, still answered
            to David&apos;s instruction for how the music would run.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Two Hundred Eighty Eight Musicians, All Skilled (verse 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter widens out from the three fathers to everyone trained under them.</p>
        </div>
        <VerseQuote
          text="So the number of them, with their brethren that were instructed in the songs of the LORD, even all that were cunning, was two hundred fourscore and eight."
          reference="1 Chronicles 25:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;Cunning&quot; here simply means skilled, not deceptive. Two hundred fourscore
            and eight is old English for two hundred eighty eight, and &quot;fourscore&quot; shows
            up again in the chapter&apos;s own math a few verses later, since twenty four courses
            of twelve men each also come to two hundred eighty eight exactly.
          </p>
          <p>
            📌 <strong>That number is not a rough estimate. Every one of these two hundred eighty
            eight men had already been instructed in the songs of the LORD before this chapter
            ever assigned him a turn.</strong> Nobody was handed an instrument and told to figure
            it out during an actual service.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. A Lot That Did Not Care Who Was More Experienced (verse 8)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With two hundred eighty eight skilled men to schedule, the chapter explains exactly how their turns were set.</p>
        </div>
        <VerseQuote
          text="And they cast lots, ward against ward, as well the small as the great, the teacher as the scholar."
          reference="1 Chronicles 25:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;Ward against ward&quot; means group against group, each rotation drawn
            against the others rather than simply assigned in order of seniority.
          </p>
          <p>
            📌 <strong>&quot;The teacher as the scholar&quot; is the detail worth sitting with.
            A man who had trained others for years drew the exact same odds as the student he had
            just finished training.</strong> Years of proven skill bought no shortcut past the
            draw.{" "}
            <ArticleLink href="/blog/proverbs-16-explained">Proverbs 16:33</ArticleLink> states the
            principle behind this kind of lot plainly: it is cast into the lap, but the LORD
            decides where it falls. Two hundred eighty eight musicians, some famous already, some
            barely finished training, all trusted the same method to settle who played when.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Twenty Four Courses, and the First Lot Skips the Founder (verses 9 to 31)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter now lists the actual order the lots produced, one course at a time.</p>
        </div>
        <VerseQuote
          text="Now the first lot came forth for Asaph to Joseph: the second to Gedaliah, who with his brethren and sons were twelve:"
          reference="1 Chronicles 25:9"
        />
        <VerseQuote
          text="The thirteenth to Shubael, he, his sons, and his brethren, were twelve: The fourteenth to Mattithiah, he, his sons, and his brethren, were twelve:"
          reference="1 Chronicles 25:20 and 21"
        />
        <VerseQuote
          text="The four and twentieth to Romamtiezer, he, his sons, and his brethren, were twelve."
          reference="1 Chronicles 25:31"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Look closely at who receives the very first lot. Not Asaph himself. Joseph, one of
            Asaph&apos;s own four sons, draws the first course, while Asaph&apos;s name only
            appears to identify whose family the lot belongs to.
          </p>
          <p>
            📌 <strong>The founder of the family did not quietly claim the top slot for
            himself.</strong> He went into the same drawing as everyone he had trained, and the
            lot could have given him any position at all. Here it simply did not.
          </p>
          <p>
            👀 Every course from the ninth verse to the thirty first names a leader, &quot;he, his
            sons, and his brethren,&quot; and counts out exactly twelve men. Twenty four courses of
            twelve each lands precisely on the two hundred eighty eight musicians verse 7 already
            counted, nothing short and nothing extra.
          </p>
          <p>
            ⚠️ The names blend across all three families inside this single numbered list, so
            &quot;the thirteenth to Shubael&quot; does not mean Shubael belonged only to
            Asaph&apos;s household. The twenty four courses mix descendants of Asaph, Heman, and
            Jeduthun together by lot rather than running each family&apos;s eight turns separately
            one after another.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Chronicles 25 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Can playing an instrument actually count as prophesying, or is that just a
            figure of speech?</strong> What the text says: verse 1 states plainly that Asaph,
            Heman, and Jeduthun&apos;s sons &quot;should prophesy with harps, with psalteries, and
            with cymbals,&quot; and verse 3 repeats that Jeduthun himself &quot;prophesied with a
            harp.&quot; How this is read: Scripture elsewhere treats music as a channel for the
            Spirit&apos;s activity, not only a human art. 1 Samuel 10 describes a company of
            prophets coming down from the high place with instruments before them, prophesying as
            they played, and 2 Kings 3 shows Elisha needing a minstrel to play before the
            LORD&apos;s hand comes on him. This chapter is
            not stretching the word loosely. It is using &quot;prophesy&quot; the same way the
            rest of the Old Testament already does for music performed in a worship setting.
          </p>
          <p>
            <strong>Is Heman really the grandson of Samuel the prophet, and does that matter?</strong>{" "}
            What the text says: 1 Chronicles 6:33 and 34 trace Heman&apos;s line back through his
            father Joel to his grandfather Shemuel. How this is read: Shemuel is simply the Hebrew
            spelling behind the English name Samuel, and most readers connect this Joel to the son
            Samuel named as a judge over Beersheba in 1 Samuel 8:2, whose corruption was part of
            why Israel asked for a king. Scripture never spells out the identification in so many
            words, so it rests on matching names and genealogy rather than a direct statement, but
            it is the standard reading. If it is correct, it means a prophetic calling ran through
            a family that had also produced real failure one generation earlier, which fits how
            Scripture usually describes God&apos;s gifts: given to real, flawed households, not
            only to spotless ones.
          </p>
          <p>
            <strong>Why does &quot;the teacher as the scholar&quot; matter enough to state
            directly?</strong> What the text says: verse 8 specifically pairs &quot;the small as
            the great&quot; with &quot;the teacher as the scholar&quot; when describing how the
            lots were cast. How this is read: without that line, a reader might assume the senior,
            proven musicians simply claimed the best positions and the lot only settled disputes
            among the newer men. The verse rules that out directly. A musician&apos;s years of
            experience earned him respect and a teaching role, but it bought him no advantage in
            where the lot placed him.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Chronicles 25
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Chronicles 25:1</h3>
        <VerseQuote
          text="Moreover David and the captains of the host separated to the service of the sons of Asaph, and of Heman, and of Jeduthun, who should prophesy with harps, with psalteries, and with cymbals: and the number of the workmen according to their service was:"
          reference="1 Chronicles 25:1"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Music in the temple is called prophesying here, not simply performance, and it is
          organized by the same royal and military authority that organized everything else in
          David&apos;s kingdom.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Chronicles 25:5</h3>
        <VerseQuote
          text="All these were the sons of Heman the king's seer in the words of God, to lift up the horn. And God gave to Heman fourteen sons and three daughters."
          reference="1 Chronicles 25:5"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A large family is named plainly as a gift from God to a man already holding a prophetic
          office at the royal court, not simply good fortune.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Chronicles 25:7</h3>
        <VerseQuote
          text="So the number of them, with their brethren that were instructed in the songs of the LORD, even all that were cunning, was two hundred fourscore and eight."
          reference="1 Chronicles 25:7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Two hundred eighty eight trained musicians, every one already instructed before ever
          being assigned a turn to serve.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Chronicles 25:8</h3>
        <VerseQuote
          text="And they cast lots, ward against ward, as well the small as the great, the teacher as the scholar."
          reference="1 Chronicles 25:8"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The clearest statement in the chapter that experience bought no advantage in the draw. A
          veteran teacher and his own student stood on equal footing.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Chronicles 25:9</h3>
        <VerseQuote
          text="Now the first lot came forth for Asaph to Joseph: the second to Gedaliah, who with his brethren and sons were twelve:"
          reference="1 Chronicles 25:9"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Asaph&apos;s own son draws the first course, while Asaph&apos;s name only marks the
          family line. The founder claimed nothing for himself by default.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Chronicles 25
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 1 Chronicles 25 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David and his military captains set apart three Levite families, led by Asaph, Heman,
          and Jeduthun, to prophesy through music in the house of the LORD. Their trained
          musicians, two hundred eighty eight men in all, are then organized into twenty four
          courses by casting lots.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Who were Asaph, Heman, and Jeduthun?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          They were the three Levites David had already placed over Israel&apos;s worship music in
          1 Chronicles 16. This chapter organizes their sons and grandsons into a permanent,
          scheduled service for the temple Solomon would build.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          How can playing music be called prophesying?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 1 and 3 both use the word directly. In the Old Testament, prophetic speech and
          music were closely linked, seen again in 1 Samuel 10, where a company of prophets played
          instruments while prophesying, and in 2 Kings 3, where Elisha calls for a minstrel
          before the LORD&apos;s hand comes upon him.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why did Heman have more children than Asaph and Jeduthun combined?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 5 states it directly: God gave Heman fourteen sons and three daughters, named as a
          gift rather than an accident of fortune. Heman is also called &quot;the king&apos;s
          seer,&quot; a prophetic title the chapter ties to the size of his household.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Was Heman really related to the prophet Samuel?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          1 Chronicles 6:33 and 34 trace Heman through his father Joel to his grandfather Shemuel,
          the Hebrew form of Samuel. Most readers identify this Joel with the corrupt judge named in
          1 Samuel 8, which would make Heman the prophet&apos;s own grandson.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          How many musicians did David organize, and how were they grouped?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 7 counts two hundred eighty eight trained musicians. Verses 9 to 31 divide them
          into twenty four courses of twelve men each, the same total the chapter already gave.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does the chapter say the teacher and the scholar cast the same lot?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 8 states it plainly to rule out any assumption that seniority decided the
          schedule. A proven teacher and his own student had an equal chance at any given
          position, the same principle Proverbs 16 states about lots in general.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Did Asaph himself get the first course?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. Verse 9 gives the first lot to Joseph, one of Asaph&apos;s own sons. Asaph&apos;s name
          marks which family the course belonged to, but the drawing itself did not favor the
          founder over anyone he had trained.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Do these musicians connect to the Psalms?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Many Psalm titles carry these same names. Several Psalms are headed &quot;for Asaph,&quot;
          and others are addressed &quot;to Jeduthun,&quot; evidence that the families organized in
          this chapter went on to shape the actual songbook of Israel&apos;s worship.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Chronicles 25 reads like a music roster, and underneath the roster is a claim about what worship actually is.</p>
          <p>
            📌 <strong>Music in the temple was never just atmosphere.</strong> Scripture calls it
            prophesying, a real channel for the words of God, carried by harps and cymbals as much
            as by a prophet&apos;s own mouth.
          </p>
          <p>
            📌 <strong>A prophetic gift can run straight through a family that already failed
            once.</strong> If Heman really was Samuel&apos;s grandson, his own father&apos;s
            corruption in 1 Samuel 8 did not end God&apos;s calling on that bloodline.
          </p>
          <p>
            📌 <strong>Skill still bowed to a method bigger than skill.</strong> Two hundred
            eighty eight trained musicians, including a man titled the king&apos;s own seer, let a
            lot decide their turn rather than their reputation.
          </p>
          <p>
            You probably are not casting lots for a temple choir this week. But you likely know
            the pull to let experience, title, or how long you have done something claim a
            position you have not actually earned fairly.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Name one place where your own experience is asking for a shortcut past a fairer
            process, and let the process run anyway, teacher and scholar alike.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
