import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-chronicles-20-explained", {
  title: "1 Chronicles 20 Explained: The Chapter That Skips a Year",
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

export default function OneChroniclesTwentyExplainedPage() {
  return (
    <BlogPostShell
      slug="1-chronicles-20-explained"
      title={<>📖 1 Chronicles 20 Explained: The Chapter That Skips a Year</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A whole year of David&apos;s life gets eight verses. Three of them are about giants.</p>
            <p>
              <strong>1 Chronicles 20 explained</strong> is the shortest, strangest chapter in the
              David story so far. A siege starts and finishes in one sentence. A crown gets weighed.
              A conquered city&apos;s people get a fate the text states but never fully explains. Then,
              with no warning at all, the chapter spends its second half on three different giants
              from Gath, one of them with twelve fingers and twelve toes.
            </p>
            <p>Maybe you have read this chapter and wondered why it feels so rushed.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does David stay home while his own army goes to war?</li>
            <li>❓ What actually happened to the people of Rabbah?</li>
            <li>❓ Did Elhanan really kill Goliath, or someone else entirely?</li>
            <li>❓ And why does the Bible keep running into giants in the same one city?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>1 Chronicles 20 is short because Chronicles chose to make it short. What
              it leaves out says almost as much as what it includes.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the siege Joab finishes without
              David, the crown and the spoil, the hard sentence passed on Rabbah&apos;s people, and the
              three battles against giants that close out the chapter one name at a time.
            </p>
            <p>Eight verses, and at least three things worth slowing down for.</p>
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
            <ArticleLink href="/blog/1-chronicles-19-explained">1 Chronicles 19</ArticleLink>{" "}
            ended with two wars closing in one verse. Ammon had insulted David&apos;s envoys of comfort,
            hired Syrian mercenaries it could not really afford, and watched Joab and then David
            himself finish both the Syrians and Hadarezer&apos;s last holdouts for good. The chapter
            closed with Syria refusing to help Ammon ever again.
          </p>
          <p>
            📌 <strong>1 Chronicles 20 opens on the one piece of that war Chronicles had not
            closed yet: Ammon&apos;s own capital.</strong> Rabbah never surrendered in chapter 19. It
            just got left standing while the bigger armies were dealt with first. This chapter
            finally goes back to finish it, then keeps going well past the point most readers would
            expect the Ammon story to end.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Chronicles 20 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Siege David Did Not Lead (verse 1)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens on a calendar note most readers skim right past.</p>
        </div>
        <VerseQuote
          text="And it came to pass, that after the year was expired, at the time that kings go out to battle, Joab led forth the power of the army, and wasted the country of the children of Ammon, and came and besieged Rabbah. But David tarried at Jerusalem. And Joab smote Rabbah, and destroyed it."
          reference="1 Chronicles 20:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Ancient Near Eastern armies did not fight year round.</strong> Campaign
            season opened after the spring rains, when roads dried out and fields no longer needed
            tending. &quot;The time that kings go out to battle&quot; is simply when wars normally
            started, not a special occasion.
          </p>
          <p>
            📌 <strong>One sentence in this verse is the most important sentence in the whole
            chapter: &quot;But David tarried at Jerusalem.&quot;</strong> Chronicles states it and
            moves on immediately to a finished siege, as if nothing else happened while Joab was
            away. That is worth sitting with before moving to verse 2.
          </p>
          <p>
            ⚠️ Rabbah was Ammon&apos;s capital, a fortified city east of the Jordan that had avoided a
            direct siege through two whole chapters of war. This verse compresses what was likely
            a long, difficult siege into a single clause: Joab arrived, and Joab destroyed it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. A Crown Too Heavy for an Ordinary Head (verse 2)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Once the city falls, the chapter pauses on a single object.</p>
        </div>
        <VerseQuote
          text="And David took the crown of their king from off his head, and found it to weigh a talent of gold, and there were precious stones in it; and it was set upon David's head: and he brought also exceeding much spoil out of the city."
          reference="1 Chronicles 20:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 A talent of gold ran somewhere around seventy five pounds. No human neck wears that
            weight for long. Most readers take this to mean the crown hung suspended over the
            throne, or carried a separate ornamental stone that got detached and set on David&apos;s
            head instead of the whole mass of gold. Scripture does not spell out which, so either
            stays a reasonable guess rather than a stated fact.
          </p>
          <p>
            📌 <strong>What the verse is certain about is the size of the statement.</strong> A
            king&apos;s own crown, however it was actually worn, now belongs to David. Rabbah&apos;s defeat
            is not just military. It is total, down to the one object that symbolized its king&apos;s
            authority.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. What Happened to the People of Rabbah (verse 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The next verse is the hardest one in the chapter, and the shortest on explanation.</p>
        </div>
        <VerseQuote
          text="And he brought out the people that were in it, and cut them with saws, and with harrows of iron, and with axes. Even so dealt David with all the cities of the children of Ammon. And David and all the people returned to Jerusalem."
          reference="1 Chronicles 20:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>This single verse is read two different ways, and the text itself does not
            settle which one is right.</strong> The plain words describe saws, iron harrows, and
            axes being used directly on the captured people, a brutal form of execution. Some
            Bible teachers read it exactly that way, as the harsh reality of ancient Near Eastern
            warfare against a city that had humiliated Israel&apos;s envoys and then funded a war to
            avoid paying for it.
          </p>
          <p>
            Other Bible teachers read the same Hebrew sentence differently, as David putting
            Rabbah&apos;s people to forced labor using saws, iron picks, and axes, the tools themselves
            becoming the work assigned rather than the weapon used against them. Several modern
            translations follow this second reading. Both readings agree on the plain outcome:
            total, humiliating defeat with no room left for Ammon to recover its old strength. What
            the text does not give you is enough grammar to be certain which of the two actually
            happened.
          </p>
          <p>
            📌 <strong>Say both honestly instead of picking the harsher one just because it sounds
            more dramatic, or the gentler one because it sits easier.</strong> This is a place
            where &quot;scholars disagree&quot; is genuinely true, and pretending otherwise in
            either direction would be dishonest to the text.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Two Giants Fall, One at Gezer and One Nearby (verses 4 and 5)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Ammon&apos;s war is over by verse 3. The chapter does not end there. It turns, without any
            transition, to an entirely different enemy.
          </p>
        </div>
        <VerseQuote
          text="And it came to pass after this, that there arose war at Gezer with the Philistines; at which time Sibbechai the Hushathite slew Sippai, that was of the children of the giant: and they were subdued."
          reference="1 Chronicles 20:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Gezer sat on Israel&apos;s western border, a long running flashpoint with the{" "}
            <ArticleLink href="/blog/1-samuel-17-explained">Philistines</ArticleLink>.
            &quot;Of the children of the giant&quot; marks Sippai as part of a specific line of
            unusually large fighters tied to Gath, not simply a tall soldier. Sibbechai, one of
            David&apos;s lesser known mighty men, is the one credited with ending him.
          </p>
          <p>The next verse names a second fallen giant, and a far more famous family connection.</p>
        </div>
        <VerseQuote
          text="And there was war again with the Philistines; and Elhanan the son of Jair slew Lahmi the brother of Goliath the Gittite, whose spear staff was like a weaver's beam."
          reference="1 Chronicles 20:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Lahmi&apos;s spear is described with the exact same comparison used for
            Goliath&apos;s own spear back in 1 Samuel 17: a staff like a weaver&apos;s beam.</strong> That
            detail is not a coincidence. It is the text underlining that this giant came from the
            same frightening family as the one David faced as a boy.
          </p>
          <p>
            💡 Giant sized weapons kept showing up in this one Philistine city generation after
            generation. Gath was not producing one unusual man. It was producing a pattern Israel
            kept having to fight through.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Giant With Twelve Fingers and Twelve Toes (verses 6 and 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The third and strangest giant gets the most physical description of the three.</p>
        </div>
        <VerseQuote
          text="And yet again there was war at Gath, where was a man of great stature, whose fingers and toes were four and twenty, six on each hand, and six on each foot and he also was the son of the giant."
          reference="1 Chronicles 20:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Twenty four digits total, six fingers on each hand and six toes on each foot. This
            is the only place in this chapter where the text describes a physical trait rather than
            just a size or a weapon. Readers have proposed everything from an inherited condition
            to simple exaggeration for effect, but Scripture states the number plainly and moves on
            without comment either way.
          </p>
          <p>Whatever drew attention to this man first, his end comes from an unexpected source.</p>
        </div>
        <VerseQuote
          text="But when he defied Israel, Jonathan the son of Shimea David's brother slew him."
          reference="1 Chronicles 20:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This Jonathan is not Saul&apos;s son.</strong> He is David&apos;s own nephew, son of
            David&apos;s brother Shimea. Three different giants fall in this short passage, and not one
            of them falls to David personally. A nephew, a lesser known mighty man, and a soldier
            named Elhanan each take their turn instead.
          </p>
          <p>
            That detail matters for how the final giant fight in David&apos;s story is often retold.
            Twenty years earlier David faced Goliath alone as a boy with no armor. By this point in
            his life, the king does not need to fight these battles himself. He has built an army
            full of men who can finish what he started.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. One Family, Counted and Closed (verse 8)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter ends the way a ledger closes, not the way a battle scene usually does.</p>
        </div>
        <VerseQuote
          text="These were born unto the giant in Gath; and they fell by the hand of David, and by the hand of his servants."
          reference="1 Chronicles 20:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;The giant&quot; here reads less like a plain description and more like the
            name of one specific ancestor, the father of this entire line of oversized fighters
            from Gath. Some Bible teachers connect this family to the Rephaim, an ancient people
            remembered elsewhere in Scripture for unusual size, the same general background{" "}
            <ArticleLink href="/blog/genesis-6-explained">Genesis 6</ArticleLink> and later
            conquest accounts touch on.
          </p>
          <p>
            📌 <strong>&quot;By the hand of David, and by the hand of his servants&quot; is the
            chapter&apos;s own summary of itself.</strong> David gets the credit for the whole campaign,
            even though the text just finished telling you that Sibbechai, Elhanan, and Jonathan
            did the actual killing. A king&apos;s reputation and his men&apos;s courage are treated as one
            and the same thing here, the same pattern already seen with Abishai&apos;s credited victory
            one chapter earlier.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Chronicles 20 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does this chapter never mention David and Bathsheba, when 2 Samuel opens
            the exact same siege with nearly identical wording?</strong> What the text says: verse
            1 reports the siege of Rabbah with David staying behind in Jerusalem, then moves
            straight to its outcome. How this is read: 2 Samuel 11:1 opens with almost the same
            sentence, the same season, the same army sent out under Joab, the same king staying
            home, and then spends the rest of that chapter and the next on David&apos;s affair with
            Bathsheba and the death of Uriah. Chronicles was written generations later for a
            community that needed to see David&apos;s reign as the foundation of its worship and its
            hope for a future king from his line. Leaving out his worst failure, the same pattern
            already seen when{" "}
            <ArticleLink href="/blog/1-chronicles-18-explained">1 Chronicles 18</ArticleLink>{" "}
            skipped how Moab was actually defeated, keeps the focus on the promise rather than the
            scandal. The missing year is not a secret. It is simply a story Chronicles chooses not
            to retell here.
          </p>
          <VerseQuote
            text="And it came to pass, after the year was expired, at the time when kings go forth to battle, that David sent Joab, and his servants with him, and all Israel; and they destroyed the children of Ammon, and besieged Rabbah. But David tarried still at Jerusalem."
            reference="2 Samuel 11:1"
          />
          <p>
            <strong>Does 1 Chronicles 20:3 describe David executing Rabbah&apos;s people, or putting
            them to forced labor?</strong> What the text says: the Hebrew sentence behind
            &quot;cut them with saws, and with harrows of iron, and with axes&quot; can be read
            either way, and the KJV follows the harsher reading. How this is read: some Bible
            teachers take the verse at its most literal, a brutal punishment for a city that had
            financed a war against Israel. Others, including several modern translations, read the
            same construction as David assigning the captured population to labor using those
            tools, not using the tools against them. Scripture does not give enough grammatical
            detail here to settle which reading is certainly correct, and honest teaching says so
            rather than picking one side with more confidence than the text itself allows.
          </p>
          <p>
            <strong>Did Elhanan kill Goliath, or Goliath&apos;s brother?</strong> What the text says:
            verse 5 names Elhanan&apos;s opponent specifically as Lahmi, the brother of Goliath the
            Gittite. How this is read: this detail exists because a very similar verse in 2 Samuel
            21:19 has caused real debate among scholars over the centuries, since in its underlying
            Hebrew wording that passage is harder to read cleanly as referring to Goliath&apos;s
            brother rather than to Goliath himself. 1 Chronicles 20:5 is the verse that supplies
            the clearest, least disputed version of the event: Elhanan&apos;s kill is a separate
            giant from Gath&apos;s &quot;brother of Goliath&quot; line, not a retelling of{" "}
            <ArticleLink href="/blog/1-samuel-17-explained">David&apos;s own famous fight</ArticleLink>{" "}
            from decades earlier. Both passages agree on the main point: it is Elhanan, not David,
            credited with this specific kill.
          </p>
          <p>
            <strong>Who or what is &quot;the giant&quot; named three times in this chapter?</strong>{" "}
            What the text says: verses 4, 6, and 8 each call these men descendants of &quot;the
            giant,&quot; using the same Hebrew word rendered elsewhere in Scripture as a people
            group&apos;s name rather than a simple description of height. How this is read: many
            readers take &quot;the giant&quot; here as a specific ancestor or a title for the
            founder of this one family line in Gath, connected to the wider group Scripture
            elsewhere calls the Rephaim. The parallel account in{" "}
            <ArticleLink href="/blog/2-samuel-21-explained">2 Samuel 21</ArticleLink> names four
            such men from this same family in Gath, which this chapter trims down to three.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Chronicles 20
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Chronicles 20:1</h3>
        <VerseQuote
          text="And it came to pass, that after the year was expired, at the time that kings go out to battle, Joab led forth the power of the army, and wasted the country of the children of Ammon, and came and besieged Rabbah. But David tarried at Jerusalem. And Joab smote Rabbah, and destroyed it."
          reference="1 Chronicles 20:1"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that quietly covers for David&apos;s worst year without ever naming what filled it.
          Four sentences, and the whole affair with Bathsheba stays unmentioned.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Chronicles 20:3</h3>
        <VerseQuote
          text="And he brought out the people that were in it, and cut them with saws, and with harrows of iron, and with axes. Even so dealt David with all the cities of the children of Ammon. And David and all the people returned to Jerusalem."
          reference="1 Chronicles 20:3"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The hardest verse in the chapter, and one honest teaching should not flatten into a single
          certain meaning that the Hebrew itself does not settle.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Chronicles 20:5</h3>
        <VerseQuote
          text="And there was war again with the Philistines; and Elhanan the son of Jair slew Lahmi the brother of Goliath the Gittite, whose spear staff was like a weaver's beam."
          reference="1 Chronicles 20:5"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A second giant falls to a second spear exactly like Goliath&apos;s own, from the same Gath
          family David&apos;s famous fight never fully finished off.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Chronicles 20:8</h3>
        <VerseQuote
          text="These were born unto the giant in Gath; and they fell by the hand of David, and by the hand of his servants."
          reference="1 Chronicles 20:8"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king who did not personally swing any of these three killing blows still gets the
          credit, because his servants&apos; courage was never separate from his own reign.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Chronicles 20
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 1 Chronicles 20 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Joab finally captures Rabbah, Ammon&apos;s capital, while David stays in Jerusalem, and David
          takes the defeated king&apos;s crown. The second half of the chapter shifts entirely to three
          separate battles against giant sized Philistine warriors from Gath, each one killed by a
          different soldier in David&apos;s army.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why doesn&apos;t 1 Chronicles 20 mention David and Bathsheba?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 1 opens with almost the exact same sentence that begins 2 Samuel 11, the chapter
          where David&apos;s affair with Bathsheba and the death of Uriah actually happen. Chronicles
          consistently narrates David&apos;s victories and leaves out his worst failures, the same
          pattern already seen in how it handled Moab and the Edomite war in earlier chapters.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What does it mean that David tarried at Jerusalem?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It simply states that David did not personally lead this particular campaign. In this
          chapter&apos;s own account that choice is never criticized, but readers who know the fuller
          story from 2 Samuel recognize the same sentence as the opening line of David&apos;s darkest
          year.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Did David execute the people of Rabbah or put them to work?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 3 can genuinely be read either way. Some Bible teachers take &quot;cut them with
          saws, and with harrows of iron, and with axes&quot; as a literal execution. Others,
          including several modern translations, read it as forced labor using those same tools.
          The underlying Hebrew does not settle the question on its own.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Elhanan really kill Goliath?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Not according to this chapter. Verse 5 names his opponent as Lahmi, the brother of
          Goliath, a separate giant from the same family in Gath. A similarly worded verse in 2
          Samuel 21:19 has caused debate over the centuries, but 1 Chronicles 20:5 states plainly
          that it is Goliath&apos;s brother, not Goliath himself, that Elhanan kills.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Who was the giant with twelve fingers and twelve toes?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 6 describes an unnamed man of great size at Gath with six fingers on each hand and
          six toes on each foot, twenty four digits total. Scripture states the detail without
          explaining its cause, and Jonathan, David&apos;s nephew, is the one who kills him in verse 7.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does Gath keep producing giants in the Bible?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 4, 6, and 8 all trace these fighters back to one family line, &quot;the giant&quot;
          in Gath, likely connected to the Rephaim Scripture mentions elsewhere. This was not one
          unusual man. It was a recognized, ongoing threat Israel&apos;s soldiers faced across more than
          one generation.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does David get credit for battles he did not personally fight?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 8 closes the chapter by crediting the giants&apos; deaths to &quot;the hand of David,
          and the hand of his servants&quot; together, even though Sibbechai, Elhanan, and Jonathan
          did the actual killing. Chronicles treats a king&apos;s reign and his army&apos;s courage as one
          combined account rather than separating the credit.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Chronicles 20 is short on purpose, and what it leaves out is as instructive as what it keeps.</p>
          <p>
            📌 <strong>Chronicles tells the truth selectively, not dishonestly.</strong> Verse 1
            covers the same year 2 Samuel spends several chapters on, choosing to show David&apos;s
            victories without retelling his worst failure. Knowing that is part of reading this
            book well.
          </p>
          <p>
            📌 <strong>David&apos;s giants fell to other men&apos;s hands, not his own, and the chapter is
            fine with that.</strong> Sibbechai, Elhanan, and Jonathan each finish a fight David
            started as a boy against the first giant from this same city. A good king&apos;s legacy is
            not only what he personally does. It is also who he trains and trusts to finish it.
          </p>
          <p>
            You are probably not facing a literal giant this week. But you likely have a hard verse
            or a hard year you would rather skip past the way this chapter skips past Rabbah&apos;s
            fate.
          </p>
          <p>So here is your one next step.</p>
          <p>
            The next time you hit a verse that will not resolve into one neat answer, say so
            honestly instead of forcing a certainty the text does not give you. Verse 3 of this
            chapter is proof that the Bible can hold a hard, unresolved detail without losing its
            trustworthiness.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
