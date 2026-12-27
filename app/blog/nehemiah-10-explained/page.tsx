import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("nehemiah-10-explained", {
  title: "Nehemiah 10 Explained: Who Signed the Covenant and What They Promised",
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

export default function NehemiahTenExplainedPage() {
  return (
    <BlogPostShell
      slug="nehemiah-10-explained"
      title={<>📖 Nehemiah 10 Explained: Who Signed the Covenant and What They Promised</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A prayer is easy to feel. A promise is only real once it has your name on it.</p>
            <p>
              <strong>Nehemiah 10 explained</strong> is the chapter where the covenant announced
              at the end of the long confession in Nehemiah 9 finally gets put on paper. Names get
              listed, one after another, priests, Levites, and the heads of ordinary families.
              Then the chapter spells out exactly what everyone signing agreed to actually do.
            </p>
            <p>Maybe you have made a promise to God in a moment of feeling, and never written down what it actually meant.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does a whole chapter stop to list names nobody reads aloud today?</li>
            <li>❓ What did the people of Jerusalem actually promise, item by item?</li>
            <li>❓ Why does the list include a tax, a lottery, and a rule about Saturday shopping?</li>
            <li>❓ And does any of it actually get kept?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Nehemiah 10 turns a feeling of guilt into a list of specific,
              checkable commitments.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the list of who sealed the
              covenant, the general oath everyone else joined, and then each separate promise,
              marriage, the sabbath, the temple tax, the wood offering, and the tithes, one at a
              time.
            </p>
            <p>Read it slowly. A nation that just confessed centuries of broken promises is about to find out how hard a new one is to keep.</p>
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
            <ArticleLink href="/blog/nehemiah-9-explained">Nehemiah 9</ArticleLink> closed with
            the longest prayer in the Bible, a confession that walked all the way from creation
            to the present moment of Jerusalem living under foreign rule. That prayer ended with
            one plain line: the leaders would make a sure covenant, write it, and seal it.
          </p>
          <p>
            📌 <strong>Nehemiah 10 is that covenant.</strong> The chapter break hides how directly
            the two chapters belong together. There is no new date, no new scene. The same room
            that just finished confessing is the room that starts signing.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Nehemiah 10 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Nehemiah Signs First, Then the Priests (verses 1 to 8)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with the first name on the document.</p>
        </div>
        <VerseQuote
          text="Now those that sealed were, Nehemiah, the Tirshatha, the son of Hachaliah, and Zidkijah,"
          reference="Nehemiah 10:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Nehemiah signs under his governing title, Tirshatha, not just his
            name.</strong> He led the public reading of the covenant in the previous chapter and
            now puts his own seal on it first, before asking anyone else to.
          </p>
          <p>Twenty one more names follow, closing with a single label for the whole group.</p>
        </div>
        <VerseQuote
          text="Maaziah, Bilgai, Shemaiah: these were the priests."
          reference="Nehemiah 10:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Counted out, verses 1 through 8 name twenty three men, Nehemiah and Zidkijah
            first, then twenty one more through Shemaiah, all gathered under the single word
            &quot;priests&quot; at the end of the list. Many of these same family names already
            appeared signing the returning exile list back in{" "}
            <ArticleLink href="/blog/nehemiah-7-explained">Nehemiah 7</ArticleLink>. These were
            not strangers putting their names on a stranger&apos;s document. They were the same
            households that had already been counted once.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The Levites and the Family Heads Add Their Names (verses 9 to 27)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The list keeps going, widening past the priesthood.</p>
        </div>
        <VerseQuote
          text="And the Levites: both Jeshua the son of Azaniah, Binnui of the sons of Henadad, Kadmiel;"
          reference="Nehemiah 10:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Seventeen Levites are named in verses 9 through 13. Then verse 14 opens a third and
            far longer group.
          </p>
        </div>
        <VerseQuote
          text="The chief of the people; Parosh, Pahathmoab, Elam, Zatthu, Bani,"
          reference="Nehemiah 10:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Forty four names follow under &quot;the chief of the people,&quot; running
            all the way through verse 27.</strong> Across all three groups the chapter names
            eighty four men who put their seal on the document: twenty three priests, seventeen
            Levites, and forty four heads of families. A few names repeat across the lists,
            Shebaniah, Hodijah, Hanan, Harim, Malluch, which most likely means common family
            names shared by more than one man rather than a single person signing twice.
          </p>
          <p>
            📌 <strong>This is not a guest list. It is a signature page.</strong> Every name here
            belongs to a real household that would be bound by what comes next, the same way a
            lease or a contract names everyone it legally applies to.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Everyone Else Joins the Oath (verses 28 and 29)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>After eighty four names, the chapter widens to include every household that was not a priest or a leader.</p>
        </div>
        <VerseQuote
          text="And the rest of the people, the priests, the Levites, the porters, the singers, the Nethinims, and all they that had separated themselves from the people of the lands unto the law of God, their wives, their sons, and their daughters, every one having knowledge, and having understanding;"
          reference="Nehemiah 10:28"
        />
        <VerseQuote
          text="They clave to their brethren, their nobles, and entered into a curse, and into an oath, to walk in God's law, which was given by Moses the servant of God, and to observe and do all the commandments of the LORD our Lord, and his judgments and his statutes;"
          reference="Nehemiah 10:29"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Verse 28 specifically notes wives, sons, and daughters, &quot;every one
            having knowledge, and having understanding.&quot;</strong> This was not a covenant
            only the leaders made on everyone else&apos;s behalf. Anyone old enough to understand
            what they were agreeing to was included by name, not by proxy.
          </p>
          <p>
            ⚠️ <strong>&quot;Entered into a curse, and into an oath&quot; is stronger language
            than a simple promise.</strong> This was the ancient pattern for a binding covenant,
            the same kind made at{" "}
            Sinai: a self invoked penalty if the terms were broken, not just a hope to try harder.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The First Promise: No More Marrying Outside the Covenant (verse 30)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The terms of the oath start with the issue that had already caused the most damage.</p>
        </div>
        <VerseQuote
          text="And that we would not give our daughters unto the people of the land, nor take their daughters for our sons:"
          reference="Nehemiah 10:30"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This is first on the list because it had already blown up the community
            once.</strong>{" "}
            <ArticleLink href="/blog/ezra-9-explained">Ezra 9</ArticleLink> and the chapter right
            after it record an entire crisis over exactly this, intermarriage with surrounding
            nations that pulled Israel toward their gods. The command itself goes back further still, to{" "}
            <ArticleLink href="/blog/deuteronomy-7-explained">Deuteronomy 7</ArticleLink>, where
            Moses warned that marrying into nations that worshipped other gods would turn
            Israel&apos;s own children away from the LORD.
          </p>
          <p>
            This was never a rule about ethnicity. Rahab and Ruth, both outsiders by birth, are
            named ancestors of King David. The concern was always which god a marriage would
            pull a household toward.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Second Promise: Honoring the Sabbath and the Seventh Year (verse 31)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The next promise covers three separate rhythms of rest, bundled into one verse.</p>
        </div>
        <VerseQuote
          text="And if the people of the land bring ware or any victuals on the sabbath day to sell, that we would not buy it of them on the sabbath, or on the holy day: and that we would leave the seventh year, and the exaction of every debt."
          reference="Nehemiah 10:31"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Three separate commitments sit in this one sentence.</strong> No buying
            from merchants on the sabbath or on holy days, letting the land rest every seventh
            year as{" "}
            <ArticleLink href="/blog/leviticus-25-explained">Leviticus 25</ArticleLink> commanded,
            and releasing debts in that same seventh year, the way Deuteronomy 15 required.
          </p>
          <p>
            💡 Notice the practical angle here. The problem was not that Israelites themselves
            wanted to work on the sabbath. The problem was foreign traders setting up shop at the
            city gate on a Saturday, counting on Israelite customers to buy anyway. The promise
            closes that loophole by refusing to be the customer.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Funding the Temple: A Yearly Tax and a Lottery for Wood (verses 32 to 34)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>From sabbath rest, the covenant turns to money, and specifically to keeping the temple running.</p>
        </div>
        <VerseQuote
          text="Also we made ordinances for us, to charge ourselves yearly with the third part of a shekel for the service of the house of our God;"
          reference="Nehemiah 10:32"
        />
        <VerseQuote
          text="For the shewbread, and for the continual meat offering, and for the continual burnt offering, of the sabbaths, of the new moons, for the set feasts, and for the holy things, and for the sin offerings to make an atonement for Israel, and for all the work of the house of our God."
          reference="Nehemiah 10:33"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>A third of a shekel, charged every year, is a new, voluntary commitment,
            not a repeat of an older law.</strong> The census offering in{" "}
            the law given at Sinai set a half shekel as a one time atonement payment whenever Israel was numbered. This
            tax is smaller, ongoing, and paid every single year, specifically to keep the daily
            bread, the regular offerings, and the feasts funded without interruption. The people
            were choosing to fund their own worship permanently, not waiting for a census to
            require it.
          </p>
          <p>Verse 34 then adds something almost nobody expects in a covenant about worship: a lottery.</p>
        </div>
        <VerseQuote
          text="And we cast the lots among the priests, the Levites, and the people, for the wood offering, to bring it into the house of our God, after the houses of our fathers, at times appointed year by year, to burn upon the altar of the LORD our God, as it is written in the law:"
          reference="Nehemiah 10:34"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Someone had to keep the altar fire burning constantly, which took a steady, large
            supply of wood. Casting lots assigned specific families a turn, year by year, so the
            burden fell fairly rather than on whoever happened to show up, and so no single family
            carried it every single time.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. The Last Promise: Firstfruits, Firstborn, and Tithes (verses 35 to 39)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The covenant ends with the oldest category of offering in the law, now restated in detail.</p>
        </div>
        <VerseQuote
          text="And to bring the firstfruits of our ground, and the firstfruits of all fruit of all trees, year by year, unto the house of the LORD:"
          reference="Nehemiah 10:35"
        />
        <VerseQuote
          text="Also the firstborn of our sons, and of our cattle, as it is written in the law, and the firstlings of our herds and of our flocks, to bring to the house of our God, unto the priests that minister in the house of our God:"
          reference="Nehemiah 10:36"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Firstfruits and firstborn both make the same point from two directions.
            </strong> Giving the first of the harvest and the first of every birth back to God was
            a standing reminder that the whole harvest and the whole flock belonged to Him first,
            not just whatever was left after everyone else took their share.
          </p>
          <p>Verses 37 through 39 then lay out how the tithe itself actually moved through the system.</p>
        </div>
        <VerseQuote
          text="And that we should bring the firstfruits of our dough, and our offerings, and the fruit of all manner of trees, of wine and of oil, unto the priests, to the chambers of the house of our God; and the tithes of our ground unto the Levites, that the same Levites might have the tithes in all the cities of our tillage."
          reference="Nehemiah 10:37"
        />
        <VerseQuote
          text="And the priest the son of Aaron shall be with the Levites, when the Levites take tithes: and the Levites shall bring up the tithe of the tithes unto the house of our God, to the chambers, into the treasure house."
          reference="Nehemiah 10:38"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The tithe moved in two stages. The people gave a tenth of their produce to the
            Levites, who had no land of their own to farm, exactly as{" "}
            <ArticleLink href="/blog/numbers-18-explained">Numbers 18</ArticleLink> set up
            generations earlier. Then the Levites gave a tenth of what they received, &quot;the
            tithe of the tithes,&quot; up to the priests, so the system supported both groups
            without either one collecting twice from the same farmer.
          </p>
          <p>The chapter closes on the one line that holds every promise above it together.</p>
        </div>
        <VerseQuote
          text="For the children of Israel and the children of Levi shall bring the offering of the corn, of the new wine, and the oil, unto the chambers, where are the vessels of the sanctuary, and the priests that minister, and the porters, and the singers: and we will not forsake the house of our God."
          reference="Nehemiah 10:39"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;We will not forsake the house of our God&quot; is the one sentence
            that explains every rule listed before it.</strong> The marriage rule, the sabbath
            rule, the tax, the lottery, the tithes, none of them were the actual point. They were
            all specific, checkable ways of keeping one simple commitment from quietly becoming
            words only.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions Nehemiah 10 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does a chapter about a spiritual covenant spend so much space on names
            nobody reads today?</strong> What the text says: verses 1 through 27 list eighty four
            individual men by name before the actual terms of the covenant are ever stated. How
            this is read: in the ancient world, a covenant without named witnesses was just a
            feeling. Naming every household that sealed it turned a shared sense of guilt from
            Nehemiah 9 into a document specific families could be held to, the same reason a
            modern contract lists every party by name rather than saying &quot;everyone
            agrees.&quot;
          </p>
          <p>
            <strong>Does the third of a shekel in verse 32 contradict the half shekel commanded
            back in the law given at Sinai?</strong> What the text says: Nehemiah 10:32 calls the
            third of a shekel something the people &quot;made&quot; as an ordinance for
            themselves, not something restated from an existing law. How this is read: the two
            payments serve different purposes rather than conflicting. The half shekel was a one
            time atonement payment tied to a census; this third of a shekel was a new, ongoing,
            yearly commitment the community took on itself to keep daily temple worship funded
            without a gap, which the earlier law never addressed.
          </p>
          <p>
            <strong>Did Israel actually keep these promises?</strong> What the text says:
            Nehemiah 10 itself only records the oath being taken, not whether it held. How this is
            read: the honest answer, confirmed later in this same book, is no, not fully. Years
            later Nehemiah returns from a trip back to Persia and finds the temple storerooms
            empty, the sabbath being broken again, and intermarriage happening again, the exact
            same three failures named first in this covenant. Writing a promise down made it
            specific. It did not, by itself, make it automatic.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From Nehemiah 10
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Nehemiah 10:39</h3>
        <VerseQuote
          text="For the children of Israel and the children of Levi shall bring the offering of the corn, of the new wine, and the oil, unto the chambers, where are the vessels of the sanctuary, and the priests that minister, and the porters, and the singers: and we will not forsake the house of our God."
          reference="Nehemiah 10:39"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The closing line that every earlier promise in the chapter was really pointing toward:
          not a list of rules, but a refusal to let God&apos;s house be neglected again.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Nehemiah 10:29</h3>
        <VerseQuote
          text="They clave to their brethren, their nobles, and entered into a curse, and into an oath, to walk in God's law, which was given by Moses the servant of God, and to observe and do all the commandments of the LORD our Lord, and his judgments and his statutes;"
          reference="Nehemiah 10:29"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that makes this chapter more than a guest list. Every ordinary household, not
          just the leaders, bound itself to the same covenant by name.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Nehemiah 10:30</h3>
        <VerseQuote
          text="And that we would not give our daughters unto the people of the land, nor take their daughters for our sons:"
          reference="Nehemiah 10:30"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The first specific promise listed, placed first because it had already caused the
          community&apos;s most recent crisis.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Nehemiah 10:32</h3>
        <VerseQuote
          text="Also we made ordinances for us, to charge ourselves yearly with the third part of a shekel for the service of the house of our God;"
          reference="Nehemiah 10:32"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A tax nobody forced on them. The people chose a yearly cost for themselves specifically
          so temple worship would never run out of funding again.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Nehemiah 10:38</h3>
        <VerseQuote
          text="And the priest the son of Aaron shall be with the Levites, when the Levites take tithes: and the Levites shall bring up the tithe of the tithes unto the house of our God, to the chambers, into the treasure house."
          reference="Nehemiah 10:38"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A small but careful detail: a system built with oversight built in, so the tithe could
          be tracked all the way from the farmer&apos;s field to the treasury.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Nehemiah 10
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is Nehemiah 10 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is the written, signed version of the covenant Israel promised to make at the end of
          Nehemiah 9. Eighty four leaders seal it by name, the rest of the community joins an
          oath to keep God&apos;s law, and the chapter then lists specific promises about
          marriage, the sabbath, temple funding, and tithes.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who signed the covenant in Nehemiah 10?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Nehemiah signs first under his title Tirshatha, followed by twenty two more priests
          through verse 8, seventeen Levites through verse 13, and forty four heads of families
          through verse 27, eighty four names in total.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does Nehemiah 10 list so many names?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Naming every signer turned the confession from Nehemiah 9 into a document specific
          households could be held to. A covenant with no named witnesses was not considered
          binding in the ancient world the way a signed document is treated today.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What did the Israelites promise in Nehemiah 10?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Five specific commitments: not intermarrying with surrounding nations, keeping the
          sabbath and the seventh year rest, paying a yearly third of a shekel for temple
          service, supplying wood for the altar by lottery, and bringing firstfruits, firstborn,
          and tithes to the temple.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did they promise not to intermarry with other nations?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Intermarriage with nations that worshipped other gods had already caused a major crisis
          in Ezra 9 and 10, and the concern traces back to Deuteronomy 7, where Moses warned it
          would turn Israel&apos;s children toward idols. The issue was always which god a
          marriage pulled a household toward, not ancestry itself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was the third of a shekel tax for?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          A new, voluntary, yearly tax the people charged themselves to keep daily temple worship
          funded, covering the shewbread, the regular offerings, the sabbaths, the new moons, the
          feasts, and the sin offerings, listed in verse 33.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was the wood offering in Nehemiah 10?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          A lottery that assigned different families a scheduled turn to supply wood for the
          altar fire, which needed a constant, large supply to keep burning. Casting lots spread
          the cost fairly across the whole community instead of leaving it to whoever volunteered.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did the tithe get split between the Levites and the priests?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The Levites had no land to farm, so the people&apos;s tithe supported them directly, as
          Numbers 18 established. The Levites then gave a tenth of that tithe, &quot;the tithe of
          the tithes,&quot; up to the priests, so both groups were supported without either one
          taking a double share from the same farmer.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Israel actually keep the promises made in Nehemiah 10?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Not fully. Later in this same book, Nehemiah returns from Persia to find the temple
          storerooms empty, the sabbath being broken by traders again, and intermarriage
          happening again, the same three issues this covenant specifically addressed.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens after Nehemiah 10?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Nehemiah 11 turns to the practical problem of a city with too few residents, describing
          how one in ten families was chosen by lot to move into Jerusalem itself while the rest
          stayed in the surrounding towns of Judah.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Nehemiah 10 is not the most exciting chapter in the Bible, and that is sort of the point.</p>
          <p>
            📌 <strong>A promise becomes real the moment it gets specific.</strong> Eighty four
            names and five detailed commitments turned the emotion of Nehemiah 9 into something
            that could actually be checked, not just felt.
          </p>
          <p>
            📌 <strong>Every rule here served one sentence: &quot;we will not forsake the house
            of our God.&quot;</strong> Marriage, the sabbath, taxes, wood, tithes, none of it was
            the goal on its own. All of it existed to protect one relationship from quietly
            drifting again.
          </p>
          <p>
            📌 <strong>Writing a promise down is not the same as keeping it.</strong> This
            covenant, as honest and detailed as it was, still gets broken later in this very
            book. A signature starts a commitment. It cannot finish one by itself.
          </p>
          <p>So here is your one next step.</p>
          <p>Take whatever you have already confessed to God in general terms and write down one specific, checkable way you will actually live it out this week.</p>
          <p>Not a feeling. A line item, the way Nehemiah 10 does it.</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
