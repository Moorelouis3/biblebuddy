import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("why-did-god-choose-noah");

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

export default function WhyDidGodChooseNoahPage() {
  return (
    <BlogPostShell
      slug="why-did-god-choose-noah"
      title={<>📖 Why Did God Choose Noah?</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>The whole world was going under.</p>
            <p>And God picked one man to save.</p>
            <p>Not a king. Not a priest. Not the strongest man alive.</p>
            <p>Just Noah.</p>
            <p>
              📌 <strong>If you have ever wondered why God would choose one person out of a
              crowd, Noah&apos;s story answers that question directly.</strong>
            </p>
            <p>
              Maybe you have felt like the only one still trying to follow God while everyone
              around you has given up.
            </p>
            <p>Maybe you have wondered if God even notices people who are not famous or powerful.</p>
            <p>
              Noah was neither. He was one man in a world so corrupt that God was about to wipe
              it clean. Not a prophet with a title. Not a man with armies or wealth behind him.
              Just a man who kept walking with God while everyone else stopped.
            </p>
            <p>And out of that whole world, Scripture singles him out by name.</p>
            <p>
              This guide walks through why, straight from Genesis. Why did God choose Noah? What
              does his story actually say about grace, about faithfulness, about obedience? And
              what does it mean for you, today, if you feel like the only one still standing?
            </p>
            <p>Get your Bible open to Genesis 6. Let&apos;s walk through it together, piece by piece.</p>
          </div>
        </>
      }
    >
      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          💙 Why This Matters for Your Faith
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>You could read Noah&apos;s story as an ancient disaster movie.</p>
          <p>A flood. A boat. Some animals.</p>
          <p>But that misses the point entirely.</p>
          <p>
            📌 <strong>Noah&apos;s story is really a story about how God chooses people.</strong>
          </p>
          <p>And that question is not ancient history. It is personal.</p>
          <p>
            ⚠️ The world tells you that you matter if you are talented, successful, or loud
            enough to get noticed. Climb high enough, get enough people watching, and you will
            finally be seen.
          </p>
          <p>Scripture tells a different story in Genesis 6.</p>
          <p>
            One man, surrounded by a world that had turned its back on God, was seen by God
            anyway. Not because he was loud. Not because he had a platform. Because he was
            faithful in a generation where almost nobody else was.
          </p>
          <p>
            That is why this matters for your faith. If God could see Noah in the middle of total
            corruption, He can see you in the middle of whatever you are walking through right
            now. A workplace that mocks your faith. A family that does not understand why you
            still go to church. A culture that has moved on from everything the Bible says.
          </p>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Does God actually notice ordinary people?</li>
            <li>❓ Is it even possible to be faithful when nobody else is?</li>
            <li>❓ Is grace something you earn, or something you are given?</li>
          </ul>
          <p>
            Noah&apos;s story answers all three, and it answers them in an order that matters.
            Let&apos;s look at the text itself.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 What the Bible Says About Why God Chose Noah
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. The World Was Filled With Violence
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Before you can understand why Noah stood out, you have to see what he stood out from.</p>
          <p>
            <ArticleLink href="/blog/genesis-6-explained">Genesis 6</ArticleLink> does not soften
            it.
          </p>
        </div>
        <VerseQuote
          text="And God saw that the wickedness of man was great in the earth, and that every imagination of the thoughts of his heart was only evil continually."
          reference="Genesis 6:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Read that again. Not just evil. <strong>Only</strong> evil. Not occasionally.{" "}
            <strong>Continually.</strong>
          </p>
          <p>That is not a bad day for humanity. That is a complete collapse.</p>
          <p>A few verses later, the Bible names exactly what filled the earth.</p>
        </div>
        <VerseQuote
          text="The earth also was corrupt before God, and the earth was filled with violence."
          reference="Genesis 6:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Violence, everywhere you looked.</strong>
          </p>
          <p>
            This is the world Noah lived in every single day. Not a quiet village with one bad
            neighbor. A civilization that had gone rotten all the way through, where corruption
            was not the exception but the atmosphere everyone breathed.
          </p>
          <p>And God spoke to Noah plainly about what was coming because of it.</p>
        </div>
        <VerseQuote
          text="And God said unto Noah, The end of all flesh is come before me; for the earth is filled with violence through them; and, behold, I will destroy them with the earth."
          reference="Genesis 6:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Notice something easy to miss here. God did not act the moment the earth turned
            wicked. Earlier in the chapter He says His Spirit would not always strive with man,
            and gives a hundred and twenty years before the end comes.
          </p>
          <p>
            That is not a small detail. It means judgment did not arrive the instant it was
            deserved. It arrived after a long season of patience, while Noah kept building in
            plain sight of a world that would not listen.
          </p>
          <p>
            You cannot understand why God chose Noah until you understand both things at once:
            what he was chosen out of, and how long God waited before the flood actually came.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Noah Found Grace, and Scripture Says He Was Righteous
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Right in the middle of that darkness, one verse changes everything.</p>
        </div>
        <VerseQuote text="But Noah found grace in the eyes of the LORD." reference="Genesis 6:8" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Sit with that word for a second.</p>
          <p>
            📌 <strong>Grace is undeserved favor.</strong> In the Hebrew it is the word{" "}
            <strong>chen</strong>, and it is not a paycheck. It is a gift.
          </p>
          <p>
            Noah did not earn a place on the ark by being good enough to beat the wickedness
            around him. He found grace. That word found matters. Grace is not something you
            go out and build for yourself, like a resume of good deeds you hand to God for His
            approval. It comes looking for you, in the middle of a world that has nothing good
            left to offer.
          </p>
          <p>
            And then, right after that, the very next verse tells you something else about
            Noah.
          </p>
        </div>
        <VerseQuote
          text="These are the generations of Noah: Noah was a just man and perfect in his generations, and Noah walked with God."
          reference="Genesis 6:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Just. Blameless in his generation. And he walked with God.
          </p>
          <p>
            That last phrase is worth slowing down on, because Scripture has used it once before.
            Back in{" "}
            <ArticleLink href="/blog/genesis-5-explained">Genesis 5</ArticleLink>, there is
            another man described exactly the same way.
          </p>
        </div>
        <VerseQuote
          text="And Enoch walked with God: and he was not; for God took him."
          reference="Genesis 5:24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>Noah walked with God the same way Enoch did.</strong> That connection is
            worth noticing. In a world that had abandoned God almost completely, these two men
            kept walking with Him anyway, generations apart, sharing the exact same phrase in
            the Bible&apos;s own description of them.
          </p>
          <p>
            Later, when God speaks directly to Noah again, He confirms it in His own words, not
            just the narrator&apos;s.
          </p>
        </div>
        <VerseQuote
          text="And the LORD said unto Noah, Come thou and all thy house into the ark; for thee have I seen righteous before me in this generation."
          reference="Genesis 7:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Be careful here, because it is easy to flip this into the wrong lesson. Noah
            was not sinless. Scripture does not say that anywhere. And Noah did not buy God&apos;s
            grace with his good behavior.
          </p>
          <p>
            Both things are true in the same breath. God&apos;s favor came to Noah as a gift, and
            Noah lived a faithful life. Grace and a faithful life are not opposites. They are
            both right there in the text, back to back, exactly in that order.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Noah Obeyed Before the Flood Ever Came
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Think about what God asked Noah to do.</p>
          <p>
            Build a massive boat, on dry land, for a flood nobody had ever seen and most people
            could not even imagine. No rain like that had ever fallen before. The instructions
            were specific and unglamorous.
          </p>
        </div>
        <VerseQuote
          text="Make thee an ark of gopher wood; rooms shalt thou make in the ark, and shalt pitch it within and without with pitch."
          reference="Genesis 6:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            That is not a vision. That is carpentry. Wood, rooms, pitch. God gave Noah a job
            list, and Scripture is simple and direct about how Noah responded to all of it.
          </p>
        </div>
        <VerseQuote
          text="Thus did Noah; according to all that God commanded him, so did he."
          reference="Genesis 6:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            No argument on the page. No recorded hesitation. Just: God commanded, and he did it.
          </p>
          <p>
            That obedience took years. Building the ark was not a weekend project. Noah worked
            on this for a flood that, as far as he could see with his own eyes, might never come.
          </p>
          <p>The New Testament names exactly what that was.</p>
        </div>
        <VerseQuote
          text="By faith Noah, being warned of God of things not seen as yet, moved with fear, prepared an ark to the saving of his house; by the which he condemned the world, and became heir of the righteousness which is by faith."
          reference="Hebrews 11:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Things not seen as yet.</strong> That is the definition of faith in
            action. Noah obeyed a warning about a flood he could not see, swinging a hammer
            before a single cloud had gathered.
          </p>
          <p>
            And read that last part of the verse again:{" "}
            <strong>by the which he condemned the world.</strong> Peter picks up that same idea
            and gives Noah a title you may never have noticed.
          </p>
        </div>
        <VerseQuote
          text="And spared not the old world, but saved Noah the eighth person, a preacher of righteousness, bringing in the flood upon the world of the ungodly;"
          reference="2 Peter 2:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>A preacher of righteousness.</strong> Scripture never records a single
            sermon Noah preached with his mouth. His building was the sermon. Every nail he
            drove, every plank he pitched, was a quiet statement that judgment was coming and
            mercy was still being offered while the door stood open.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. God Preserved His Whole Family
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>When God chose Noah, He did not choose Noah alone.</p>
        </div>
        <VerseQuote
          text="But with thee will I establish my covenant; and thou shalt come into the ark, thou, and thy sons, and thy wife, and thy sons' wives with thee."
          reference="Genesis 6:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Noah&apos;s faithfulness reached further than his own life. It covered his whole
            household.
          </p>
          <p>
            <ArticleLink href="/blog/genesis-7-explained">Genesis 7</ArticleLink> records exactly
            who walked onto that ark.
          </p>
        </div>
        <VerseQuote
          text="In the selfsame day entered Noah, and Shem, and Ham, and Japheth, the sons of Noah, and Noah's wife, and the three wives of his sons with them, into the ark;"
          reference="Genesis 7:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Eight people, total.</strong> Out of everyone alive on the earth at that
            moment, eight people walked through that door and lived. Peter later names the
            number again on purpose.
          </p>
        </div>
        <VerseQuote
          text="Which sometime were disobedient, when once the longsuffering of God waited in the days of Noah, while the ark was a preparing, wherein few, that is, eight souls were saved by water."
          reference="1 Peter 3:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Few. Eight souls, saved by water, while God&apos;s longsuffering waited on a world
            that would not turn.
          </p>
          <p>
            That is a sobering number. And it is also a picture of how far one faithful man&apos;s
            life can reach. Noah&apos;s walk with God did not just save Noah. It carried his
            whole family through, down to the last person God had named in the covenant back in
            Genesis 6:18.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. God Remembered Noah
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            After the door shut, the rain came, and the water rose higher than anything Noah had
            ever seen.{" "}
            <ArticleLink href="/blog/genesis-8-explained">Genesis 8</ArticleLink> opens with one
            simple line that changes everything.
          </p>
        </div>
        <VerseQuote
          text="And God remembered Noah, and every living thing, and all the cattle that was with him in the ark: and God made a wind to pass over the earth, and the waters asswaged;"
          reference="Genesis 8:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>God did not forget Noah.</strong> God never forgets His people, not for
            one second. When Scripture says God remembered, it means God acted. The word is
            about faithfulness, not memory.
          </p>
          <p>
            The waters had been rising for months, ever since God told Noah to bring every
            living thing in for seven more days before the rain began. From the inside of that
            ark, in the dark, surrounded by the sound of water and animals, it must have felt
            like it would never end. And then God remembered, and the water started going down.
          </p>
          <p>
            That is the same God who sees you in whatever season feels like it is never going to
            end.{" "}
            <ArticleLink href="/blog/genesis-9-explained">Genesis 9</ArticleLink> picks up right
            after this with the rainbow covenant, God&apos;s own promise never to flood the whole
            earth again.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ✅ Practical Tips: Living Like Noah Today
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Noah&apos;s story is not just something to admire from a distance. It is a pattern
            for how to live.
          </p>
          <p>Here are eight ways to apply it starting today.</p>
        </div>
        <ol className="mt-4 list-decimal space-y-4 pl-6 text-lg leading-8 text-slate-700">
          <li>
            <strong>Receive grace instead of trying to earn it.</strong> Noah found grace. He did
            not negotiate for it or perform his way into it. Stop trying to earn God&apos;s
            favor through your own effort and accept what He is already offering you.
          </li>
          <li>
            <strong>Walk with God even when nobody around you is.</strong> Noah&apos;s whole
            generation had turned away, and he kept walking anyway. His faithfulness did not
            depend on the crowd. Neither should yours.
          </li>
          <li>
            <strong>Obey before you can see the result.</strong> Noah built the ark before a
            drop of rain fell. Start the obedience God has already asked of you, even if you
            cannot yet see why it matters or when it will pay off.
          </li>
          <li>
            <strong>Remember that your faithfulness reaches other people.</strong> Noah&apos;s
            walk with God carried his wife, his sons, and their wives through the flood. Who is
            watching your life right now and being carried along by it, even without knowing it?
          </li>
          <li>
            <strong>Keep working when the warning seems far off.</strong> Noah spent years
            building for a flood he could not see coming. Keep doing the quiet, faithful thing
            even when the payoff is not visible yet and nobody around you understands why.
          </li>
          <li>
            <strong>Trust that God remembers you in the waiting.</strong> The flood did not end
            the moment Noah wanted it to. It ended when God remembered him. Your waiting season
            has not been forgotten either, even if it feels that way right now.
          </li>
          <li>
            <strong>Let your life be the sermon.</strong> Noah&apos;s obedience condemned the
            world without a single recorded speech, and Peter calls him a preacher of
            righteousness for it. Sometimes a faithful life says more than words ever could.
          </li>
          <li>
            <strong>Hold grace and faithfulness together, not apart.</strong> Noah received
            grace and lived faithfully, in that order. Do not let either truth cancel out the
            other in how you see your own walk with God.
          </li>
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top 5 Bible Verses About Why God Chose Noah
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>If you want to sit with this story longer, start with these five verses.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Genesis 6:8</h3>
        <VerseQuote text="But Noah found grace in the eyes of the LORD." reference="Genesis 6:8" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The hinge of the whole story. Everything else about Noah flows out of this one line.
            Grace found him first, before anything is said about what he did or did not do.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Genesis 6:9</h3>
        <VerseQuote
          text="These are the generations of Noah: Noah was a just man and perfect in his generations, and Noah walked with God."
          reference="Genesis 6:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            A description that puts grace and a faithful life side by side, exactly as Scripture
            intends them to be read together, never one without the other.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Genesis 6:22</h3>
        <VerseQuote
          text="Thus did Noah; according to all that God commanded him, so did he."
          reference="Genesis 6:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Simple obedience, stated plainly. No argument, no excuse, just action that matched
            the command God had given him.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Hebrews 11:7</h3>
        <VerseQuote
          text="By faith Noah, being warned of God of things not seen as yet, moved with fear, prepared an ark to the saving of his house; by the which he condemned the world, and became heir of the righteousness which is by faith."
          reference="Hebrews 11:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The New Testament&apos;s own verdict on Noah. Faith that acted on a warning nobody
            else could see, years before there was any evidence to point to.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Genesis 8:1</h3>
        <VerseQuote
          text="And God remembered Noah, and every living thing, and all the cattle that was with him in the ark: and God made a wind to pass over the earth, and the waters asswaged;"
          reference="Genesis 8:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The turning point of the flood itself. The waters start going down the moment this
            verse is written, after months of waiting with no end in sight.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Why God Chose Noah
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did God choose Noah specifically?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Genesis 6:8 says Noah found grace in the eyes of the LORD, and the very next verse says
          he was just, blameless in his generation, and walked with God. God&apos;s favor came
          to him as a gift, and Noah lived a faithful life in a world that had almost entirely
          turned away from God. Both things sit together in the text, and neither one cancels
          the other.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Noah perfect or sinless?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. Scripture never says Noah was sinless. Genesis 6:9 calls him just and blameless
          in his generation, which describes his character and conduct compared to the
          wickedness around him, not a claim that he never sinned. Later in Genesis, Noah is
          shown getting drunk and failing, so the Bible itself does not present him as perfect.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does it mean that Noah found grace?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The Hebrew word is chen, and it means undeserved favor. Noah did not earn his way onto
          the ark by outperforming his neighbors. Grace is something given, not something won.
          That same pattern runs through the whole Bible, right up through the grace offered in
          Jesus Christ.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Noah buy God&apos;s favor with good behavior?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. Genesis 6:8 comes before Genesis 6:9 on purpose. Grace is named first, then his
          righteous life is described. His obedience was the response to grace already given,
          not the payment for it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How is Noah connected to Enoch?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Genesis 5:24 says Enoch walked with God, and he was not, for God took him. Genesis 6:9
          uses that exact same phrase for Noah: he walked with God. Two men, back to back in
          Genesis, both described the same way, in a world that was rapidly losing interest in
          God altogether.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How long did Noah build the ark?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Scripture does not give an exact number of years, but the project clearly took a long
          time, likely decades given the size of the ark and Noah&apos;s age when the flood
          came. Hebrews 11:7 calls his years of building an act of faith about things not seen
          as yet, which is the point. He kept working without proof the flood was coming.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did God save Noah&apos;s whole family and not just Noah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Genesis 6:18 shows God including Noah&apos;s wife, his sons, and their wives in the
          covenant from the start. One faithful life reached and covered an entire household.
          1 Peter 3:20 calls them the few, eight souls saved by water. It is a picture of how a
          single person walking with God can carry the people closest to them through a crisis
          they could not survive alone.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does it mean that God remembered Noah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It does not mean God had forgotten him. Genesis 8:1 uses remembered to describe God
          acting faithfully on Noah&apos;s behalf, right at the moment the waters began to recede.
          Throughout Scripture, when God remembers someone, it means He is about to move on
          their behalf, not that He had lost track of them.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What did Jesus mean by &quot;the days of Noah&quot;?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jesus compared His own return to Noah&apos;s flood: people were eating, drinking,
          marrying, and going about ordinary life right up until the flood came and took them
          all away. He was warning that His coming will catch an unprepared world the same way,
          not giving a timeline. The point is readiness, the same readiness Noah lived out for
          years before anyone else believed he needed to.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Noah the only righteous person alive at the time?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text does not explicitly say every other person on earth was unrighteous, but
          Genesis 6:5 and 6:11 describe wickedness and violence as filling the whole earth, and
          only Noah&apos;s household entered the ark. Scripture presents him as standing nearly
          alone in his generation, which is exactly what makes his story so striking.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What can Christians learn from why God chose Noah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          That grace comes first, faithfulness follows, and obedience does not require seeing
          the whole outcome in advance. Noah&apos;s story shows that one person walking with
          God, even in a world that has given up on Him, is never invisible to Him.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Five things stand out from Noah&apos;s story, and they belong together.</p>
          <p>
            📌 <strong>Grace.</strong> Noah found favor he did not earn.
          </p>
          <p>
            📌 <strong>Faithfulness.</strong> He was just and walked with God in a world that
            had stopped.
          </p>
          <p>
            📌 <strong>Obedience.</strong> He built the ark before he could see the flood
            coming.
          </p>
          <p>
            📌 <strong>Preservation.</strong> His faithfulness carried his whole family through.
          </p>
          <p>
            📌 <strong>Remembrance.</strong> God did not forget him in the waiting, and the
            water went down.
          </p>
          <p>
            This is bigger than a boat full of animals. It is a picture of how God works with
            ordinary people in the middle of a world falling apart.
          </p>
          <p>
            You may feel like Noah did. Surrounded. Outnumbered. Wondering if anyone still
            notices faithfulness that nobody else is clapping for.
          </p>
          <p>God noticed Noah. He notices you too.</p>
          <p>So here is your next step. Read Genesis 6 through 9 this week, start to finish.</p>
          <p>
            Watch grace and obedience sit next to each other on the page, the same way they did
            for Noah, and let that order settle something in how you see your own walk with God.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
