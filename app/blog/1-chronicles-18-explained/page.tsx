import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-chronicles-18-explained", {
  title: "1 Chronicles 18 Explained: Every Victory Dedicated to God",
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

export default function OneChroniclesEighteenExplainedPage() {
  return (
    <BlogPostShell
      slug="1-chronicles-18-explained"
      title={<>📖 1 Chronicles 18 Explained: Every Victory Dedicated to God</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Five enemies fall in seventeen verses, and not one single battle gets described blow by blow.</p>
            <p>
              <strong>1 Chronicles 18 explained</strong> is the victory chapter right after the
              covenant chapter. David just finished praying, out of words, over an everlasting
              promise in 1 Chronicles 17. This chapter shows what that promise looks like on the
              ground: the Philistines broken, Moab paying tribute, a king named Hadarezer crushed
              near the Euphrates, Damascus garrisoned, Edom subdued, and a pile of captured gold
              and bronze that never touches David&apos;s own house.
            </p>
            <p>Maybe you have skimmed this chapter as five quick wins before the real story moves on.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does David cripple almost every horse he captures instead of keeping them?</li>
            <li>❓ Who actually killed the eighteen thousand Edomites in the Valley of Salt?</li>
            <li>❓ Why do the numbers in this chapter not match the parallel account in 2 Samuel 8?</li>
            <li>❓ And why does none of this plunder end up in David&apos;s own palace?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>1 Chronicles 18 is not a highlight reel. It is the record of a king who
              kept turning victory into worship instead of into wealth.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the Philistines and Moab, the
              war with Zobah and the horses David would not keep, the widening reach into
              Damascus, the gifts that arrived from Hamath, the battle in the Valley of Salt, and
              the men who actually ran the kingdom these wars built.
            </p>
            <p>Five quick wars add up to one very clear pattern.</p>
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
            <ArticleLink href="/blog/1-chronicles-17-explained">1 Chronicles 17</ArticleLink>{" "}
            ended with David sitting before the LORD, run out of words, after Nathan delivered a
            promise of an everlasting throne instead of the temple David wanted to build. The
            chapter closed on David&apos;s own prayer, asking God to do exactly what God had just
            said He would do.
          </p>
          <p>
            📌 <strong>1 Chronicles 18 opens with the first installment on that promise.</strong>{" "}
            God told Nathan in that same chapter, &quot;I will subdue all thine enemies.&quot;
            This chapter is seventeen verses of that one sentence coming true, enemy by enemy,
            with no procession and no prayer this time. Just a plain record of who fell and what
            David did with what he took from them.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Chronicles 18 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. The Philistines and Moab Submit (verses 1 and 2)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with the shortest introduction a war against Israel&apos;s oldest enemy has gotten yet.</p>
        </div>
        <VerseQuote
          text="Now after this it came to pass, that David smote the Philistines, and subdued them, and took Gath and her towns out of the hand of the Philistines."
          reference="1 Chronicles 18:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The parallel account in 2 Samuel 8:1 names this same campaign differently, calling
            it &quot;Methegammah&quot; instead of naming a city. Most readers take that word to
            describe control of the chief city itself, something close to its name of &quot;the
            bridle of the metropolis.&quot; 1 Chronicles 18 skips the obscure term and states
            plainly what it meant: Gath, the city that had produced Goliath, along with the
            smaller towns around it, finally came under David&apos;s hand.
          </p>
          <p>The next enemy gets even less detail than the first.</p>
        </div>
        <VerseQuote text="And he smote Moab; and the Moabites became David’s servants, and brought gifts." reference="1 Chronicles 18:2" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ 2 Samuel 8:2 fills in a detail this chapter leaves out completely: that David made
            the defeated Moabites lie down in rows and measured them with a line, killing two of
            every three and sparing one. 1 Chronicles 18 keeps only the result, tribute and
            submission, and leaves the method out entirely. Chronicles was compiled generations
            later for a community that needed to see David&apos;s reign secure the kingdom, not to
            relive exactly how that security was won.
          </p>
          <p>
            📌 <strong>In two verses, both ends of David&apos;s western and southeastern border
            stop being a threat.</strong> Gath had haunted Israel since before David was king.
            Moab becomes a paying subject instead of an enemy.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Zobah and the Horses David Would Not Keep (verses 3 and 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The third enemy has a name, a location, and a detail no soldier in David&apos;s army actually asked for.</p>
        </div>
        <VerseQuote
          text="And David smote Hadarezer king of Zobah unto Hamath, as he went to stablish his dominion by the river Euphrates."
          reference="1 Chronicles 18:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Zobah was an Aramean kingdom to the north, strong enough to be marching toward the
            Euphrates, the traditional northern edge of the land promised to Abraham&apos;s
            descendants. Hadarezer was not a minor border raider. He was actively expanding his
            own territory, and David stopped him before he got there.
          </p>
        </div>
        <VerseQuote
          text="And David took from him a thousand chariots, and seven thousand horsemen, and twenty thousand footmen: David also houghed all the chariot horses, but reserved of them an hundred chariots."
          reference="1 Chronicles 18:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ &quot;Houghed&quot; means hamstrung: the tendon behind a horse&apos;s leg cut so it
            could never pull a war chariot again. Out of an entire captured herd, David disabled
            nearly all of them, keeping only enough to pull a hundred chariots for himself.
          </p>
          <p>
            📌 <strong>This was not mercy toward the horses. It was obedience to a command most of
            Israel&apos;s army had probably never read closely.</strong>{" "}
            <ArticleLink href="/blog/deuteronomy-17-explained">Deuteronomy 17</ArticleLink> told
            any future king of Israel not to multiply horses for himself. A captured herd this
            size was exactly the kind of windfall that command was written to keep a king from
            grabbing with both hands. David had every justification to keep every horse. He
            crippled most of them instead.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Damascus Joins the List, and Plunder Heads for Jerusalem (verses 5 to 8)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Help arrives for Hadarezer, and it goes no better for the ones who sent it.</p>
        </div>
        <VerseQuote
          text="And when the Syrians of Damascus came to help Hadarezer king of Zobah, David slew of the Syrians two and twenty thousand men."
          reference="1 Chronicles 18:5"
        />
        <VerseQuote
          text="Then David put garrisons in Syriadamascus; and the Syrians became David’s servants, and brought gifts. Thus the LORD preserved David whithersoever he went."
          reference="1 Chronicles 18:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;Thus the LORD preserved David whithersoever he went&quot; is not
            decoration.</strong> Chronicles repeats this exact sentence word for word after the
            very next war, in verse 13. None of these five victories gets credited to
            David&apos;s own generalship alone. Whatever happens on the battlefield, the chapter
            keeps pointing somewhere else for the real reason David kept winning.
          </p>
          <p>What David does with the spoil matters as much as the spoil itself.</p>
        </div>
        <VerseQuote text="And David took the shields of gold that were on the servants of Hadarezer, and brought them to Jerusalem." reference="1 Chronicles 18:7" />
        <VerseQuote
          text="Likewise from Tibhath, and from Chun, cities of Hadarezer, brought David very much brass, wherewith Solomon made the brasen sea, and the pillars, and the vessels of brass."
          reference="1 Chronicles 18:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 This verse reaches decades past the moment it describes. The bronze David hauls
            home here is not melted down for weapons or spent on anything David himself will use.
            Chronicles tells you directly where it ends up: the enormous bronze basin called the
            Sea, the two great pillars at the temple entrance, and the bronze vessels, all made by
            Solomon long after David is dead.{" "}
            <ArticleLink href="/blog/1-kings-7-explained">1 Kings 7</ArticleLink> describes those
            exact objects being built. The war David wins here quietly becomes building material
            for a temple he will never see finished.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Gifts From Hamath and a King Who Keeps None of It (verses 9 to 11)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Word of Hadarezer&apos;s defeat travels, and it brings an unexpected ally to David&apos;s door.</p>
        </div>
        <VerseQuote text="Now when Tou king of Hamath heard how David had smitten all the host of Hadarezer king of Zobah;" reference="1 Chronicles 18:9" />
        <VerseQuote
          text="He sent Hadoram his son to king David, to enquire of his welfare, and to congratulate him, because he had fought against Hadarezer, and smitten him; (for Hadarezer had war with Tou;) and with him all manner of vessels of gold and silver and brass."
          reference="1 Chronicles 18:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Tou had his own old grievance with Hadarezer. David&apos;s victory settles someone
            else&apos;s score at the same time, and Tou responds the way a smaller king responds
            to a bigger one who just removed a mutual threat: tribute, sent by his own son.
          </p>
        </div>
        <VerseQuote
          text="Them also king David dedicated unto the LORD, with the silver and the gold that he brought from all these nations; from Edom, and from Moab, and from the children of Ammon, and from the Philistines, and from Amalek."
          reference="1 Chronicles 18:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Five nations are named in one verse, and every ounce of silver and gold
            from every one of them goes to the same place: dedicated to the LORD, not into
            David&apos;s own treasury.</strong> This is the verse the whole chapter has been
            building toward. Every war so far, named or unnamed, ends the same way, its wealth
            handed over rather than banked.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Valley of Salt (verses 12 and 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>One more enemy falls, and this time a general&apos;s own name gets recorded, not just the king&apos;s.</p>
        </div>
        <VerseQuote text="Moreover Abishai the son of Zeruiah slew of the Edomites in the valley of salt eighteen thousand." reference="1 Chronicles 18:12" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Abishai was Joab&apos;s brother, one of David&apos;s three mightiest soldiers back
            in <ArticleLink href="/blog/1-chronicles-11-explained">1 Chronicles 11</ArticleLink>.
            The chapter credits him by name for this specific battle. The Valley of Salt, likely
            south of the Dead Sea near Edom&apos;s own territory, becomes the site of the largest
            single death toll in the whole chapter.
          </p>
        </div>
        <VerseQuote text="And he put garrisons in Edom; and all the Edomites became David’s servants. Thus the LORD preserved David whithersoever he went." reference="1 Chronicles 18:13" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>💡 The refrain returns exactly as it did in verse 6. Two different enemies, two identical sentences crediting the same source.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The King Who Executed Judgment, and the Men Who Ran the Kingdom (verses 14 to 17)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With the wars finished, the chapter steps back from the battlefield to describe the kingdom all of this built.</p>
        </div>
        <VerseQuote text="So David reigned over all Israel, and executed judgment and justice among all his people." reference="1 Chronicles 18:14" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Winning wars and governing well are not the same skill, and this chapter
            will not let you assume the first one proves the second.</strong> This single sentence
            is the only description of David&apos;s actual rule over his own people in the whole
            chapter, and it is not about territory. It is about justice.
          </p>
          <p>The closing verses name the men this kind of reign actually required.</p>
        </div>
        <VerseQuote text="And Joab the son of Zeruiah was over the host; and Jehoshaphat the son of Ahilud, recorder." reference="1 Chronicles 18:15" />
        <VerseQuote text="And Zadok the son of Ahitub, and Abimelech the son of Abiathar, were the priests; and Shavsha was scribe;" reference="1 Chronicles 18:16" />
        <VerseQuote text="And Benaiah the son of Jehoiada was over the Cherethites and the Pelethites; and the sons of David were chief about the king." reference="1 Chronicles 18:17" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The Cherethites and Pelethites were foreign troops, likely of Philistine or Aegean
            background, who answered to David personally rather than to the national army under
            Joab. A general, a record keeper, two priests, a scribe, a commander of the
            king&apos;s own guard, and David&apos;s own sons gathered close around him. That is
            what administering &quot;judgment and justice&quot; actually took: a government, not
            just a crown.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Chronicles 18 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does 1 Chronicles 18:4 say David captured seven thousand horsemen, when
            2 Samuel 8:4 says seven hundred?</strong> What the text says: verse 4 states a
            thousand chariots, seven thousand horsemen, and twenty thousand footmen. 2 Samuel 8:4
            records the same victory as a thousand chariots, seven hundred horsemen, and twenty
            thousand footmen. How this is read: the two totals cannot both be the exact figure
            copied from the same original record. Numbers are exactly the kind of detail most
            vulnerable to a difference somewhere across centuries of hand copied manuscripts, and
            several other numbers vary between Samuel, Kings, and Chronicles the same way. The
            outcome of the battle, an overwhelming defeat for Hadarezer, is not in question
            either way.
          </p>
          <p>
            <strong>Why does 2 Samuel 8:13 call the slain &quot;Syrians&quot; in the Valley of
            Salt, when 1 Chronicles 18:12 says Edomites and credits Abishai instead of
            David?</strong> What the text says: verse 12 states Abishai killed eighteen thousand
            Edomites in the Valley of Salt. 2 Samuel 8:13 describes an eighteen thousand count
            from that same location but calls them Syrians and credits David directly. How this
            is read: every other mention of the Valley of Salt in Scripture ties it to Edom, and
            the Hebrew words behind &quot;Edom&quot; and &quot;Syria&quot; look close enough in
            the old script that most readers treat 2 Samuel&apos;s wording here as a copying mix
            up rather than a second nation. As for who gets the credit, ancient battle reports
            regularly named different levels of command for the same campaign: the king over the
            whole war, the field general who actually led that specific fight. Chronicles simply
            names the man who swung the sword.
          </p>
          <p>
            <strong>Why did David cripple nearly all of Hadarezer&apos;s captured horses instead
            of keeping them for his own army?</strong> What the text says: verse 4 states plainly
            that David houghed, meaning hamstrung, all the chariot horses except enough for a
            hundred chariots. How this is read: Deuteronomy 17:16 commands any king of Israel not
            to multiply horses for himself. A captured herd this large was exactly the kind of
            opportunity that command anticipated, and disabling the horses rather than absorbing
            them into his own cavalry reads as David actually keeping a specific law instead of
            simply enjoying a windfall.
          </p>
          <p>
            <strong>Why does Chronicles skip the harsh detail in 2 Samuel 8:2 about how Moab was
            defeated?</strong> What the text says: 1 Chronicles 18:2 states only that Moab became
            David&apos;s servants and brought gifts. 2 Samuel 8:2 adds that David made them lie
            down and measured them with a line, killing two of every three. How this is read:
            Chronicles consistently shortens or leaves out violent details that Samuel and Kings
            include. Written generations later for a community rebuilding after exile, it keeps
            the outcome, Moab brought under Israel&apos;s rule, and leaves out the method used to
            get there.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Chronicles 18
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Chronicles 18:6</h3>
        <VerseQuote text="Then David put garrisons in Syriadamascus; and the Syrians became David’s servants, and brought gifts. Thus the LORD preserved David whithersoever he went." reference="1 Chronicles 18:6" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The refrain the whole chapter circles back to. Chronicles will not let one victory look
          like it belonged to David alone.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Chronicles 18:4</h3>
        <VerseQuote
          text="And David took from him a thousand chariots, and seven thousand horsemen, and twenty thousand footmen: David also houghed all the chariot horses, but reserved of them an hundred chariots."
          reference="1 Chronicles 18:4"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king disabling the very weapon a captured herd of horses could have given him, because
          a much older command said not to multiply them for himself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Chronicles 18:8</h3>
        <VerseQuote
          text="Likewise from Tibhath, and from Chun, cities of Hadarezer, brought David very much brass, wherewith Solomon made the brasen sea, and the pillars, and the vessels of brass."
          reference="1 Chronicles 18:8"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Bronze won in a war David fought, turned into a temple David never got to build. The
          verse quietly connects two generations of obedience.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Chronicles 18:11</h3>
        <VerseQuote
          text="Them also king David dedicated unto the LORD, with the silver and the gold that he brought from all these nations; from Edom, and from Moab, and from the children of Ammon, and from the Philistines, and from Amalek."
          reference="1 Chronicles 18:11"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Five enemies named in one breath, and every bit of their wealth sent to the same place.
          This is the sentence the entire chapter has been building toward.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Chronicles 18:14</h3>
        <VerseQuote text="So David reigned over all Israel, and executed judgment and justice among all his people." reference="1 Chronicles 18:14" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          After thirteen verses of foreign wars, the chapter&apos;s only line about David&apos;s
          own people is about fairness, not conquest.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Chronicles 18
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 1 Chronicles 18 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It summarizes five of David&apos;s military victories, over the Philistines, Moab,
          Zobah, Damascus, and Edom, then lists the officials who governed Israel once those wars
          were won. Every valuable item David captures in the chapter gets dedicated to the LORD
          rather than kept for himself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Hadarezer?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He was the king of Zobah, an Aramean kingdom whose army David defeated as it pushed
          toward the Euphrates. His defeat also draws in two more conflicts in this chapter: the
          Syrians of Damascus who came to help him, and Tou of Hamath, who had his own old
          grievance against him.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did David hough, or hamstring, the captured horses?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 4 says he disabled nearly every chariot horse he captured, keeping only enough for
          a hundred chariots. Deuteronomy 17:16 commanded any king of Israel not to multiply
          horses for himself, and this reads as David actually obeying that command instead of
          simply absorbing a windfall into his own army.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;the LORD preserved David whithersoever he went&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          This exact sentence closes two separate victories in the chapter, verses 6 and 13. It
          credits David&apos;s survival and success in every campaign to God&apos;s protection,
          not to David&apos;s own skill as a general.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why do the numbers in 1 Chronicles 18 not match 2 Samuel 8?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The clearest example is verse 4, which gives seven thousand captured horsemen where
          2 Samuel 8:4 gives seven hundred. Numbers are the detail most likely to shift across
          centuries of copied manuscripts, and several other totals vary between Samuel, Kings,
          and Chronicles in similar ways without changing what actually happened.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did David dedicate the plunder instead of keeping it?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 11 names gold and silver from five separate nations, all dedicated to the LORD.
          The bronze mentioned in verse 8 goes even further: Chronicles says directly that Solomon
          later used it to build the bronze Sea, the temple pillars, and its bronze vessels.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who were the Cherethites and Pelethites?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 17 places them under Benaiah&apos;s command as a unit distinct from Joab&apos;s
          national army. Most readers identify them as foreign troops, likely of Philistine or
          Aegean background, serving as a guard loyal directly to David.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who actually killed the eighteen thousand Edomites in the Valley of Salt?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 12 credits Abishai, Joab&apos;s brother, by name. The parallel passage in 2 Samuel
          8:13 credits David for the same victory, which fits how ancient records regularly named
          different levels of command, the king over the campaign, the general who led the actual
          battle, for a single result.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Chronicles 18 is what it looks like when a promise starts paying out immediately instead of years later.</p>
          <p>
            📌 <strong>God said He would subdue David&apos;s enemies in chapter 17, and chapter 18
            is that sentence happening in real time.</strong> Five wars, five wins, with no gap
            between the promise and the proof.
          </p>
          <p>
            📌 <strong>Every valuable thing that passed through David&apos;s hands in this
            chapter went somewhere other than his own house.</strong> Gold shields, silver,
            bronze, even a captured herd of warhorses. He kept almost none of it for himself.
          </p>
          <p>
            You are probably not winning military campaigns this week. But you have likely had a
            win recently, at work, in your own health, in a relationship repaired, and had to
            decide what to do with it.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Think back over your last few wins and ask where the credit and the benefit actually
            went. David had a whole kingdom&apos;s worth of reasons to keep what he won. He
            dedicated it instead.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
