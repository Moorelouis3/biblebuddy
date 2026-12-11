import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-chronicles-8-explained", {
  title: "1 Chronicles 8 Explained: Benjamin's Line and the Family of Saul",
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

export default function OneChroniclesEightExplainedPage() {
  return (
    <BlogPostShell
      slug="1-chronicles-8-explained"
      title={<>📖 1 Chronicles 8 Explained: Benjamin&apos;s Line and the Family of Saul</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Forty verses, one tribe, and a chapter that is really building toward one name.</p>
            <p>
              <strong>1 Chronicles 8 explained</strong> is the chapter where Benjamin gets a third
              family list, different again from the ones already given in Genesis and in{" "}
              <ArticleLink href="/blog/1-chronicles-7-explained">1 Chronicles 7</ArticleLink>, and
              where that list quietly walks forward generation by generation until it reaches
              Israel&apos;s first king.
            </p>
            <p>Maybe you have read a genealogy like this one and stopped paying attention long before the names that actually matter.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Benjamin get a third, different list of sons in this one book?</li>
            <li>❓ Who is Eshbaal in verse 33, and why does that name sound unfamiliar?</li>
            <li>❓ Why does a whole chapter of Benjamin&apos;s genealogy end at Saul&apos;s family?</li>
            <li>❓ And why does Meribbaal in verse 34 go by a different name everywhere else?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Every name in this chapter is heading somewhere. By verse 33, the
              genealogy that started with Benjamin&apos;s own sons arrives at Saul, Jonathan, and
              the grandson who survived them both.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: Benjamin&apos;s sons, a
              family exiled to Manahath and a branch that settled in Moab, the builders who drove
              Gath&apos;s people out of Aijalon, the chief men who lived in Jerusalem, the settlers
              of Gibeon, and the family tree that runs straight to the king who lost his throne to
              David.
            </p>
            <p>A list of names turns out to be the quietest way the Bible can tell you whose story is coming next.</p>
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
            <ArticleLink href="/blog/1-chronicles-7-explained">1 Chronicles 7</ArticleLink> raced
            through six tribes in one chapter, giving Benjamin a short entry of three sons, Bela,
            Becher, and Jediael, before moving on to Naphtali, Manasseh, Ephraim, and Asher.
          </p>
          <p>
            📌 <strong>1 Chronicles 8 stops and gives Benjamin an entire chapter of its own.</strong>{" "}
            That alone is worth noticing. No other tribe outside Levi and Judah gets this much
            space in this book, and the reason becomes clear only at the very end of the list:
            Benjamin is the tribe Saul came from.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Chronicles 8 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Benjamin&apos;s Five Sons, a Third List (verses 1 to 5)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with a count the text itself keeps track of, name by name.</p>
        </div>
        <VerseQuote
          text="Now Benjamin begat Bela his firstborn, Ashbel the second, and Aharah the third, Nohah the fourth, and Rapha the fifth."
          reference="1 Chronicles 8:1 and 2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Five sons, numbered first through fifth. <ArticleLink href="/blog/genesis-46-explained">
            Genesis 46</ArticleLink> names ten sons of Benjamin heading into Egypt. 1 Chronicles 7
            named three, Bela, Becher, and Jediael. This chapter now gives five, and only Bela
            appears in all three lists. Scripture never lines the three lists up for you or
            explains why they differ. The chapter does not pause to reconcile them either. It
            simply starts its own count and keeps moving.
          </p>
          <p>Bela gets a family of his own before the chapter moves past the first generation.</p>
        </div>
        <VerseQuote
          text="And the sons of Bela were, Addar, and Gera, and Abihud, And Abishua, and Naaman, and Ahoah, And Gera, and Shephuphan, and Huram."
          reference="1 Chronicles 8:3 to 5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Seven names fill two verses, and the chapter has not even reached its second
            generation of Benjamin&apos;s family yet. This book moves through names the way other
            chapters move through sentences.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Exile to Manahath and a Family in Moab (verses 6 to 11)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The family of Ehud gets singled out next, and the verse admits something unusual happened to them.</p>
        </div>
        <VerseQuote
          text="And these are the sons of Ehud: these are the heads of the fathers of the inhabitants of Geba, and they removed them to Manahath: And Naaman, and Ahiah, and Gera, he removed them, and begat Uzza, and Ahihud."
          reference="1 Chronicles 8:6 and 7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ &quot;Removed&quot; means forced out. A family that led the town of Geba was pushed
            out to Manahath, and the text does not say by whom or why. Even inside a dry list of
            names, this chapter leaves room for a displacement the reader is never fully told the
            reason for.
          </p>
          <p>The next name, Shaharaim, gets a family history that spans two places at once.</p>
        </div>
        <VerseQuote
          text="And Shaharaim begat children in the country of Moab, after he had sent them away; Hushim and Baara were his wives."
          reference="1 Chronicles 8:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;After he had sent them away&quot; most likely refers to Shaharaim sending
            away Hushim and Baara, or an earlier household, before this new family began in Moab.
            The text names six children from his wife Hodesh in Moab, then two more, Abitub and
            Elpaal, from Hushim. One man&apos;s household straddling two nations is not explained
            further than that, but it is recorded plainly, the same way the rest of this
            genealogy records what it knows without filling in what it does not.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Elpaal&apos;s Builders and the Men Who Drove Out Gath (verses 12 to 18)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elpaal&apos;s sons get credit for something most names in this chapter never receive.</p>
        </div>
        <VerseQuote
          text="The sons of Elpaal; Eber, and Misham, and Shamed, who built Ono, and Lod, with the towns thereof:"
          reference="1 Chronicles 8:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ✅ Shamed built two actual towns, Ono and Lod, places that still show up centuries
            later in Israel&apos;s history. Most names in this chapter only beget the next name.
            This one leaves something standing on the ground.
          </p>
          <p>Two verses later, another set of brothers gets credit for driving off a hostile neighbor.</p>
        </div>
        <VerseQuote
          text="Beriah also, and Shema, who were heads of the fathers of the inhabitants of Aijalon, who drove away the inhabitants of Gath:"
          reference="1 Chronicles 8:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Gath shows up on both sides of a fight in this book.</strong> One chapter
            earlier, men of Gath killed two of Ephraim&apos;s sons over stolen cattle. Here, a
            different generation of Benjamites pushes Gath&apos;s people out of Aijalon entirely.
            The same city appears as both a threat and a target, depending on which tribe&apos;s
            record you are reading.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Chief Men Who Lived in Jerusalem (verses 19 to 28)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>A long run of names closes with a plain statement of where this branch of the family actually lived.</p>
        </div>
        <VerseQuote
          text="These were heads of the fathers, by their generations, chief men. These dwelt in Jerusalem."
          reference="1 Chronicles 8:28"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Nine verses of names, Ishmerai, Jakim, Zichri, Hananiah, and more, all collapse
            into one short line. These were not scattered farmers. They were chief men living in
            the capital. For the first readers of Chronicles, rebuilding Jerusalem after exile,
            a line like this said something simple and important: your family belonged here
            before, and the record proves it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Settlers of Gibeon (verses 29 to 32)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter shifts to a second location, and the genealogy that will reach Saul starts right here.</p>
        </div>
        <VerseQuote
          text="And at Gibeon dwelt the father of Gibeon; whose wife's name was Maachah: And his firstborn son Abdon, and Zur, and Kish, and Baal, and Nadab, And Gedor, and Ahio, and Zacher."
          reference="1 Chronicles 8:29 to 31"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 This father of Gibeon is not named here, only identified by his city and his wife.
            A name among his sons, Kish, will matter in two verses. Right now he is simply the man
            whose family settled and led the town of Gibeon.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. From Ner to Saul to Jonathan: the King&apos;s Family Tree (verses 33 to 38)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Four generations pass in one verse, and the chapter arrives at the name it has been building toward.</p>
        </div>
        <VerseQuote
          text="And Ner begat Kish, and Kish begat Saul, and Saul begat Jonathan, and Malchishua, and Abinadab, and Eshbaal."
          reference="1 Chronicles 8:33"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;Eshbaal&quot; is Saul&apos;s youngest son, the man most readers know
            as Ishbosheth</strong> from <ArticleLink href="/blog/1-samuel-10-explained">
            the day Saul was made king</ArticleLink> through his short, troubled reign after his
            father and brothers died. Chronicles, written generations later, uses his birth name
            instead of the one that replaced &quot;baal&quot; with a word for shame. The genealogy
            here is not softening his story. It is simply recording the family the way it was
            first written down.
          </p>
          <p>The line continues through Jonathan, past the battle where Saul&apos;s reign ended.</p>
        </div>
        <VerseQuote
          text="And the son of Jonathan was Meribbaal; and Meribbaal begat Micah."
          reference="1 Chronicles 8:34"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Meribbaal is the grandson everyone else calls Mephibosheth, the same man{" "}
            <ArticleLink href="/blog/2-samuel-9-explained">David later brought to his own
            table</ArticleLink> and restored to his grandfather&apos;s land, even after{" "}
            <ArticleLink href="/blog/1-samuel-31-explained">Saul and Jonathan both died on Mount
            Gilboa</ArticleLink>. Chronicles again uses the older name instead of the one shaped
            around shame. The family did not disappear with Saul&apos;s crown. It kept going,
            through a grandson David chose to protect.
          </p>
          <p>The genealogy keeps tracing forward for several more generations after Micah.</p>
        </div>
        <VerseQuote
          text="And Moza begat Binea: Rapha was his son, Eleasah his son, Azel his son: And Azel had six sons, whose names are these, Azrikam, Bocheru, and Ishmael, and Sheariah, and Obadiah, and Hanan. All these were the sons of Azel."
          reference="1 Chronicles 8:37 and 38"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Six named sons, listed in full, generations after the throne was already gone from
            this family for good. Chronicles is not writing a eulogy for a lost kingdom. It is
            showing a family that kept having children, kept being counted, and kept belonging to
            Israel long after the crown left their house.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. Eshek&apos;s Line and Ulam&apos;s Archers (verses 39 and 40)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes on a brother&apos;s family and a final count of fighting men.</p>
        </div>
        <VerseQuote
          text="And the sons of Ulam were mighty men of valour, archers, and had many sons, and sons' sons, an hundred and fifty. All these are of the sons of Benjamin."
          reference="1 Chronicles 8:40"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ✅ A hundred and fifty archers descended from one branch of Saul&apos;s extended
            family, closing out a chapter that started with five sons and ended with a standing
            company of trained men. The last sentence ties every name back to the one tribe this
            entire chapter belongs to.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Chronicles 8 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does this chapter give Benjamin a third different list of sons?</strong>{" "}
            What the text says: verses 1 and 2 name five sons of Benjamin, Bela, Ashbel, Aharah,
            Nohah, and Rapha. Genesis 46:21 names ten. 1 Chronicles 7:6 names three. Only Bela
            appears in every list. How this is read: Scripture never explains the difference.
            The widely held view is that each list was compiled from a different family record,
            some naming direct sons and some naming the clans that carried a son&apos;s name
            forward generations later, which is why the counts do not match.
          </p>
          <p>
            <strong>Why does a chapter about Benjamin&apos;s genealogy spend its ending on
            Saul&apos;s family specifically?</strong> What the text says: verses 29 through 40
            trace an unbroken line from an unnamed father of Gibeon through Kish, Saul, Jonathan,
            and five more generations after Jonathan&apos;s son. How this is read: Chronicles was
            written after the exile, largely to show the returning exiles who they were descended
            from. Saul, as Israel&apos;s first king, earns a genealogy for the same reason David&apos;s
            line does elsewhere in this book, even though the throne ultimately passed away from
            his family for good.
          </p>
          <p>
            <strong>Is Eshbaal in verse 33 really the same man known as Ishbosheth?</strong> What
            the text says: verse 33 lists Saul&apos;s sons as Jonathan, Malchishua, Abinadab, and
            Eshbaal. 2 Samuel 2:8 and following call Saul&apos;s surviving son Ishbosheth. How this
            is read: the two names are read as the same person without serious dispute. &quot;Eshbaal&quot;
            means man of Baal, and most scholars hold that later editors replaced &quot;baal&quot;
            with &quot;bosheth,&quot; meaning shame, once the word baal became tied so closely to
            pagan worship. Chronicles preserves the earlier, unedited name.
          </p>
          <p>
            <strong>Why is Meribbaal in verse 34 better known by a different name entirely?</strong>{" "}
            What the text says: verse 34 names Jonathan&apos;s son Meribbaal. 2 Samuel 4:4 and
            2 Samuel 9 call the same man Mephibosheth. How this is read: the same pattern applies
            here as with Eshbaal and Ishbosheth. &quot;Meribbaal&quot; carries the name baal inside
            it, and the name used in Samuel replaces it with a word built on shame. Chronicles
            again keeps the original family name rather than the later substitute.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Chronicles 8
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Chronicles 8:33</h3>
        <VerseQuote
          text="And Ner begat Kish, and Kish begat Saul, and Saul begat Jonathan, and Malchishua, and Abinadab, and Eshbaal."
          reference="1 Chronicles 8:33"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The whole chapter has been leading here. One verse covers four generations and names
          Israel&apos;s first king inside his own family record, no fanfare, no commentary.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Chronicles 8:34</h3>
        <VerseQuote
          text="And the son of Jonathan was Meribbaal; and Meribbaal begat Micah."
          reference="1 Chronicles 8:34"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The man David would later protect and feed at his own table, recorded here under the
          name his family actually gave him before the rest of Scripture renamed him out of shame.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Chronicles 8:13</h3>
        <VerseQuote
          text="Beriah also, and Shema, who were heads of the fathers of the inhabitants of Aijalon, who drove away the inhabitants of Gath:"
          reference="1 Chronicles 8:13"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A small, specific military victory, recorded with the same plainness as every birth in
          this chapter, against the same city that killed two of Ephraim&apos;s sons one chapter earlier.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Chronicles 8:38</h3>
        <VerseQuote
          text="And Azel had six sons, whose names are these, Azrikam, Bocheru, and Ishmael, and Sheariah, and Obadiah, and Hanan. All these were the sons of Azel."
          reference="1 Chronicles 8:38"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Six sons named in full, generations after Saul&apos;s crown was already lost, a quiet
          reminder that losing a throne did not mean this family stopped existing or being counted.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Chronicles 8:28</h3>
        <VerseQuote
          text="These were heads of the fathers, by their generations, chief men. These dwelt in Jerusalem."
          reference="1 Chronicles 8:28"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Nine verses of names folded into one short sentence about where this branch of Benjamin
          actually lived, a claim on Jerusalem that mattered deeply to Chronicles&apos; first readers.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Chronicles 8
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 1 Chronicles 8 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is a full genealogy of the tribe of Benjamin, tracing families that settled in Geba,
          Moab, Aijalon, Jerusalem, and Gibeon, and ending with the detailed family line of King
          Saul down through his great grandson Micah and several more generations.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does Benjamin have three different lists of sons in the Bible?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Genesis 46:21 names ten sons, 1 Chronicles 7:6 names three, and this chapter names five.
          Scripture never explains the gap directly, but it is widely read as each list drawing on
          a different family record, some naming direct sons and some naming leading clans.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Who was Eshbaal in 1 Chronicles 8:33?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Eshbaal was Saul&apos;s surviving son, known everywhere else in Scripture as Ishbosheth.
          Most scholars read the name change as a later editing habit that replaced &quot;baal&quot;
          with &quot;bosheth,&quot; meaning shame, once that word became linked to pagan worship.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Is Meribbaal the same person as Mephibosheth?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. Verse 34 names him Meribbaal, Jonathan&apos;s son. 2 Samuel calls him Mephibosheth,
          the same man David welcomed to his own table and restored to his grandfather&apos;s land.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does this chapter spend so much space on Saul&apos;s family?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Chronicles was written for exiles returning to a rebuilt Jerusalem who needed to know
          their own family history. Saul was Israel&apos;s first king, so his line earned a full
          genealogy here even though the throne later passed permanently to David&apos;s house.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What happened to Saul&apos;s family after he died?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The family continued for many generations. Verses 33 through 40 trace Saul&apos;s line
          through Jonathan, Meribbaal, Micah, and on to Azel&apos;s six named sons, long after the
          kingship itself had left their house for good.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Who were Shamed, Beriah, and Shema, and what did they build?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 12 credits Shamed with building the towns of Ono and Lod. Verse 13 credits Beriah
          and Shema with driving the inhabitants of Gath out of Aijalon, the same city that killed
          two of Ephraim&apos;s sons in the previous chapter.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does Shaharaim have children connected to Moab?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 8 through 11 say Shaharaim had children in Moab after sending away an earlier
          household, then fathered more children through his wives Hushim and Hodesh. The text
          records the family plainly without explaining the full circumstances.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Chronicles 8 reads like a wall of names until you notice where the wall is actually pointing.</p>
          <p>
            📌 <strong>A genealogy can carry a whole story inside its order.</strong> Benjamin&apos;s
            family record does not announce Saul&apos;s arrival. It simply walks toward him,
            generation by generation, until his name is just the next one on the list.
          </p>
          <p>
            📌 <strong>Losing a crown did not mean losing a place in the record.</strong> Saul&apos;s
            family kept being named, kept having children, and kept being counted as part of Israel
            for generations after the throne moved to David&apos;s house.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Read verse 33 slowly, and notice how plainly it names a king whose story, in the books
            that come before this one, is anything but plain.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
