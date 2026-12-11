import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-chronicles-6-explained", {
  title: "1 Chronicles 6 Explained: Levi's Priests, Singers, and Cities",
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

export default function OneChroniclesSixExplainedPage() {
  return (
    <BlogPostShell
      slug="1-chronicles-6-explained"
      title={<>📖 1 Chronicles 6 Explained: Levi&apos;s Priests, Singers, and Cities</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>One tribe gets no land of its own in this book. It still gets an entire chapter.</p>
            <p>
              <strong>1 Chronicles 6 explained</strong> is the chapter that finally tells Levi&apos;s
              story. It traces the priests descended from Aaron all the way to the Babylonian exile,
              names the three men David put in charge of music at the tabernacle, and closes by
              listing every single city the Levites were given in place of a tribal territory.
            </p>
            <p>Maybe you have skimmed a chapter like this one and never noticed what was actually buried in it.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does this chapter name the priestly line from Aaron twice?</li>
            <li>❓ Is the Korah named here really the same Korah who rebelled against Moses?</li>
            <li>❓ Why did the Levites get forty eight cities instead of one territory?</li>
            <li>❓ And why does Caleb show up in the middle of a chapter about priests?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>A man swallowed by the ground for rebelling against God turns out to have
              a direct descendant standing before the ark, leading Israel in worship.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: the unbroken priestly line
              from Aaron to the exile, the surprising family behind David&apos;s chief musician, the
              singers themselves, a second and shorter version of the same priestly genealogy, and
              the full list of cities handed to a tribe that never got a map of its own.
            </p>
            <p>A chapter full of names turns out to answer a real question: what do you give a tribe that inherits no ground?</p>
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
            <ArticleLink href="/blog/1-chronicles-5-explained">1 Chronicles 5</ArticleLink> followed
            Reuben, Gad, and half of Manasseh east of the Jordan, through a war they won by trust and
            a captivity they walked into through idolatry.
          </p>
          <p>
            📌 <strong>1 Chronicles 6 turns to the one tribe that never settled anywhere in
            particular.</strong> Levi was never given a territory at all. This chapter explains why,
            and shows exactly what the tribe received instead: a priesthood, a choir, and a scattering
            of cities across every other tribe&apos;s land.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Chronicles 6 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. The Line That Never Breaks, From Aaron to Babylon (verses 1 to 15)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with the three sons every Levite in Israel descended from.</p>
        </div>
        <VerseQuote
          text="The sons of Levi; Gershon, Kohath, and Merari."
          reference="1 Chronicles 6:1"
        />
        <VerseQuote
          text="And the children of Amram; Aaron, and Moses, and Miriam. The sons also of Aaron; Nadab, and Abihu, Eleazar, and Ithamar."
          reference="1 Chronicles 6:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Aaron had four sons, but the priesthood this chapter follows runs through only the
            third, Eleazar. Nadab and Abihu are never mentioned again here, because{" "}
            <ArticleLink href="/blog/leviticus-10-explained">Leviticus 10</ArticleLink> already
            recorded them dying for offering strange fire before the LORD, and{" "}
            Numbers 3 states plainly that
            they died without sons of their own. The line had nowhere else to go.
          </p>
          <p>From there the chapter runs father to son without a single gap, generation after generation.</p>
        </div>
        <VerseQuote
          text="And Ahimaaz begat Azariah, and Azariah begat Johanan, And Johanan begat Azariah, (he it is that executed the priest's office in the temple that Solomon built in Jerusalem:)"
          reference="1 Chronicles 6:9 and 10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Chronicles rarely stops to explain which man in a list actually did anything. Here it
            does, because two different priests in the same family share the same name, and only one
            of them served as high priest the day Solomon&apos;s temple was dedicated. Counting the
            whole stretch from Eleazar to the last name in verse 15, the text names twenty two men in
            an unbroken line, and three of them are called Azariah, two are called Zadok, two are
            called Ahitub, and two are called Amariah. A priestly family kept reusing the same small
            set of names for generation after generation.
          </p>
          <p>The line finally reaches the generation that loses everything.</p>
        </div>
        <VerseQuote
          text="And Jehozadak went into captivity, when the LORD carried away Judah and Jerusalem by the hand of Nebuchadnezzar."
          reference="1 Chronicles 6:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Twenty two generations of priests, named one by one, end in a single plain
            sentence about an empire carrying the last of them away.</strong> Jehozadak is the same
            man Ezra, Haggai, and Zechariah later call Josedech, father of Jeshua the high priest who
            leads the Levites home once the exile ends.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. A Rebel&apos;s Family Tree, and a Son Named the Wrong Thing (verses 16 to 30)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Having finished the priestly line, the chapter starts over with Levi&apos;s three sons again, this time tracing all three instead of only Aaron&apos;s branch.</p>
        </div>
        <VerseQuote
          text="The sons of Kohath; Amminadab his son, Korah his son, Assir his son, Elkanah his son, and Ebiasaph his son, and Assir his son, Tahath his son, Uriel his son, Uzziah his son, and Shaul his son."
          reference="1 Chronicles 6:22 to 24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ This Korah is the same Korah{" "}
            <ArticleLink href="/blog/numbers-16-explained">Numbers 16</ArticleLink> records leading a
            revolt against Moses and Aaron, swallowed alive by the ground along with everyone who
            joined him. What that chapter does not dwell on is that Korah&apos;s own sons survived.{" "}
            <ArticleLink href="/blog/exodus-6-explained">Exodus 6</ArticleLink> already named them,
            Assir, Elkanah, and Abiasaph, the exact three names repeated here. The family line that
            came from open rebellion against God kept going, and this chapter traces it forward
            through more faithful generations than anyone in Korah&apos;s own day could have
            expected.
          </p>
          <p>A separate branch of the same tribe leads somewhere just as surprising, though for a smaller reason.</p>
        </div>
        <VerseQuote
          text="And the sons of Samuel; the firstborn Vashni, and Abiah."
          reference="1 Chronicles 6:28"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀{" "}
            <ArticleLink href="/blog/1-samuel-8-explained">1 Samuel 8</ArticleLink> names
            Samuel&apos;s two sons as Joel the firstborn and Abiah, not Vashni and Abiah. Hebrew
            scholars widely treat this as a copying issue rather than a real third name: the Hebrew
            words behind &quot;Vashni&quot; closely resemble a phrase meaning &quot;and the
            second,&quot; which may have been misread as a proper name at some point in
            transmission. Scripture itself never resolves the difference directly.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. The Men David Set Over the Music, and the Priests&apos; One Job (verses 31 to 49)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With both family lines in place, the chapter explains what one specific generation of them was actually for.</p>
        </div>
        <VerseQuote
          text="And these are they whom David set over the service of song in the house of the LORD, after that the ark had rest."
          reference="1 Chronicles 6:31"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;After that the ark had rest&quot; points to{" "}
            2 Samuel 6, once David
            finally brought the ark into Jerusalem. Three men led this music: Heman from Kohath,
            Asaph from Gershom, and Ethan from Merari, one from each of Levi&apos;s three sons.
          </p>
        </div>
        <VerseQuote
          text="The son of Tahath, the son of Assir, the son of Ebiasaph, the son of Korah, the son of Izhar, the son of Kohath, the son of Levi, the son of Israel."
          reference="1 Chronicles 6:37 and 38"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Trace Heman&apos;s own line back far enough and it runs straight through
            Korah.</strong> The man God judged for defying Moses has a direct descendant standing
            before the ark generations later, leading the whole nation in praise. Judgment on one
            generation did not erase the family&apos;s place among God&apos;s people.
          </p>
          <p>Right alongside the singers, the chapter states plainly what set Aaron&apos;s sons apart from every other Levite.</p>
        </div>
        <VerseQuote
          text="But Aaron and his sons offered upon the altar of the burnt offering, and on the altar of incense, and were appointed for all the work of the place most holy, and to make an atonement for Israel, according to all that Moses the servant of God had commanded."
          reference="1 Chronicles 6:49"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ✅ Every Levite served at the tabernacle in some way. Only Aaron&apos;s own descendants
            could touch the altars and the most holy place. Singing, teaching, and carrying belonged
            to the wider tribe. Atonement belonged to one family inside it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Same Line Told Again, Shorter (verses 50 to 53)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Right after naming Aaron&apos;s unique role, the chapter repeats his family line, but stops far earlier than the first version did.</p>
        </div>
        <VerseQuote
          text="And these are the sons of Aaron; Eleazar his son, Phinehas his son, Abishua his son, Bukki his son, Uzzi his son, Zerahiah his son, Meraioth his son, Amariah his son, Ahitub his son, Zadok his son, Ahimaaz his son."
          reference="1 Chronicles 6:50 to 53"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 This second list names eleven men and ends at Ahimaaz, Zadok&apos;s son from
            David&apos;s own lifetime. The first list in verses four through fifteen kept going
            another eleven names past that point, all the way to the exile. The shorter list reads
            like a record built for one purpose: naming the priest alive when the next section, the
            division of cities, actually happened, not tracking the family any further than it needed
            to.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. A Tribe With No Territory, Given Forty Eight Cities Instead (verses 54 to 81)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes by answering the question it never directly asked: what does a landless tribe actually get?</p>
        </div>
        <VerseQuote
          text="And they gave them Hebron in the land of Judah, and the suburbs thereof round about it. But the fields of the city, and the villages thereof, they gave to Caleb the son of Jephunneh."
          reference="1 Chronicles 6:55 and 56"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Hebron itself went to Aaron&apos;s priests. The farmland and villages around it went
            to{" "}
            <ArticleLink href="/blog/joshua-14-explained">Caleb</ArticleLink>, the same man who had
            personally earned that ground for his faith in the wilderness generations earlier. One
            city, two gifts, each going to the family that had actually earned it.
          </p>
        </div>
        <VerseQuote
          text="And to the sons of Aaron they gave the cities of Judah, namely, Hebron, the city of refuge."
          reference="1 Chronicles 6:57"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Six cities across Israel carried a job no ordinary town had: a person who
            killed someone by accident could run there and be safe until a fair hearing happened.</strong>{" "}
            All six show up inside this chapter&apos;s own lists: Hebron, named outright here as the
            city of refuge, plus Shechem, Golan, Kedesh in Galilee, Bezer, and Ramoth in Gilead,
            scattered through the sections that follow.
          </p>
          <p>Add up every city given across the three Levite families and the total lands exactly where the rest of the Old Testament says it should.</p>
        </div>
        <VerseQuote
          text="Unto the sons of Merari were given by lot, throughout their families, out of the tribe of Reuben, and out of the tribe of Gad, and out of the tribe of Zebulun, twelve cities."
          reference="1 Chronicles 6:63"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Thirteen cities for Aaron&apos;s priests, ten more for the rest of Kohath&apos;s
            family, thirteen for Gershom&apos;s family, and twelve for Merari&apos;s. Add them and
            the total is forty eight, the exact number Joshua 21 already gave for every Levitical
            city in the land. Levi never got one territory. It got forty eight towns scattered inside
            everyone else&apos;s, which meant every tribe in Israel lived within reach of someone who
            could teach them God&apos;s law.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Chronicles 6 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does this chapter give Aaron&apos;s priestly line twice, once long and once
            short?</strong> What the text says: verses four through fifteen trace the line from
            Eleazar to Jehozadak, twenty two names reaching all the way to the Babylonian exile.
            Verses fifty through fifty three trace the same family again but stop at Ahimaaz, eleven
            names earlier. How this is read: the shorter list sits right before the chapter divides
            Levitical cities, and most readers take it as naming only the priest on record at the
            time that division happened, while the longer list was written to carry the family
            forward through the rest of its history.
          </p>
          <p>
            <strong>Is the Korah named in verse 22 really the same Korah who rebelled against
            Moses?</strong> What the text says: verse 22 names Korah as Amminadab&apos;s son and
            Kohath&apos;s descendant, with sons named Assir, Elkanah, and Abiasaph. How this is read:
            Numbers 16 and Numbers 26 record the same Korah leading a rebellion and dying for it,
            while explicitly noting his sons did not die with him. Exodus 6 names those same three
            sons. The genealogy lines up exactly, which is why this is widely read as the same
            family, carried forward by the sons who were spared.
          </p>
          <p>
            <strong>Why does verse 28 call Samuel&apos;s firstborn Vashni when 1 Samuel 8 calls him
            Joel?</strong> What the text says: verse 28 names &quot;the firstborn Vashni, and
            Abiah.&quot; How this is read: the common explanation among Hebrew scholars is that
            &quot;Vashni&quot; began as the phrase &quot;and the second,&quot; describing Abiah as
            the second son, and was later copied as if it were a name in its own right. Scripture
            never states this directly, so it stays the leading explanation rather than a settled
            fact.
          </p>
          <p>
            <strong>Is the Ethan named as a Levite singer in this chapter the same Ethan credited
            with Psalm 89?</strong> What the text says: verse 44 names Ethan as a son of Merari,
            appointed by David alongside Heman and Asaph. How this is read: many readers connect him
            to the title of Psalm 89, &quot;Maschil of Ethan the Ezrahite.&quot; Others point out that
            1 Kings 4:31 separately names an Ethan the Ezrahite among the wise men of Solomon&apos;s
            day, distinct from the Levite musicians. Scripture does not settle which Ethan wrote the
            psalm.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Chronicles 6
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Chronicles 6:15</h3>
        <VerseQuote
          text="And Jehozadak went into captivity, when the LORD carried away Judah and Jerusalem by the hand of Nebuchadnezzar."
          reference="1 Chronicles 6:15"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Twenty two generations of priests end in one plain sentence about an empire carrying the last of them away.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Chronicles 6:31</h3>
        <VerseQuote
          text="And these are they whom David set over the service of song in the house of the LORD, after that the ark had rest."
          reference="1 Chronicles 6:31"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that turns a chapter of names into a choir, naming the moment worship through music formally began.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Chronicles 6:37 and 38</h3>
        <VerseQuote
          text="The son of Tahath, the son of Assir, the son of Ebiasaph, the son of Korah, the son of Izhar, the son of Kohath, the son of Levi, the son of Israel."
          reference="1 Chronicles 6:37 and 38"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          David&apos;s chief musician, standing before the ark, descended directly from the man the earth once swallowed for rebellion.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Chronicles 6:49</h3>
        <VerseQuote
          text="But Aaron and his sons offered upon the altar of the burnt offering, and on the altar of incense, and were appointed for all the work of the place most holy, and to make an atonement for Israel, according to all that Moses the servant of God had commanded."
          reference="1 Chronicles 6:49"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The one verse that separates every ordinary Levite from Aaron&apos;s own family: atonement belonged to one household inside the tribe.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Chronicles 6:57</h3>
        <VerseQuote
          text="And to the sons of Aaron they gave the cities of Judah, namely, Hebron, the city of refuge."
          reference="1 Chronicles 6:57"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The one city in this chapter the text itself names as a city of refuge, a safe place built into the very towns the priests called home.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Chronicles 6
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 1 Chronicles 6 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It traces Levi&apos;s tribe in three parts: the unbroken line of high priests from Aaron to
          the Babylonian exile, the three men David appointed to lead music at the tabernacle, and
          the forty eight cities the Levites received across Israel instead of one tribal territory.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does Aaron&apos;s priestly line skip his first two sons?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 3 names all four of Aaron&apos;s sons, Nadab, Abihu, Eleazar, and Ithamar, but the
          genealogy that follows runs only through Eleazar. Leviticus 10 records Nadab and Abihu
          dying for offering unauthorized fire before the LORD, and Numbers 3 confirms they left no
          sons behind.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Is the Korah in this chapter the same Korah who rebelled against Moses?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes, almost certainly. Verse 22 names him as Kohath&apos;s descendant with sons Assir,
          Elkanah, and Abiasaph, the exact family Exodus 6 names for the Korah who led the rebellion
          in Numbers 16. Numbers 26 specifically notes that Korah&apos;s sons survived his judgment.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does Samuel&apos;s son get called Vashni here instead of Joel?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          1 Samuel 8:2 names Samuel&apos;s firstborn Joel. The common explanation for the different
          name in verse 28 is a copying issue in the Hebrew text, where a phrase meaning &quot;and
          the second&quot; may have been mistaken for a name. Scripture does not explain the
          difference directly.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why didn&apos;t the tribe of Levi get its own territory?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Levi&apos;s calling was service at the tabernacle and temple, not farming a tribal
          allotment. Instead of one territory, the tribe received forty eight cities scattered
          through every other tribe&apos;s land, which this chapter lists city by city in verses 54
          through 81.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What was a city of refuge, and which ones appear in this chapter?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          A city of refuge was a Levitical city where someone who killed another person by accident
          could flee for protection until a fair hearing took place. All six, Hebron, Shechem, Golan,
          Kedesh in Galilee, Bezer, and Ramoth in Gilead, appear inside this chapter&apos;s lists of
          Levitical cities.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does Caleb show up in a chapter about the Levites?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 56 explains it directly. Hebron itself went to Aaron&apos;s priests, but the farmland
          and villages surrounding the city went to Caleb, who had already been personally promised
          that ground years earlier for his faith as one of the twelve spies.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Who were Heman, Asaph, and Ethan?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 31 through 48 name them as the three Levites David put in charge of music once the
          ark reached Jerusalem, one from each of Levi&apos;s sons: Heman from Kohath, Asaph from
          Gershom, and Ethan from Merari.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Is the Ethan in this chapter the one credited with Psalm 89?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Many readers think so, connecting him to the title &quot;Maschil of Ethan the
          Ezrahite.&quot; Others note that 1 Kings 4:31 names a separate Ethan the Ezrahite among
          Solomon&apos;s wise men. Scripture never directly identifies which Ethan the psalm belongs
          to.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does the chapter name the priestly genealogy a second time in verses 50 to 53?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The second list is shorter, stopping at Ahimaaz instead of continuing to the exile like the
          first one. It sits right before the city divisions, so it most likely names the priest in
          office at that specific moment rather than retelling the whole family history again.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Chronicles 6 reads like a registry. Underneath the names, it is making a real argument about what God does with a family over time.</p>
          <p>
            📌 <strong>Rebellion against God does not automatically end a family&apos;s story.</strong>{" "}
            Korah defied Moses and died for it. Generations later, his own descendant stood before
            the ark leading Israel in song.
          </p>
          <p>
            📌 <strong>Faithfulness in one generation can outlast the ground itself.</strong> Caleb
            trusted God in the wilderness, and his family still held the fields of Hebron
            generations after the conquest that earned it.
          </p>
          <p>
            📌 <strong>Having no inheritance of your own is not the same as being left with
            nothing.</strong> Levi received no territory, and still received forty eight cities, a
            priesthood, and a choir that led the nation&apos;s worship for centuries.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Read verse 37 and 38 again, and ask what it would mean for your own family if God were
            still writing its story generations past your worst decision.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
