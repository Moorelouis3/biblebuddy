import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("nehemiah-11-explained", {
  title: "Nehemiah 11 Explained: Who Agreed to Live in the Empty City",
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

export default function NehemiahElevenExplainedPage() {
  return (
    <BlogPostShell
      slug="nehemiah-11-explained"
      title={<>📖 Nehemiah 11 Explained: Who Agreed to Live in the Empty City</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A finished wall does not fill a city. People do.</p>
            <p>
              <strong>Nehemiah 11 explained</strong> is the chapter where Jerusalem stops being a
              rebuilt perimeter with almost nobody living inside it. The wall had gone up weeks
              earlier. The covenant had just been signed. But the capital city itself was still
              mostly empty, and somebody had to actually move there.
            </p>
            <p>Maybe you have finished a project and only then realized the hardest part was getting people to actually show up and use it.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why did Jerusalem need a lottery just to get residents?</li>
            <li>❓ Who actually agreed to move into the holy city, and who stayed home?</li>
            <li>❓ Why does the chapter spend so many verses on towns most readers have never heard of?</li>
            <li>❓ And why does any of this matter today?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Nehemiah 11 solves a problem the book raised chapters earlier: a capital
              city with walls but no people inside them.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the lottery that filled
              Jerusalem, the leaders and priests who lived there, the Levites and singers who kept
              the temple running, and the towns across Judah and Benjamin where everyone else
              stayed.
            </p>
            <p>Read it slowly. A nation rebuilding itself had to decide not just what to believe, but where to actually live.</p>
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
            <ArticleLink href="/blog/nehemiah-10-explained">Nehemiah 10</ArticleLink> ended with
            eighty four leaders sealing a covenant and the whole community swearing an oath to
            keep it. That solved Jerusalem&apos;s spiritual problem. It did nothing for a much
            older, more physical one.
          </p>
          <p>
            Back in <ArticleLink href="/blog/nehemiah-7-explained">Nehemiah 7</ArticleLink>,
            right after the wall itself was finished, Nehemiah had noticed something the
            building project could not fix on its own.
          </p>
        </div>
        <VerseQuote
          text="Now the city was large and great: but the people were few therein, and the houses were not builded."
          reference="Nehemiah 7:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>A wall protects whoever is inside it. It does not put anyone inside it.</strong>{" "}
            Nehemiah 7 answered a different question first, who had even returned from exile at
            all, by reading out an old register of names. Nehemiah 11 answers the question that
            register could not: who was actually going to live inside the capital itself, years
            later, now that it had walls worth living behind.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Nehemiah 11 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. One in Ten, Chosen by Lot (verses 1 and 2)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens by naming who already lived in Jerusalem, and how everyone else got there.</p>
        </div>
        <VerseQuote
          text="And the rulers of the people dwelt at Jerusalem: the rest of the people also cast lots, to bring one of ten to dwell in Jerusalem the holy city, and nine parts to dwell in other cities."
          reference="Nehemiah 11:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>The rulers lived in Jerusalem already, by position. Everyone else got there
            by a one in ten lottery.</strong> Nine households stayed in the towns of Judah for
            every one household sent into the city. That ratio was not an accident. Jerusalem had
            political and religious weight, but the farmland, the family land, the actual
            livelihood of most families, sat out in the countryside.
          </p>
          <p>Verse 2 adds a detail that explains why a lottery was needed at all.</p>
        </div>
        <VerseQuote
          text="And the people blessed all the men, that willingly offered themselves to dwell at Jerusalem."
          reference="Nehemiah 11:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>You do not bless someone for doing the easy, obvious thing.</strong> The
            people singled out and praised the ones who volunteered, which only makes sense if
            most people would not have chosen Jerusalem on their own. Moving meant leaving land
            your family already held and rebuilding a life inside a city still short on houses.
            A lottery was the fair way to force a decision nobody was rushing to make alone.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The Leaders of Judah and Benjamin Who Lived in Jerusalem (verses 3 to 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The list proper begins by drawing a line between two kinds of residence.</p>
        </div>
        <VerseQuote
          text="Now these are the chief of the province that dwelt in Jerusalem: but in the cities of Judah dwelt every one in his possession in their cities, to wit, Israel, the priests, and the Levites, and the Nethinims, and the children of Solomon's servants."
          reference="Nehemiah 11:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>&quot;His possession&quot; is the key phrase.</strong> Out in the towns,
            families lived on land they actually owned, inherited going back generations. In
            Jerusalem itself, almost nobody held land that way. Living there meant living on the
            city&apos;s terms, not your own family plot.
          </p>
          <p>
            Two genealogies follow, one for a family of Judah descended through Perez, one for
            Benjamin.
          </p>
        </div>
        <VerseQuote
          text="All the sons of Perez that dwelt at Jerusalem were four hundred threescore and eight valiant men."
          reference="Nehemiah 11:6"
        />
        <VerseQuote
          text="And after him Gabbai, Sallai, nine hundred twenty and eight."
          reference="Nehemiah 11:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Four hundred sixty eight men from one branch of Judah. Nine hundred
            twenty eight from Benjamin.</strong> These are not tiny numbers for a city that had
            been nearly empty. The lottery, whatever else it cost people, actually worked. Verse 9
            closes the section by naming the two men running daily life in the city: Joel as
            overseer, and Judah the son of Senuah as &quot;second over the city,&quot; a deputy
            under him.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. The Priests, the Levites, and the Singers Who Kept the Temple Running (verses 10 to 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>From the two tribes, the list moves to the people whose whole job was temple service.</p>
        </div>
        <VerseQuote
          text="And their brethren that did the work of the house were eight hundred twenty and two: and Adaiah the son of Jeroham, the son of Pelaliah, the son of Amzi, the son of Zechariah, the son of Pashur, the son of Malchiah,"
          reference="Nehemiah 11:12"
        />
        <VerseQuote
          text="All the Levites in the holy city were two hundred fourscore and four."
          reference="Nehemiah 11:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Eight hundred twenty two priests doing the work of the house, plus two
            hundred forty two more chief fathers, plus a hundred twenty eight mighty men of valour
            under them, then two hundred eighty four Levites on top of that.</strong> The temple in
            Jerusalem was not a small operation run by a handful of men. It needed a standing
            workforce, and this chapter is the record of who actually showed up to staff it.
          </p>
          <p>
            Verse 17 names Mattaniah as &quot;the principal to begin the thanksgiving in
            prayer,&quot; the man who led off worship, with Bakbukiah as his second. Verse 19 adds
            the gatekeepers.
          </p>
        </div>
        <VerseQuote
          text="Moreover the porters, Akkub, Talmon, and their brethren that kept the gates, were an hundred seventy and two."
          reference="Nehemiah 11:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Porters were not a minor role. Someone had to physically control who entered the
            temple courts, at exactly the kind of sensitive building that attracted both honest
            worshippers and people with no business being there.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Nethinims, the King&apos;s Liaison, and the Rest of Israel (verses 20 to 24)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter pauses to account for everyone the main lists have not yet covered.</p>
        </div>
        <VerseQuote
          text="And the residue of Israel, of the priests, and the Levites, were in all the cities of Judah, every one in his inheritance."
          reference="Nehemiah 11:20"
        />
        <VerseQuote
          text="But the Nethinims dwelt in Ophel: and Ziha and Gispa were over the Nethinims."
          reference="Nehemiah 11:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Ophel was a ridge just south of the temple, and the Nethinims lived right
            on it.</strong> Nethinims were temple servants, descendants of people assigned to help
            the Levites with the physical labor of temple worship. Keeping them housed that close
            to the temple was practical, not incidental.
          </p>
          <p>
            Verse 23 adds a detail easy to miss: the Persian king himself had ordered steady pay
            for the temple singers.
          </p>
        </div>
        <VerseQuote
          text="For it was the king's commandment concerning them, that a certain portion should be for the singers, due for every day."
          reference="Nehemiah 11:23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>A foreign king was still funding daily worship in a God he did not
            personally serve.</strong> Verse 24 goes further, naming Pethahiah as the man who sat
            &quot;at the king&apos;s hand in all matters concerning the people,&quot; the official
            channel between Jerusalem and the Persian court. Decades after the exile ended, the
            empire that once carried Israel away was still the hand feeding the temple it had
            burned down generations earlier.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Towns of Judah, From Kirjatharba to Beersheba (verses 25 to 30)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            With Jerusalem accounted for, the chapter turns to the nine tenths who stayed home,
            starting with Judah.
          </p>
        </div>
        <VerseQuote
          text="And for the villages, with their fields, some of the children of Judah dwelt at Kirjatharba, and in the villages thereof, and at Dibon, and in the villages thereof, and at Jekabzeel, and in the villages thereof,"
          reference="Nehemiah 11:25"
        />
        <VerseQuote
          text="Zanoah, Adullam, and in their villages, at Lachish, and the fields thereof, at Azekah, and in the villages thereof. And they dwelt from Beersheba unto the valley of Hinnom."
          reference="Nehemiah 11:30"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>&quot;From Beersheba unto the valley of Hinnom&quot; draws a line from the
            far south of Judah almost to Jerusalem&apos;s own back door.</strong> Kirjatharba is
            the older name for Hebron. Lachish was once one of the most heavily fortified cities
            in the whole kingdom before Babylon leveled it. These were not new settlements. Judah
            was resettling land its own people had held for centuries, inside the{" "}
            <ArticleLink href="/blog/joshua-15-explained">
              same tribal territory Joshua assigned Judah
            </ArticleLink>{" "}
            generations before any of this.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The Towns of Benjamin, From Geba to the Valley of Craftsmen (verses 31 to 36)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes with Benjamin&apos;s share of the resettlement, just north of Jerusalem.</p>
        </div>
        <VerseQuote
          text="The children also of Benjamin from Geba dwelt at Michmash, and Aija, and Bethel, and in their villages,"
          reference="Nehemiah 11:31"
        />
        <VerseQuote
          text="And of the Levites were divisions in Judah, and in Benjamin."
          reference="Nehemiah 11:36"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Michmash and Bethel were not blank names on a map.</strong> Michmash is
            where the Philistines camped before Jonathan&apos;s small raid turned a whole battle,
            in <ArticleLink href="/blog/1-samuel-14-explained">1 Samuel 14</ArticleLink>. Bethel is
            where Jacob built an altar and renamed the place &quot;house of God&quot; centuries
            before any of this. Benjamin was not moving into empty ground either. It was moving
            back into its{" "}
            <ArticleLink href="/blog/joshua-18-explained">
              own old tribal allotment from Joshua 18
            </ArticleLink>
            , land soaked in stories most of these families had grown up hearing.
          </p>
          <p>
            The final verse is a single line, easy to read past, but it is the sentence that ties
            the whole chapter together: the Levites were not clustered only in Jerusalem. They
            were spread through both tribes, in Judah and in Benjamin, so that ordinary towns far
            from the temple still had someone trained to teach the law close by.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions Nehemiah 11 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why did Jerusalem need a lottery to get residents at all?</strong> What the
            text says: the rulers already lived there, and everyone else was chosen by casting
            lots, one household in ten, while verse 2 specifically blesses the few who volunteered.
            How this is read: most families had already rebuilt their lives on inherited land out
            in Judah&apos;s towns. Moving into a city still short on finished houses, with no
            farmland attached, was a real cost, not a privilege everyone was competing for. The
            lottery spread that cost fairly instead of leaving the capital to fill itself slowly,
            or not at all.
          </p>
          <p>
            <strong>Does this list repeat the one already given in Nehemiah 7?</strong> What the
            text says: Nehemiah 7 reads out an old register of everyone who had returned from exile
            decades earlier under Zerubbabel. Nehemiah 11 lists who actually lived in Jerusalem and
            the towns of Judah at the time of this chapter, years later. How this is read: these
            are two different questions, not one list twice. Nehemiah 7 asks who came back at all.
            Nehemiah 11 asks where everyone ended up living after they did.
          </p>
          <p>
            <strong>Why does a near identical list of Jerusalem&apos;s residents also appear in{" "}
            <ArticleLink href="/blog/1-chronicles-9-explained">1 Chronicles 9</ArticleLink>
            ?</strong> What the text says: both chapters name many of the same families living in
            Jerusalem after the return from exile, with some differences in names and order.
            How this is read: scholars are genuinely divided here. Some read the two lists as the
            same underlying record, copied and lightly adapted by different writers for different
            purposes. Others see them as separate snapshots taken at different points after the
            return. Either way, both chapters agree on the basic picture, that a specific, countable
            group of families made Jerusalem home again, not an anonymous crowd.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From Nehemiah 11
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Nehemiah 11:1</h3>
        <VerseQuote
          text="And the rulers of the people dwelt at Jerusalem: the rest of the people also cast lots, to bring one of ten to dwell in Jerusalem the holy city, and nine parts to dwell in other cities."
          reference="Nehemiah 11:1"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse the whole chapter builds from. A rebuilt wall meant nothing until an actual
          one in ten families agreed, or were chosen, to live behind it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Nehemiah 11:2</h3>
        <VerseQuote
          text="And the people blessed all the men, that willingly offered themselves to dwell at Jerusalem."
          reference="Nehemiah 11:2"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A short verse that reveals the real cost of moving into the holy city. Nobody blesses a
          decision that cost nothing.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Nehemiah 11:3</h3>
        <VerseQuote
          text="Now these are the chief of the province that dwelt in Jerusalem: but in the cities of Judah dwelt every one in his possession in their cities, to wit, Israel, the priests, and the Levites, and the Nethinims, and the children of Solomon's servants."
          reference="Nehemiah 11:3"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that explains the whole chapter&apos;s structure: one list for a city without
          inherited land, one for towns where families still held theirs.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Nehemiah 11:23</h3>
        <VerseQuote
          text="For it was the king's commandment concerning them, that a certain portion should be for the singers, due for every day."
          reference="Nehemiah 11:23"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A quiet reminder that a Persian king, not an Israelite one, was still underwriting daily
          worship in the temple of a God he never claimed as his own.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Nehemiah 11:36</h3>
        <VerseQuote
          text="And of the Levites were divisions in Judah, and in Benjamin."
          reference="Nehemiah 11:36"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          One sentence that closes the chapter and makes its real point: the law and the temple
          were never meant to stay locked inside Jerusalem&apos;s own walls.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Nehemiah 11
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is Nehemiah 11 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It records how Jerusalem finally got residents after the wall was rebuilt. One in ten
          families was chosen by lot to move into the city, and the chapter then lists who lived
          in Jerusalem itself and who stayed in the surrounding towns of Judah and Benjamin.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did people have to be chosen by lot to live in Jerusalem?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jerusalem offered no farmland of its own, and most families already held inherited land
          out in Judah&apos;s towns. Moving into a city still rebuilding its houses was a real
          sacrifice, so the community used a lottery to spread that cost fairly instead of relying
          on volunteers alone.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How many people lived in Jerusalem according to Nehemiah 11?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The chapter gives separate counts for different groups: four hundred sixty eight men
          from one branch of Judah, nine hundred twenty eight from Benjamin, eight hundred twenty
          two priests doing the work of the temple, two hundred eighty four Levites, and a hundred
          seventy two porters guarding the gates.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who were the Nethinims mentioned in Nehemiah 11?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Temple servants assigned to help the Levites with the physical labor of worship. Verse
          21 places them living on Ophel, a ridge just south of the temple, close enough to be
          available whenever their work was needed.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Does Nehemiah 11 repeat the census list from Nehemiah 7?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. Nehemiah 7 lists everyone who returned from exile decades earlier. Nehemiah 11
          records where people were actually living years later, after the wall was finished and
          the lottery had settled Jerusalem itself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does Nehemiah 11 mention a Persian king funding the singers?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 23 notes that the king had ordered daily pay set aside for the temple singers.
          Persian kings had funded temple worship in Jerusalem since Ezra&apos;s day, and this
          verse shows that support was still active during Nehemiah&apos;s time as governor.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What towns did the people of Judah and Benjamin settle in?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Judah&apos;s towns stretched from Kirjatharba, the older name for Hebron, down to
          Beersheba in the south. Benjamin&apos;s towns lay just north of Jerusalem, including
          Michmash, Bethel, and Anathoth, all inside the same tribal land Joshua had assigned both
          tribes centuries earlier.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is the list in Nehemiah 11 the same as the one in 1 Chronicles 9?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The two chapters name many of the same families living in Jerusalem, with small
          differences. Scholars are divided over whether they draw on one shared record or reflect
          two separate points in time, but both agree on the main picture of a specific, named
          group resettling the city.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens after Nehemiah 11?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Nehemiah 12 lists the priests and Levites going back to the first return under
          Zerubbabel, then moves to the dedication of the finished wall, where two great choirs
          march around the top of it giving thanks.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Nehemiah 11 is a housing list, and it is still worth slowing down for.</p>
          <p>
            📌 <strong>Finishing something is not the same as filling it.</strong> The wall had
            already gone up. Jerusalem still needed actual families willing to live their lives
            inside it, and that took more than good intentions. It took a decision, forced by a
            lottery when volunteers alone were not enough.
          </p>
          <p>
            📌 <strong>What looks like a cost on paper sometimes gets called a calling.</strong>{" "}
            Nobody praised the families who stayed on land they already owned. The people singled
            out and blessed the ones who gave something up.
          </p>
          <p>
            📌 <strong>God&apos;s work never stayed locked inside one city&apos;s walls.</strong>{" "}
            The Levites were spread through Judah and Benjamin on purpose, so towns far from the
            temple were never left without someone who actually knew the law.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Look at whatever you have already finished building, in your own life, your family,
            or your faith, and ask who still needs to actually move in and use it.
          </p>
          <p>A finished thing left empty has not finished its job yet.</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
