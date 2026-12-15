import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-chronicles-28-explained", {
  title: "1 Chronicles 28 Explained: David Hands Solomon the Pattern",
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

export default function OneChroniclesTwentyEightExplainedPage() {
  return (
    <BlogPostShell
      slug="1-chronicles-28-explained"
      title={<>📖 1 Chronicles 28 Explained: David Hands Solomon the Pattern</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Every captain, every ruler, every steward David ever appointed is called into one room, one last time.</p>
            <p>
              <strong>1 Chronicles 28 explained</strong> is the chapter where David, old and near the end of his
              reign, stands up in front of the entire assembled leadership of Israel and formally hands the temple
              project to his son Solomon. He repeats, in front of everyone this time, the reason God gave him years
              earlier for why he could not build it himself. He explains exactly how Solomon, one son among many,
              came to be the one chosen. Then he does something this book has not shown any man doing before: he
              hands over a detailed architectural plan that he says came to him &quot;by the spirit,&quot; down to
              the weight of gold for a single lamp.
            </p>
            <p>Maybe you have read this chapter as a shorter repeat of an earlier one and moved on without slowing down.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does David call this whole meeting if he already told Solomon privately years before?</li>
            <li>❓ How did David actually get the pattern for a building he would never see built?</li>
            <li>❓ Can God really promise Solomon&apos;s throne forever and then warn him he might be cast off forever?</li>
            <li>❓ And why does this chapter never once mention the fight over who would even be king?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>1 Chronicles 28 is David making the transfer of power and the transfer of the temple
              plan public, witnessed, and unmistakable, so that nothing about Solomon&apos;s calling is left to
              rumor after David is gone.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the one gathering that puts every officer from
              the last five chapters in the same room at once, the reason David still could not build the house
              himself, the chain of choices that landed the throne on Solomon specifically, the charge given to
              the whole nation and then to Solomon alone, the pattern handed over piece by piece, and the last
              command David gives before sitting back down.
            </p>
            <p>A ceremony full of repeated reasons turns out to be David making sure none of it can be disputed later.</p>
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
            <ArticleLink href="/blog/1-chronicles-27-explained">1 Chronicles 27</ArticleLink> finished David&apos;s
            last organizing work: a rotating army of two hundred eighty eight thousand men who were never all
            called up at once, a ruler named for almost every tribe, a census David refused to let Joab finish,
            and the private staff who ran his fields, flocks, and final counsel.
          </p>
          <p>
            📌 <strong>1 Chronicles 28 is the one time in this whole stretch of chapters that everybody named in
            them is finally gathered in the same place at the same time.</strong> The army captains, the tribal
            rulers, the estate officers, all of it was built so the kingdom could keep running without constant
            full assemblies. This chapter is the exception David calls on purpose, because what he is about to
            say needs every witness he can gather.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Chronicles 28 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Everyone In One Room, One Last Time (verses 1 and 2)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with a guest list that reads like a roll call of everything David has already built.</p>
        </div>
        <VerseQuote
          text="And David assembled all the princes of Israel, the princes of the tribes, and the captains of the companies that ministered to the king by course, and the captains over the thousands, and captains over the hundreds, and the stewards over all the substance and possession of the king, and of his sons, with the officers, and with the mighty men, and with all the valiant men, unto Jerusalem."
          reference="1 Chronicles 28:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Nearly every title named across the last five chapters shows up in this single verse: tribal
            princes, the monthly army captains, captains of thousands and hundreds, the estate stewards, the
            mighty men. This is not a new organization. It is David calling the organization he already built to
            come watch what happens next.
          </p>
        </div>
        <VerseQuote
          text="Then David the king stood up upon his feet, and said, Hear me, my brethren, and my people: As for me, I had in mine heart to build an house of rest for the ark of the covenant of the LORD, and for the footstool of our God, and had made ready for the building:"
          reference="1 Chronicles 28:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;Stood up upon his feet&quot; is worth noticing on its own. David is old by this point in his
            reign, and the detail that he specifically rises to speak signals how much this moment matters to him.
            This is very likely one of the last times he ever addresses the nation in person.
          </p>
          <p>
            📌 <strong>David calls the ark&apos;s resting place &quot;the footstool of our God,&quot;</strong> the
            same language Scripture elsewhere uses for the place where the ark sat. He is not describing a building
            project. He is describing where God Himself would be approached.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Why David Himself Could Not Build It (verse 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David does not let the assembly wonder why he, their own king, never laid a single stone himself.</p>
        </div>
        <VerseQuote
          text="But God said unto me, Thou shalt not build an house for my name, because thou hast been a man of war, and hast shed blood."
          reference="1 Chronicles 28:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 David had already heard this privately, years earlier, told to Solomon alone in{" "}
            <ArticleLink href="/blog/1-chronicles-22-explained">1 Chronicles 22</ArticleLink>, where the longer
            version adds that his wars were &quot;great&quot; and his bloodshed &quot;abundant.&quot; Here, in
            front of the whole nation, the reason shrinks to one short sentence. David is not explaining something
            new. He is making an old, private explanation permanently public.
          </p>
          <p>
            ⚠️ Scripture never treats David&apos;s wars as sin needing forgiveness. Many of them were fought at
            God&apos;s own command and blessing. This is a disqualification from one specific task, not a
            punishment for wrongdoing. A man whose hands carried a lifetime of battle was simply the wrong hands
            for a house meant to represent rest.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. One King Chosen Out of Many Sons (verses 4 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David then walks the assembly through the exact chain of choices that put him, and then Solomon, on the throne.</p>
        </div>
        <VerseQuote
          text="Howbeit the LORD God of Israel chose me before all the house of my father to be king over Israel for ever: for he hath chosen Judah to be the ruler; and of the house of Judah, the house of my father; and among the sons of my father he liked me to make me king over all Israel:"
          reference="1 Chronicles 28:4"
        />
        <VerseQuote
          text="And of all my sons, (for the LORD hath given me many sons,) he hath chosen Solomon my son to sit upon the throne of the kingdom of the LORD over Israel."
          reference="1 Chronicles 28:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>David narrows the choice down one layer at a time: a tribe out of twelve, a household out
            of a tribe, a son out of his father&apos;s sons, and now one son out of all of David&apos;s own
            many.</strong> The parenthesis, &quot;for the LORD hath given me many sons,&quot; is not filler.
            David had older sons. Solomon was not next in line by birth order, and David wants that fact noticed,
            not hidden.
          </p>
          <p>Verses 6 and 7 then give the promise itself, in words David had already heard once before this chapter ever began.</p>
        </div>
        <VerseQuote
          text="And he said unto me, Solomon thy son, he shall build my house and my courts: for I have chosen him to be my son, and I will be his father. Moreover I will establish his kingdom for ever, if he be constant to do my commandments and my judgments, as at this day."
          reference="1 Chronicles 28:6 and 7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;I will be his father&quot; is almost word for word the promise{" "}
            <ArticleLink href="/blog/1-chronicles-17-explained">1 Chronicles 17</ArticleLink> already recorded
            Nathan delivering to David years earlier about his coming son. David is not inventing a new promise
            in front of the assembly. He is quoting the one he already received, so that everyone present hears
            it from his own mouth, not secondhand.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Charge to the Whole Assembly (verse 8)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Before David speaks to Solomon directly, he turns the charge outward to everyone standing in front of him.</p>
        </div>
        <VerseQuote
          text="Now therefore in the sight of all Israel the congregation of the LORD, and in the audience of our God, keep and seek for all the commandments of the LORD your God: that ye may possess this good land, and leave it for an inheritance for your children after you for ever."
          reference="1 Chronicles 28:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>David does not make this only about his son&apos;s obedience.</strong> He makes the whole
            nation&apos;s hold on the land conditional on the same thing he is about to tell Solomon: keeping and
            seeking God&apos;s commandments. The throne is not the only thing at stake in this room. The land
            itself is.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Charge to Solomon Alone (verses 9 and 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David then turns and speaks to his son by name, in front of everyone, in the most direct words in the chapter.</p>
        </div>
        <VerseQuote
          text="And thou, Solomon my son, know thou the God of thy father, and serve him with a perfect heart and with a willing mind: for the LORD searcheth all hearts, and understandeth all the imaginations of the thoughts: if thou seek him, he will be found of thee; but if thou forsake him, he will cast thee off for ever."
          reference="1 Chronicles 28:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;With a perfect heart and with a willing mind&quot; names two different things. A perfect
            heart means wholehearted, not flawless. A willing mind means Solomon has to actually want this, not
            simply inherit it the way he inherits the throne. David cannot hand either one to his son the way he
            is about to hand him a building plan.
          </p>
          <p>
            ⚠️ <strong>&quot;He will cast thee off for ever&quot; is the hardest line David speaks all
            chapter.</strong> It sits right next to the promise of an eternal kingdom in verse 7, and the tension
            between the two is real. More on how that tension actually plays out below.
          </p>
        </div>
        <VerseQuote
          text="Take heed now; for the LORD hath chosen thee to build an house for the sanctuary: be strong, and do it."
          reference="1 Chronicles 28:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Five short words end the charge: &quot;be strong, and do it.&quot; Not a long speech about how hard
            the work will be. A short command to stop weighing the size of the job and start it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The Pattern David Hands Over (verses 11 to 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David now does something this book has not shown him, or any king, doing before: he physically gives Solomon the design.</p>
        </div>
        <VerseQuote
          text="Then David gave to Solomon his son the pattern of the porch, and of the houses thereof, and of the treasuries thereof, and of the upper chambers thereof, and of the inner parlours thereof, and of the place of the mercy seat, And the pattern of all that he had by the spirit, of the courts of the house of the LORD, and of all the chambers round about, of the treasuries of the house of God, and of the treasuries of the dedicated things:"
          reference="1 Chronicles 28:11 and 12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;By the spirit&quot; is the detail that separates this pattern from an architect&apos;s
            drawing.</strong> David is not claiming he designed the temple himself and is now passing along his own
            ideas. He is claiming the layout came to him the way{" "}
            <ArticleLink href="/blog/exodus-25-explained">Exodus 25</ArticleLink> says the tabernacle&apos;s own
            pattern came to Moses on the mountain, shown rather than invented. A king known his whole life as a
            soldier is here claiming the same kind of revealed instruction Moses once received for a tent in the
            wilderness, now for a permanent house.
          </p>
          <p>Verses 14 to 18 then get specific, down to the weight of metal for a single object.</p>
        </div>
        <VerseQuote
          text="Even the weight for the candlesticks of gold, and for their lamps of gold, by weight for every candlestick, and for the lamps thereof: and for the candlesticks of silver by weight, both for the candlestick, and also for the lamps thereof, according to the use of every candlestick."
          reference="1 Chronicles 28:15"
        />
        <VerseQuote
          text="And for the altar of incense refined gold by weight; and gold for the pattern of the chariot of the cherubims, that spread out their wings, and covered the ark of the covenant of the LORD."
          reference="1 Chronicles 28:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The text calls the cherubim over the ark &quot;the chariot of the cherubims,&quot; a striking image
            for two gold figures with wings spread over a box. Even here, down to a single candlestick&apos;s
            weight, nothing is left for Solomon to simply guess at.
          </p>
        </div>
        <VerseQuote
          text="All this, said David, the LORD made me understand in writing by his hand upon me, even all the works of this pattern."
          reference="1 Chronicles 28:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 David closes the handover claiming the whole thing arrived &quot;in writing,&quot; by God&apos;s own
            hand on him. Whatever that experience actually looked like, the text does not describe David drafting a
            plan. It describes him receiving one.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. Be Strong and of Good Courage (verses 20 and 21)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter ends the way it began building toward: one final command, and a promise that Solomon will not do this alone.</p>
        </div>
        <VerseQuote
          text="And David said to Solomon his son, Be strong and of good courage, and do it: fear not, nor be dismayed: for the LORD God, even my God, will be with thee; he will not fail thee, nor forsake thee, until thou hast finished all the work for the service of the house of the LORD."
          reference="1 Chronicles 28:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;Be strong and of good courage&quot; and &quot;fear not, nor be dismayed&quot; are almost the
            exact words God gave Joshua before he led Israel into the land, in{" "}
            <ArticleLink href="/blog/joshua-1-explained">Joshua 1</ArticleLink>. David hands his son a job with the
            same words God once used to send a new leader into a job he had never done before.
          </p>
        </div>
        <VerseQuote
          text="And, behold, the courses of the priests and the Levites, even they shall be with thee for all the service of the house of God: and there shall be with thee for all manner of workmanship every willing skilful man, for any manner of service: also the princes and all the people will be wholly at thy commandment."
          reference="1 Chronicles 28:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The very last verse points straight back at everything the last five chapters built.</strong>{" "}
            The priestly courses, the skilled workmen, the princes, none of them are new. Solomon does not start
            this job from nothing. He starts it with an organization his father spent years putting in place
            specifically so his son would never have to.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Chronicles 28 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>How can God promise Solomon&apos;s kingdom &quot;for ever&quot; in verse 7 and then warn he
            could be &quot;cast off for ever&quot; in verse 9?</strong> What the text says: verse 7 ties the
            eternal kingdom to Solomon being &quot;constant to do my commandments,&quot; and verse 9 warns that
            forsaking God brings rejection. How this is read: Scripture holds an unconditional promise to
            David&apos;s line alongside real, personal conditions for each king who sits on it. The dynasty itself
            was never dependent on any one king&apos;s obedience, which is exactly why it survived Solomon&apos;s
            own later failure and, centuries later, outlasted every human king entirely in Christ. But each
            individual king, Solomon included, still faced a real consequence for forsaking God, not a guaranteed
            personal pass because of a promise made to his father.
          </p>
          <p>
            <strong>Did Solomon actually get &quot;cast off&quot;? What happened to this warning later?</strong>{" "}
            What the text says: verse 9 states the warning plainly, with no softening. How this is read:{" "}
            <ArticleLink href="/blog/1-kings-11-explained">1 Kings 11</ArticleLink> records that Solomon&apos;s
            heart did turn away from God later in his reign, and God responded by promising to tear most of the
            kingdom away, not from Solomon himself during his own lifetime, but from his son, for David&apos;s
            sake. The warning in this chapter was not empty. It was simply answered with the same patience God
            had already shown David&apos;s whole family, delaying the full consequence rather than erasing it.
          </p>
          <p>
            <strong>Why does this chapter never mention the struggle over who would be king?</strong> What the
            text says: 1 Chronicles 28 presents Solomon&apos;s selection as a single, clean, public announcement,
            with no rival mentioned. How this is read: Chronicles was written to the generation that had already
            returned from exile, concerned with showing a clear, legitimate line to the temple and the throne, not
            with relitigating old court intrigue. Whatever tension there may have been around David&apos;s choice
            of successor, this book simply does not go there. That is a deliberate choice about what to include,
            not a claim that nothing else ever happened.
          </p>
          <p>
            <strong>What does it actually mean that David received the pattern &quot;by the spirit&quot;?</strong>{" "}
            What the text says: verse 12 says the pattern came &quot;by the spirit,&quot; and verse 19 says it
            came &quot;in writing by his hand upon me.&quot; How this is read: Scripture does not explain the
            mechanics of how this happened, and nothing confident should be invented about it. What is clear is
            the claim itself: the temple&apos;s design was not David&apos;s own architectural judgment, the same
            way the tabernacle&apos;s design in Exodus 25 was not Moses&apos; own idea either.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Chronicles 28
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Chronicles 28:9</h3>
        <VerseQuote
          text="And thou, Solomon my son, know thou the God of thy father, and serve him with a perfect heart and with a willing mind: for the LORD searcheth all hearts, and understandeth all the imaginations of the thoughts: if thou seek him, he will be found of thee; but if thou forsake him, he will cast thee off for ever."
          reference="1 Chronicles 28:9"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The most personal verse in the chapter, and the most serious. A throne can be inherited. A perfect heart
          and a willing mind cannot be.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Chronicles 28:10</h3>
        <VerseQuote
          text="Take heed now; for the LORD hath chosen thee to build an house for the sanctuary: be strong, and do it."
          reference="1 Chronicles 28:10"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          David cuts straight past the size of the job in front of Solomon and down to five short words: be
          strong, and do it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Chronicles 28:12</h3>
        <VerseQuote
          text="And the pattern of all that he had by the spirit, of the courts of the house of the LORD, and of all the chambers round about, of the treasuries of the house of God, and of the treasuries of the dedicated things:"
          reference="1 Chronicles 28:12"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A soldier king claiming he received a building&apos;s design the same way Moses once received a
          tent&apos;s design on a mountain: shown, not invented.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Chronicles 28:19</h3>
        <VerseQuote
          text="All this, said David, the LORD made me understand in writing by his hand upon me, even all the works of this pattern."
          reference="1 Chronicles 28:19"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          David closes the handover insisting he received the plan rather than drafted it, down to the very last
          detail.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Chronicles 28:20</h3>
        <VerseQuote
          text="And David said to Solomon his son, Be strong and of good courage, and do it: fear not, nor be dismayed: for the LORD God, even my God, will be with thee; he will not fail thee, nor forsake thee, until thou hast finished all the work for the service of the house of the LORD."
          reference="1 Chronicles 28:20"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The same words once given to Joshua before he entered the land, now given to Solomon before he builds
          the house.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Chronicles 28
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 1 Chronicles 28 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David gathers Israel&apos;s entire leadership to publicly explain why he could not build the temple,
          confirm Solomon as the chosen successor, charge Solomon to serve God wholeheartedly, and hand over a
          detailed pattern for the temple that he says came to him by the spirit.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why couldn&apos;t David build the temple himself?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 3 gives the reason: David was &quot;a man of war&quot; who had &quot;shed blood.&quot; This is not
          presented as punishment for sin. It is a disqualification from one specific task, already explained to
          Solomon privately years earlier in 1 Chronicles 22.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Was Solomon the oldest of David&apos;s sons?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. Verse 5&apos;s parenthesis, &quot;for the LORD hath given me many sons,&quot; is David pointing out
          directly that Solomon was chosen out of many sons, not simply next in line by birth order.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What does &quot;he will cast thee off for ever&quot; mean in verse 9?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is David&apos;s direct warning to Solomon that forsaking God carries a real consequence, even for a
          chosen king. 1 Kings 11 later records that warning answered when Solomon&apos;s heart turned away and
          God promised to tear most of the kingdom from his son.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          How did David get the pattern for the temple?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 12 and 19 say it came &quot;by the spirit&quot; and &quot;in writing by his hand upon me.&quot;
          Scripture does not explain the mechanics, but the claim parallels Moses receiving the tabernacle&apos;s
          pattern on the mountain in Exodus 25.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does David quote the same promise from 1 Chronicles 17 again here?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          &quot;I will be his father&quot; in verse 6 repeats, almost word for word, the promise Nathan delivered
          to David years earlier. David is making an old, private promise public, in front of the whole assembly
          he has gathered.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why doesn&apos;t this chapter mention any rivalry over who would become king?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Chronicles consistently presents David and Solomon&apos;s succession as clean and settled, without the
          court conflict recorded elsewhere in Scripture. The book was written to show a clear, legitimate line to
          the temple and throne, not to revisit every detail of how that succession actually happened.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Does God&apos;s eternal promise to Solomon&apos;s throne contradict the warning in verse 9?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Not exactly. The eternal promise to David&apos;s line as a whole was unconditional, but each individual
          king still faced real, personal consequences for disobedience. Both things are stated plainly in the
          same chapter, without either one canceling the other out.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What is &quot;the chariot of the cherubims&quot; in verse 18?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It describes the gold cherubim with spread wings positioned over the ark of the covenant, part of the
          detailed pattern David handed to Solomon down to the weight of the gold required.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Chronicles 28 reads like a ceremony, and underneath the ceremony is a father doing everything in his power to leave nothing to chance.</p>
          <p>
            📌 <strong>Some things can be handed over, and some things cannot.</strong> David could give Solomon a
            throne, an organization, and a detailed pattern down to the weight of a single lamp. He could not give
            him a perfect heart or a willing mind. Those, verse 9 makes clear, were Solomon&apos;s own to choose.
          </p>
          <p>
            📌 <strong>A promise and a warning can sit in the very same breath without canceling each other
            out.</strong> David&apos;s son was promised an eternal kingdom and warned he could still be cast off.
            Both were true, and history shows both played out exactly that way.
          </p>
          <p>
            📌 <strong>What is received by the spirit still has to be built by hand.</strong> David&apos;s pattern
            came from God. The actual stone, gold, and labor still had to come from Solomon and everyone named in
            the last verse of this chapter.
          </p>
          <p>
            You are probably not handing anyone an architectural plan this week. But you may be handing someone,
            a child, a successor, a team, something you built and will not be there to finish yourself.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Ask what you are actually able to hand over, and what, like a perfect heart and a willing mind, has to
            stay the other person&apos;s own choice no matter how clearly you explain it.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
