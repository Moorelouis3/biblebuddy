import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-chronicles-14-explained", {
  title: "1 Chronicles 14 Explained: Houses, Sons, and Two Battles Won",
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

export default function OneChroniclesFourteenExplainedPage() {
  return (
    <BlogPostShell
      slug="1-chronicles-14-explained"
      title={<>📖 1 Chronicles 14 Explained: Houses, Sons, and Two Battles Won</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A man dies for touching the ark in one chapter. A king builds a palace and wins two wars in the next.</p>
            <p>
              <strong>1 Chronicles 14 explained</strong> is the chapter Chronicles drops in right
              after David&apos;s worst day as king, and it does not read like a chapter that comes
              after a tragedy. Hiram of Tyre sends cedar and craftsmen. David&apos;s family grows by
              thirteen names. The Philistines attack twice, and twice David asks God first instead
              of guessing.
            </p>
            <p>Maybe that order feels strange to you.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does blessing show up right after Uzza&apos;s death instead of more judgment?</li>
            <li>❓ Did David sin by taking more wives, the way he later clearly sinned with Bathsheba?</li>
            <li>❓ Why does this chapter actually happen years before the ark story around it?</li>
            <li>❓ And why does David ask God the exact same question twice, and get two different answers?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>1 Chronicles 14 is the chapter where David starts doing the one thing he
              forgot to do in chapter 13: ask God first.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the alliance with Hiram, the
              growing household in Jerusalem, the first battle won by a direct yes from God, and the
              second battle won by a completely different plan God gave him the next time the enemy
              showed up.
            </p>
            <p>Two battles. Two answers from God. Neither one repeats the other.</p>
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
            <ArticleLink href="/blog/1-chronicles-13-explained">1 Chronicles 13</ArticleLink> ended
            in grief. David and the whole nation tried to bring the ark to Jerusalem on a new cart,
            Uzza reached out to steady it when the oxen stumbled, and God struck him dead on the
            spot for touching what no hand was ever permitted to touch. David left the ark at
            Obededom&apos;s house for three months, too afraid of what he did not yet understand to
            bring it any closer.
          </p>
          <p>
            📌 <strong>Chronicles does not let that grief sit alone for long.</strong> This chapter
            opens with a foreign king sending gifts, not a continued account of judgment. Readers who
            expect the story to stay heavy are meant to notice that it does not. The same God who
            struck Uzza down is, in the very next chapter, building David a house, growing his
            family, and handing him victory after victory.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Chronicles 14 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Hiram&apos;s Alliance and a House Fit for a King (verses 1 and 2)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with help arriving from outside Israel entirely.</p>
        </div>
        <VerseQuote
          text="Now Hiram king of Tyre sent messengers to David, and timber of cedars, with masons and carpenters, to build him an house."
          reference="1 Chronicles 14:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Tyre was a Phoenician city on the coast north of Israel, known across the ancient
            world for cedar timber cut from the mountains of Lebanon and for skilled builders. Hiram
            did not just send a gift. He sent the exact resources, wood and workers, that David had
            no way to produce on his own.
          </p>
        </div>
        <VerseQuote
          text="And David perceived that the LORD had confirmed him king over Israel, for his kingdom was lifted up on high, because of his people Israel."
          reference="1 Chronicles 14:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice what David credits for a foreign king&apos;s goodwill.</strong> He does
            not read Hiram&apos;s gift as proof of his own reputation or diplomacy. He reads it as
            confirmation that the LORD had set him up as king. A palace built from Phoenician cedar
            becomes, in David&apos;s own mind, evidence of God&apos;s hand rather than evidence of his
            own success.
          </p>
          <p>
            This same Hiram, or a descendant who kept his name and his kingdom&apos;s goodwill
            toward David&apos;s house, would later send cedar again for an even larger project under
            Solomon.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. More Wives, More Sons, and Thirteen Names Worth Keeping (verses 3 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>From a house of cedar, the chapter moves straight to the household living inside it.</p>
        </div>
        <VerseQuote
          text="And David took more wives at Jerusalem: and David begat more sons and daughters."
          reference="1 Chronicles 14:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Chronicles states this without comment, the same way it later states David&apos;s
            other decisions without comment. The word &quot;more&quot; matters. David already had
            wives and sons from his years at Hebron, listed earlier in{" "}
            <ArticleLink href="/blog/1-chronicles-3-explained">1 Chronicles 3</ArticleLink>. This
            verse adds to that number rather than starting it.
          </p>
          <p>The chapter then names the sons born in Jerusalem, one after another.</p>
        </div>
        <VerseQuote
          text="Now these are the names of his children which he had in Jerusalem; Shammua, and Shobab, Nathan, and Solomon,"
          reference="1 Chronicles 14:4"
        />
        <VerseQuote
          text="And Ibhar, and Elishua, and Elpalet, And Nogah, and Nepheg, and Japhia, And Elishama, and Beeliada, and Eliphalet."
          reference="1 Chronicles 14:5 to 7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Thirteen sons, named one by one, the fourth of them Solomon, the son who would
            eventually sit on this throne. Chronicles already gave a version of this list in
            chapter 3, and will not let a king&apos;s family be summarized as a headcount any more
            than it let David&apos;s soldiers be summarized as one in the chapters before this.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. The First Battle: Inquiring of God Before Acting (verses 8 to 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>A growing household gets the attention of an old enemy.</p>
        </div>
        <VerseQuote
          text="And when the Philistines heard that David was anointed king over all Israel, all the Philistines went up to seek David. And David heard of it, and went out against them."
          reference="1 Chronicles 14:8"
        />
        <VerseQuote
          text="And the Philistines came and spread themselves in the valley of Rephaim."
          reference="1 Chronicles 14:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The valley of Rephaim sat just southwest of Jerusalem, close enough that a Philistine
            army camped there was camped at David&apos;s doorstep. This was not a distant border
            skirmish. It was a direct challenge to the kingdom Hiram had just called confirmed.
          </p>
          <p>Here is the verse the whole chapter turns on.</p>
        </div>
        <VerseQuote
          text="And David enquired of God, saying, Shall I go up against the Philistines? And wilt thou deliver them into mine hand? And the LORD said unto him, Go up; for I will deliver them into thine hand."
          reference="1 Chronicles 14:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>David asks before he marches. He does not assume the answer, even with an
            army already gathered and ready.</strong> Chapter 13 opened with a congregation agreeing
            a plan was right in their own eyes, with no one asking God how the ark should actually
            be carried. This chapter opens the opposite way, with a direct question asked and a
            direct answer given before a single step is taken.
          </p>
        </div>
        <VerseQuote
          text="So they came up to Baalperazim; and David smote them there. Then David said, God hath broken in upon mine enemies by mine hand like the breaking forth of waters: therefore they called the name of that place Baalperazim."
          reference="1 Chronicles 14:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Baalperazim means something close to &quot;the place of breaking through.&quot; David
            names the battlefield after what God did there, the same instinct that named a different
            threshingfloor Perezuzza for an entirely different kind of breach one chapter earlier.
            Chronicles keeps marking the land with the names of what happened on it.
          </p>
        </div>
        <VerseQuote
          text="And when they had left their gods there, David gave a commandment, and they were burned with fire."
          reference="1 Chronicles 14:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ The fleeing Philistines left their idols behind on the battlefield, and David has
            them burned rather than kept as trophies or melted down for their silver and gold. That
            matches a command given generations earlier in the law, to burn the carved images of the
            nations rather than be tempted by the metal covering them. A king who had just failed to
            follow God&apos;s instructions about the ark in the chapter before this one follows them
            exactly here.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Second Battle: A Different Plan for a Different Day (verses 13 to 17)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The Philistines do not stay beaten for long.</p>
        </div>
        <VerseQuote
          text="And the Philistines yet again spread themselves abroad in the valley."
          reference="1 Chronicles 14:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Same enemy, same valley, same king facing them. It would be easy for David to assume
            the first plan simply works and run it again. He does not assume that. He asks again.
          </p>
        </div>
        <VerseQuote
          text="Therefore David enquired again of God; and God said unto him, Go not up after them; turn away from them, and come upon them over against the mulberry trees."
          reference="1 Chronicles 14:14"
        />
        <VerseQuote
          text="And it shall be, when thou shalt hear a sound of going in the tops of the mulberry trees, that then thou shalt go out to battle: for God is gone forth before thee to smite the host of the Philistines."
          reference="1 Chronicles 14:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>God gives David a completely different instruction the second time.</strong>{" "}
            No direct charge this time. A flanking move, a wait, and a sign in the treetops that God
            had already gone ahead of him. The Hebrew name behind &quot;mulberry trees&quot; is
            uncertain, and different translations render it balsam or another kind of tree
            altogether. What is certain is the pattern: God does not hand David a formula to reuse.
            He hands him a new answer for a new moment.
          </p>
        </div>
        <VerseQuote
          text="David therefore did as God commanded him: and they smote the host of the Philistines from Gibeon even to Gazer."
          reference="1 Chronicles 14:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 David does exactly what he is told, a second time, with a plan that looked nothing
            like the first one. Obedience here is not about finding a winning method and sticking to
            it. It is about listening again every time, even to a king who has already won once this
            chapter.
          </p>
        </div>
        <VerseQuote
          text="And the fame of David went out into all lands; and the LORD brought the fear of him upon all nations."
          reference="1 Chronicles 14:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The chapter closes the same way it opened, crediting God rather than David. Hiram&apos;s
            goodwill in verse 2 was something David read as God confirming him. David&apos;s fame in
            verse 17 is something Chronicles states plainly came from the LORD, not from two
            battlefield wins alone.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Chronicles 14 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does this chapter happen out of order, sitting between the two ark
            chapters?</strong> What the text says: Chronicles places Hiram&apos;s gift, David&apos;s
            growing family, and both Philistine battles between the failed attempt to move the ark
            in chapter 13 and the successful one in chapter 15, even though{" "}
            <ArticleLink href="/blog/2-samuel-5-explained">2 Samuel 5</ArticleLink> records this same
            material as happening earlier, before the ark was even sent for. How this is read: Chronicles
            often arranges material by theme rather than strict timeline. Placing a chapter about
            blessing and obedience between a chapter about failure and a chapter about success lets
            the order make a point: God&apos;s favor toward David never actually stopped, even in the
            three months the ark sat at Obededom&apos;s house.
          </p>
          <p>
            <strong>Did David sin by taking more wives in verse 3?</strong> What the text says: it
            states the fact without any comment, positive or negative, the same flat tone used for
            most of David&apos;s family details in Chronicles. How this is read: the law given through
            Moses had already warned a king against multiplying wives, and Scripture elsewhere shows
            David&apos;s marriages creating real family conflict later in his reign. Chronicles does
            not excuse the practice here, but it also does not single this verse out the way it
            clearly condemns David&apos;s later sin with Bathsheba, a sin this book does not even
            mention.
          </p>
          <p>
            <strong>Why do the lists of David&apos;s sons in 1 Chronicles 3, this chapter, and
            2 Samuel 5 not match each other exactly?</strong> What the text says: all three name
            thirteen or so sons born in Jerusalem, with the same core group, Shammua, Shobab,
            Nathan, and Solomon leading each list, but with small differences further down, a name
            like Elishua here against Elishama there, and 2 Samuel 5 naming only eleven where
            Chronicles names thirteen. How this is read: this is a well known small variation most
            readers attribute to how names were copied and spelled across centuries of
            transmission, not three different sets of sons. The core list, and Solomon&apos;s place
            in it, stays consistent everywhere it appears.
          </p>
          <p>
            <strong>Why did God tell David to attack directly the first time and to flank and wait
            the second time, against the same enemy in the same place?</strong> What the text says:
            verse 10 records a direct yes to a direct question. Verses 14 and 15 record an entirely
            different plan, a wait, a flanking move, and a sign. How this is read: nothing in the
            text suggests David misunderstood the first instruction or that the second one corrects
            it. The chapter reads most naturally as proof that obedience to God is not about
            learning a method once and repeating it, but about asking again every time the
            situation changes.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Chronicles 14
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Chronicles 14:2</h3>
        <VerseQuote
          text="And David perceived that the LORD had confirmed him king over Israel, for his kingdom was lifted up on high, because of his people Israel."
          reference="1 Chronicles 14:2"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A foreign king&apos;s gift of cedar and craftsmen becomes, in David&apos;s own reading,
          proof of God&apos;s hand rather than proof of his own standing.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Chronicles 14:10</h3>
        <VerseQuote
          text="And David enquired of God, saying, Shall I go up against the Philistines? And wilt thou deliver them into mine hand? And the LORD said unto him, Go up; for I will deliver them into thine hand."
          reference="1 Chronicles 14:10"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that separates this chapter from the one before it: a king who asks before he
          acts, right after a chapter where no one asked anything first.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Chronicles 14:11</h3>
        <VerseQuote
          text="So they came up to Baalperazim; and David smote them there. Then David said, God hath broken in upon mine enemies by mine hand like the breaking forth of waters: therefore they called the name of that place Baalperazim."
          reference="1 Chronicles 14:11"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A battlefield renamed for what God did on it, the same way a threshingfloor one chapter
          earlier carried a very different name for a very different reason.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Chronicles 14:14 and 15</h3>
        <VerseQuote
          text="Therefore David enquired again of God; and God said unto him, Go not up after them; turn away from them, and come upon them over against the mulberry trees. And it shall be, when thou shalt hear a sound of going in the tops of the mulberry trees, that then thou shalt go out to battle: for God is gone forth before thee to smite the host of the Philistines."
          reference="1 Chronicles 14:14 and 15"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A second battle, a second question, and a completely different answer, proof that
          obedience means listening again rather than repeating what already worked once.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Chronicles 14:17</h3>
        <VerseQuote
          text="And the fame of David went out into all lands; and the LORD brought the fear of him upon all nations."
          reference="1 Chronicles 14:17"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The chapter&apos;s closing line hands the credit for David&apos;s growing reputation to
          God, the same way it opened by crediting him for Hiram&apos;s goodwill.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Chronicles 14
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 1 Chronicles 14 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It records Hiram of Tyre sending materials to build David a house, the growth of
          David&apos;s family in Jerusalem, and two battles against the Philistines in which David
          asks God for direction before acting both times and receives two different battle plans.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Hiram king of Tyre?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He ruled the Phoenician coastal city of Tyre, known for cedar timber and skilled builders.
          He sent David the resources to build a palace, and a king carrying his name or dynasty
          later supplied cedar for the temple built under Solomon as well.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          How many sons did David have born in Jerusalem, according to this chapter?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 4 through 7 name thirteen sons, including Solomon, who is listed fourth. A similar
          list appears in 1 Chronicles 3, with a few small spelling and naming differences.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did David sin by taking more wives?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The chapter states the fact without directly condemning it, though the law had already
          warned a king against multiplying wives. Scripture does not excuse the practice, but it
          also does not treat this verse with the same weight it gives David&apos;s later, clearly
          named sin with Bathsheba.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does Baalperazim mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It means something close to &quot;the place of breaking through.&quot; David named the
          battlefield after the way he described God&apos;s victory there, breaking in on his
          enemies like a flood breaking through a barrier.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What are the mulberry trees in verse 14?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The exact tree behind the Hebrew word is uncertain, and different translations render it
          as mulberry, balsam, or another species. What matters in the verse is not the species but
          the sound in the treetops, the sign God gave David to know when to move.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why did this chapter&apos;s events really happen before the ark story around it?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          2 Samuel 5 places this same material, Hiram&apos;s alliance, the growing family, and both
          battles, before David ever sent for the ark. Chronicles arranges its material by theme more
          than by strict timeline, and placing this chapter here lets blessing and obedience sit right
          beside the story of Uzza&apos;s death, showing God&apos;s favor toward David never actually
          paused.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why did David have the Philistine gods burned instead of keeping them?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The law given through Moses commanded Israel to burn the carved images of other nations
          rather than be tempted by the silver or gold covering them. Burning the idols the
          Philistines left behind followed that command directly, something David had just failed
          to do with the ark&apos;s handling one chapter earlier.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why did David ask God before both battles instead of just the first one?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The Philistines attacked twice, and David treated each attack as its own question rather
          than assuming the first answer still applied. God gave him two different plans, which only
          makes sense if David was genuinely asking again each time rather than running on
          assumption.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does this chapter matter after the tragedy in 1 Chronicles 13?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It shows David doing the exact thing that was missing in the previous chapter, asking God
          directly before acting, and shows that God&apos;s judgment on Uzza did not mean God had
          withdrawn His blessing from David or from Israel.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Chronicles 14 looks like a chapter full of good news dropped in right after a hard one, and that placement is the point.</p>
          <p>
            📌 <strong>Judgment on one wrong move does not mean God withdraws His blessing from
            everything else.</strong> Uzza&apos;s death closed chapter 13. A palace, a growing
            family, and two military victories open this one. God&apos;s favor toward David kept
            moving even while the ark sat waiting at Obededom&apos;s house.
          </p>
          <p>
            📌 <strong>Asking first changes the outcome.</strong> The question David skipped in
            chapter 13, is this actually how God wants this done, is the exact question he asks
            twice here, and twice God answers him plainly.
          </p>
          <p>
            You are probably not deciding whether to attack a Philistine army this week. But you
            have probably already faced the same choice David faced twice in this chapter: move on
            your own read of the situation, or ask first.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Before your next decision that feels urgent, ask God the way David did at Baalperazim,
            plainly and specifically, instead of assuming you already know the answer because a
            similar situation worked out once before.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
