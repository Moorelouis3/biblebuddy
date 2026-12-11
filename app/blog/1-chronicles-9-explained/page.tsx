import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-chronicles-9-explained", {
  title: "1 Chronicles 9 Explained: The First Exiles Who Came Home",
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

export default function OneChroniclesNineExplainedPage() {
  return (
    <BlogPostShell
      slug="1-chronicles-9-explained"
      title={<>📖 1 Chronicles 9 Explained: The First Exiles Who Came Home</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Nine chapters of ancestors finally turn into people living somewhere real.</p>
            <p>
              <strong>1 Chronicles 9 explained</strong> is the chapter that closes out the long
              genealogy section of this book, and it does something none of the eight chapters
              before it did. It stops counting who came from whom and starts counting who actually
              came home. Priests. Levites. Gatekeepers. Singers. A family of temple servants almost
              nobody outside this list has ever heard named.
            </p>
            <p>
              And right at the end, with no warning, the chapter walks back to Gibeon and gives you
              Saul&apos;s family tree again, in language almost identical to what you already read
              one chapter ago.
            </p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does a genealogy chapter open by naming Babylon and sin?</li>
            <li>❓ What is a Nethinim, and why is one named beside priests and Levites?</li>
            <li>❓ Why does Saul&apos;s genealogy show up again, almost word for word?</li>
            <li>❓ And why does this chapter sit right before Saul dies on a mountain?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>1 Chronicles 9 is the hinge of the whole book.</strong> Nine chapters of
              ancestry finally land on the families who rebuilt Jerusalem after exile, and the last
              names on the page belong to the king this book is about to watch die.
            </p>
            <p>
              This walkthrough goes through the chapter in order: why the list opens with exile,
              the families who resettled Jerusalem, the priests and Levites who kept the temple
              running, the gatekeepers descended from a man the ground once swallowed, and the
              return trip to Gibeon that sets up the next chapter.
            </p>
            <p>A list of returning families turns out to be exactly the bridge this book needed.</p>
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
            <ArticleLink href="/blog/1-chronicles-8-explained">1 Chronicles 8</ArticleLink> finished
            Benjamin&apos;s genealogy by walking forward from Benjamin&apos;s own sons all the way
            to Saul, Jonathan, and five more generations past the point the crown left their family
            for good.
          </p>
          <p>
            📌 <strong>Chapters 1 through 9 are one continuous unit.</strong> They trace Israel from
            Adam through every tribe, give Levi a chapter of its own, and cover Benjamin twice. This
            chapter is where that unit ends. After nine chapters of names, 1 Chronicles 9 is the
            last stop before this book starts telling a story again.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Chronicles 9 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Everyone Counted, and Why the List Opens With Exile (verses 1 and 2)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens by naming the reason nine chapters of genealogy exist at all.</p>
        </div>
        <VerseQuote
          text="So all Israel were reckoned by genealogies; and, behold, they were written in the book of the kings of Israel and Judah, who were carried away to Babylon for their transgression."
          reference="1 Chronicles 9:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ One sentence carries a lot. Israel kept genealogies. Those genealogies were written
            into official royal records. And the nation that kept them still ended up carried off to{" "}
            <ArticleLink href="/blog/2-kings-25-explained">Babylon</ArticleLink>, for its own sin,
            not bad luck. Every name in the eight chapters before this one gets its reason stated
            plainly right here.
          </p>
        </div>
        <VerseQuote
          text="Now the first inhabitants that dwelt in their possessions in their cities were, the Israelites, the priests, Levites, and the Nethinims."
          reference="1 Chronicles 9:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;First inhabitants&quot; means the first wave to return and resettle, not the
            people who lived there before exile. Four groups come home: ordinary Israelites,
            priests, Levites, and a fourth name most readers have never heard before, the Nethinims.
            The rest of this chapter is simply this one verse worked out, name by name.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The Families Who Resettled Jerusalem (verses 3 to 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Three tribes get named first, and one pair of them has no business being there.</p>
        </div>
        <VerseQuote
          text="And in Jerusalem dwelt of the children of Judah, and of the children of Benjamin, and of the children of Ephraim, and Manasseh;"
          reference="1 Chronicles 9:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Judah and Benjamin belong in Jerusalem. It was their capital. Ephraim and Manasseh do
            not. Those were northern tribes, carried off by Assyria more than a century before
            Judah ever fell to Babylon, the exile{" "}
            <ArticleLink href="/blog/1-chronicles-5-explained">
              1 Chronicles 5
            </ArticleLink>{" "}
            already told you about for Reuben, Gad, and half of Manasseh. Their presence here means
            some northern families had already drifted south and rejoined Judah long before
            Jerusalem itself ever emptied out.
          </p>
        </div>
        <VerseQuote
          text="And their brethren, according to their generations, nine hundred and fifty and six. All these men were chief of the fathers in the house of their fathers."
          reference="1 Chronicles 9:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>956 heads of households resettled Jerusalem from these three tribes alone,
            before the chapter even reaches the priests.</strong> That is not a handful of families
            squatting in a ruin. That is the beginning of a real city again.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. The Priests Who Came Back to Serve (verses 10 to 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The priestly family gets named next, and its line is one you have already met.</p>
        </div>
        <VerseQuote
          text="And Azariah the son of Hilkiah, the son of Meshullam, the son of Zadok, the son of Meraioth, the son of Ahitub, the ruler of the house of God;"
          reference="1 Chronicles 9:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <ArticleLink href="/blog/1-chronicles-6-explained">1 Chronicles 6</ArticleLink> already
            carried this exact stretch of names, Ahitub to Zadok to Meraioth to Hilkiah, all the way
            down to the exile. This verse is the same family, still serving, now counted among the
            first to come home.
          </p>
        </div>
        <VerseQuote
          text="And their brethren, heads of the house of their fathers, a thousand and seven hundred and threescore; very able men for the work of the service of the house of God."
          reference="1 Chronicles 9:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 1,760 priests returned ready to serve, nearly double the number of lay family heads
            named just a few verses earlier. Whatever exile cost Israel, it did not cost the
            priesthood its numbers.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Levites and the Singers Who Served Day and Night (verses 14 to 16, 33 and 34)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The Levite families come next, named by smaller branches than the priests, and the
            chapter saves its description of the singers for far later, almost as an afterthought.
          </p>
        </div>
        <VerseQuote
          text="And Obadiah the son of Shemaiah, the son of Galal, the son of Jeduthun, and Berechiah the son of Asa, the son of Elkanah, that dwelt in the villages of the Netophathites."
          reference="1 Chronicles 9:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Jeduthun was one of David&apos;s three chief musicians, so even this quiet family
            record carries a thread back to Israel&apos;s worship leaders. Most of this branch did
            not live in Jerusalem at all. They settled in villages nearby and still counted as part
            of the return.
          </p>
          <p>Thirty verses later, the chapter finally circles back to describe what the singers actually did.</p>
        </div>
        <VerseQuote
          text="And these are the singers, chief of the fathers of the Levites, who remaining in the chambers were free: for they were employed in that work day and night."
          reference="1 Chronicles 9:33"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;Remaining in the chambers were free&quot; means they were released from every
            other Levite duty specifically so they could focus on music alone. Day and night is not
            poetry here. Temple worship ran continuously, and someone had to be ready to sing at
            any hour it was needed.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Gatekeepers Descended From Korah (verses 17 to 27)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The porters, Israel&apos;s gatekeepers, get the longest single description in the
            chapter, and their family tree includes a name that should stop you.
          </p>
        </div>
        <VerseQuote
          text="And Shallum the son of Kore, the son of Ebiasaph, the son of Korah, and his brethren, of the house of his father, the Korahites, were over the work of the service, keepers of the gates of the tabernacle: and their fathers, being over the host of the LORD, were keepers of the entry."
          reference="1 Chronicles 9:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ This is the same <ArticleLink href="/blog/numbers-16-explained">Korah the ground
            swallowed alive</ArticleLink> for leading a rebellion against Moses and Aaron, a
            different branch of his family than the musician Heman from{" "}
            <ArticleLink href="/blog/1-chronicles-6-explained">1 Chronicles 6</ArticleLink>. This
            one does not sing. It guards. Shallum and his brothers are &quot;keepers of the
            entry,&quot; responsible for who comes in and out of the tabernacle grounds.
          </p>
        </div>
        <VerseQuote
          text="And Phinehas the son of Eleazar was the ruler over them in time past, and the LORD was with him."
          reference="1 Chronicles 9:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Phinehas, Aaron&apos;s grandson, is the same man who once stopped a plague with his
            own zeal against open idolatry. &quot;In time past&quot; draws a line from that much
            older leader straight to the men now serving at these gates.
          </p>
        </div>
        <VerseQuote
          text="All these which were chosen to be porters in the gates were two hundred and twelve. These were reckoned by their genealogy in their villages, whom David and Samuel the seer did ordain in their set office."
          reference="1 Chronicles 9:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>212 gatekeepers, personally set in place by David and Samuel.</strong> Samuel
            died decades before this temple was ever built, so naming both men together means the
            office itself, not just the building, traces back to Samuel&apos;s generation. Verse 24
            adds that they stood watch in four directions, east, west, north, and south. Nothing was
            left unguarded.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Guarding the Oil, the Shewbread, and the Sacred Vessels (verses 28 to 32)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Beyond the gates, specific men got specific jobs, down to details most readers would never think to ask about.</p>
        </div>
        <VerseQuote
          text="Some of them also were appointed to oversee the vessels, and all the instruments of the sanctuary, and the fine flour, and the wine, and the oil, and the frankincense, and the spices."
          reference="1 Chronicles 9:29"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Someone had to be accountable for the oil that fueled the lamps, the wine and flour
            used in the offerings, and the incense burned before the LORD. None of this ran on good
            intentions. Named men carried a real inventory.
          </p>
        </div>
        <VerseQuote
          text="And other of their brethren, of the sons of the Kohathites, were over the shewbread, to prepare it every sabbath."
          reference="1 Chronicles 9:32"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Shewbread had to be replaced fresh every single Sabbath, without exception. One
            missed week was never an option. This verse names the exact family responsible for
            making sure it never happened.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. Back to Gibeon, One Chapter Before Saul Dies (verses 35 to 44)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Without a word of transition, the chapter leaves the returning exiles behind and walks
            back centuries, to the family that gave Israel its first king.
          </p>
        </div>
        <VerseQuote
          text="And in Gibeon dwelt the father of Gibeon, Jehiel, whose wife's name was Maachah,"
          reference="1 Chronicles 9:35"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <ArticleLink href="/blog/1-chronicles-8-explained">1 Chronicles 8</ArticleLink> told
            you about this same father of Gibeon and never named him. This chapter finally does:
            Jehiel. The same family record works a little differently the second time through.
          </p>
        </div>
        <VerseQuote
          text="And Ner begat Kish; and Kish begat Saul; and Saul begat Jonathan, and Malchishua, and Abinadab, and Eshbaal."
          reference="1 Chronicles 9:39"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This is almost the exact sentence chapter 8 already gave you, naming
            Saul&apos;s four sons.</strong> Chronicles is not repeating itself by accident here. The
            differences worth noticing sit at the edges of the list, not the center, and the next
            section digs into why they are there at all.
          </p>
        </div>
        <VerseQuote
          text="And Azel had six sons, whose names are these, Azrikam, Bocheru, and Ishmael, and Sheariah, and Obadiah, and Hanan: these were the sons of Azel."
          reference="1 Chronicles 9:44"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This is the final verse of nine straight chapters of genealogy.</strong> The
            same family closed out chapter 8 too. Chronicles ends its entire ancestry section on the
            same note twice in a row: Saul&apos;s family kept producing sons long after his crown was
            gone. Then, with no transition at all,{" "}
            <ArticleLink href="/blog/1-samuel-31-explained">
              Saul and his sons die on Mount Gilboa
            </ArticleLink>{" "}
            in the very next chapter.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Chronicles 9 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does this chapter repeat Saul&apos;s genealogy almost word for word from
            chapter 8?</strong> What the text says: verses 35 to 44 trace the same family as
            chapter 8:29 to 38, from the father of Gibeon through Saul to Azel&apos;s six sons, with
            small differences. This chapter names the father of Gibeon as Jehiel, adds Ner and
            Mikloth to his sons, and writes Jarah and Rephaiah where chapter 8 has Jehoadah and
            Rapha. How this is read: the widely held view is that Chronicles drew its genealogies
            from more than one source record and preserved both rather than merging them into a
            single harmonized list, the same reason Benjamin already received three different son
            lists across Genesis and this book. Placed here, right before chapter 10 narrates
            Saul&apos;s death, the repeat also works as a reintroduction, naming exactly who Saul
            was by family in the last sentence before Chronicles watches him die.
          </p>
          <p>
            <strong>What are the Nethinims, and why does this list name them alongside priests
            and Levites?</strong> What the text says: verse 2 names four groups among the first to
            return, Israelites, priests, Levites, and Nethinims. How this is read: &quot;Nethinims&quot;
            means &quot;given ones,&quot; temple servants whose role traces back to{" "}
            <ArticleLink href="/blog/joshua-9-explained">the Gibeonites given to Israel</ArticleLink>{" "}
            for service at the sanctuary generations earlier, later organized under David and
            Solomon into a settled order. They were not priests or Levites by birth, yet this
            census counts them among the people whose return mattered enough to record.
          </p>
          <p>
            <strong>Why does a genealogy chapter open by naming Babylon and sin?</strong> What the
            text says: verse 1 states that Israel&apos;s genealogies were written into the book of
            the kings of Israel and Judah, &quot;who were carried away to Babylon for their
            transgression.&quot; How this is read: exiles rebuilding Jerusalem needed proof of
            ancestry to reclaim land, priestly duty, and a place in the community, and verse 1
            states plainly why that proof was ever needed in the first place. Their ancestors sinned
            and lost everything. Genealogy became part of how it got rebuilt.
          </p>
          <p>
            <strong>Is Meshullam in verse 11 the same person as Shallum in chapter 6&apos;s
            priestly line?</strong> What the text says: verse 11 names Azariah&apos;s ancestry as
            Hilkiah, Meshullam, Zadok, Meraioth, and Ahitub. 1 Chronicles 6:12 and 13 names the same
            stretch of the line as Ahitub, Zadok, Shallum, and Hilkiah, running the opposite
            direction. How this is read: Meshullam and Shallum share the same root and are widely
            read as two forms of the same name, so the two records most likely describe one
            unbroken family line, simply told from opposite ends.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Chronicles 9
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Chronicles 9:1</h3>
        <VerseQuote
          text="So all Israel were reckoned by genealogies; and, behold, they were written in the book of the kings of Israel and Judah, who were carried away to Babylon for their transgression."
          reference="1 Chronicles 9:1"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that explains every chapter before it. Nine chapters of names exist because a
          nation that kept careful records still lost everything to its own sin, and had to be
          rebuilt from those same records.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Chronicles 9:2</h3>
        <VerseQuote
          text="Now the first inhabitants that dwelt in their possessions in their cities were, the Israelites, the priests, Levites, and the Nethinims."
          reference="1 Chronicles 9:2"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Four groups, named in one breath, map out the rest of the chapter before it even starts.
          Even the group almost nobody remembers gets counted among the first to come home.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Chronicles 9:22</h3>
        <VerseQuote
          text="All these which were chosen to be porters in the gates were two hundred and twelve. These were reckoned by their genealogy in their villages, whom David and Samuel the seer did ordain in their set office."
          reference="1 Chronicles 9:22"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Two leaders a full generation apart are both credited with setting this office in place,
          a reminder that guarding the gates of God&apos;s house was never a last minute
          assignment.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Chronicles 9:33</h3>
        <VerseQuote
          text="And these are the singers, chief of the fathers of the Levites, who remaining in the chambers were free: for they were employed in that work day and night."
          reference="1 Chronicles 9:33"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Worship at the temple never actually stopped. Someone was released from every other duty
          for the sole purpose of being ready to sing whenever it was needed, day or night.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Chronicles 9:39</h3>
        <VerseQuote
          text="And Ner begat Kish; and Kish begat Saul; and Saul begat Jonathan, and Malchishua, and Abinadab, and Eshbaal."
          reference="1 Chronicles 9:39"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The last king&apos;s name, set down one more time, right before the chapter that narrates
          his death. Chronicles makes sure you know exactly who Saul was before it shows you how he
          fell.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Chronicles 9
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 1 Chronicles 9 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is a census of the first families to return to Jerusalem after the Babylonian exile,
          covering ordinary Israelites, priests, Levites, singers, gatekeepers, and temple
          servants, before closing with a second copy of Saul&apos;s family tree.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does 1 Chronicles 9 repeat Saul&apos;s genealogy from chapter 8?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Chronicles likely drew on more than one family record and kept both rather than merging
          them, and placing it here reintroduces Saul&apos;s family right before the next chapter
          narrates his death at Gilboa.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What are the Nethinims in the Bible?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Nethinims, meaning &quot;given ones,&quot; were temple servants connected to the
          Gibeonites given to Israel for sanctuary service in Joshua&apos;s day, later organized
          into a settled role under David and Solomon.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Who were the gatekeepers in 1 Chronicles 9?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          212 Levites, descended from Korah through Shallum, stationed at the four sides of the
          tabernacle grounds to control who came in and out, an office verse 22 traces back to
          David and Samuel.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does 1 Chronicles 9 start by mentioning Babylon?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 1 states that Israel&apos;s genealogies were written down and that the nation was
          later carried into exile for its own sin, giving the reason the whole genealogy project,
          chapters 1 through 9, existed in the first place.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          How many people are counted in 1 Chronicles 9?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The chapter gives exact numbers for three groups: 956 heads of households from Judah,
          Benjamin, and Ephraim, 1,760 able priests, and 212 gatekeepers, before moving into
          unnumbered family lists.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Was Shallum the gatekeeper related to Korah?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. Verse 19 names Shallum as the son of Kore, the son of Ebiasaph, the son of Korah,
          the same man swallowed by the ground in Numbers 16 for rebelling against Moses.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does 1 Chronicles 9 come right before Saul&apos;s death in chapter 10?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          This chapter closes nine straight chapters of genealogy, and ending it on Saul&apos;s
          family gives readers a clear reminder of who he was immediately before Chronicles turns
          to narrate his final battle.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Chronicles 9 looks like the end of a long list. It is really a hinge.</p>
          <p>
            📌 <strong>Genealogy existed to rebuild what exile had taken away.</strong> Verse 1 says
            it outright: the records were kept because the nation sinned, lost its land, and needed
            a way back to who it actually was.
          </p>
          <p>
            📌 <strong>Sacred work is made of unglamorous, specific jobs.</strong> Someone tracked
            the oil. Someone replaced the shewbread every Sabbath without fail. Someone stood at a
            gate in each direction. None of that ran on good intentions alone.
          </p>
          <p>
            You live in whatever rebuilding you are doing right now, after whatever your own
            Babylon has cost you. The names in this chapter did not wait for everything to feel
            restored before they got back to work.
          </p>
          <p>So here is your one next step.</p>
          <p>Read verses 1 and 33 together, and notice the distance between them: a nation carried off for its sin, and a handful of its people, generations later, free to do nothing but sing.</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
