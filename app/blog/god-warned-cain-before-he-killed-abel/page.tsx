import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("god-warned-cain-before-he-killed-abel");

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

export default function GodWarnedCainBeforeHeKilledAbelPage() {
  return (
    <BlogPostShell
      slug="god-warned-cain-before-he-killed-abel"
      title={<>📖 God Warned Cain Before He Killed Abel</>}
      intro={
        <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
          <p>Everybody knows how this story ends.</p>
          <p>Cain kills Abel. The first murder in the Bible, brother against brother.</p>
          <p>But almost everybody skips over the part that happens right before it.</p>
          <p>
            📌 <strong>God warned Cain. By name. While Abel was still alive and still
            breathing.</strong>
          </p>
          <p>
            Cain was not ambushed by a sudden urge he never saw coming. He was given a choice,
            spelled out plainly, with time to change his mind.
          </p>
          <p>
            Maybe that is exactly where you are right now. Not planning anything as serious as
            Cain did. But feeling something grow in you anyway. A grudge you keep feeding. An
            anger that will not cool down. A thought about someone that gets a little darker
            every time you let it back in.
          </p>
          <p>
            ❓ Does God warn people like that before it becomes something they cannot take back?
          </p>
          <p>
            This is the full story of Genesis 4, read in order. The two offerings. The anger God
            saw on Cain&apos;s face before Cain ever said a word. The warning at the door. The
            murder. The lie that followed it. And what all of it means for whatever you are
            carrying in your own heart tonight.
          </p>
          <p>Let&apos;s read it slowly.</p>
        </div>
      }
    >
      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          💙 Why This Matters for Your Faith
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            It is easy to read Genesis 4 as ancient history. Two brothers, one tragedy, a story
            that happened a very long time ago to people nothing like you.
          </p>
          <p>⚠️ That reading misses the whole point.</p>
          <p>
            This chapter is not really about a field or a sacrifice. It is about what God does
            with a heart that is starting to go wrong, and whether that heart will listen.
          </p>
          <p>
            📌 <strong>God did not wait until the murder to speak to Cain. He spoke while there
            was still time to turn back.</strong>
          </p>
          <p>
            That is the part your own faith needs to hear. God is not a God who only shows up
            after the damage is done, to hand out consequences. He is a God who speaks before the
            damage, while a choice is still a choice.
          </p>
          <p>
            The world&apos;s answer to a growing grudge is usually to manage it. Breathe through
            it. Distract yourself from it. Wait for it to pass on its own.
          </p>
          <p>
            Scripture does something different. It names what is happening in you, early, before
            your hands are involved, while it is still something you can rule over instead of
            something that rules you.
          </p>
          <p>
            That is why this story matters for your faith specifically. It is not asking whether
            you will ever do something as extreme as Cain did. It is asking what you do the moment
            God warns you, however that warning comes.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 What Really Happened Between Cain and Abel
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Two Brothers, Two Offerings
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Cain was the firstborn son of{" "}
            <ArticleLink href="/blog/who-was-adam">Adam</ArticleLink> and{" "}
            <ArticleLink href="/blog/who-was-eve">Eve</ArticleLink>. He worked the ground. His
            younger brother Abel kept sheep.
          </p>
          <p>At some point, each brother brought God an offering.</p>
        </div>
        <VerseQuote
          text="And in process of time it came to pass, that Cain brought of the fruit of the ground an offering unto the LORD. And Abel, he also brought of the firstlings of his flock and of the fat thereof. And the LORD had respect unto Abel and to his offering."
          reference="Genesis 4:3 and 4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Two brothers. Two gifts brought to the same God.</p>
          <p>Only one of them was accepted.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Why God Accepted Abel&apos;s Offering and Not Cain&apos;s
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Here is where most readers get the story wrong before it even really starts.</p>
          <p>
            📌 <strong>This was never about crops against sheep.</strong>
          </p>
          <p>
            You will hear it taught that way. Cain brought plants, Abel brought meat, and somehow
            an animal counted more to God than a vegetable. That reading cannot be right, because
            God Himself later commands grain offerings as part of worship. Produce from the ground
            was never the problem.
          </p>
          <p>The New Testament settles what the real difference was.</p>
        </div>
        <VerseQuote
          text="By faith Abel offered unto God a more excellent sacrifice than Cain, by which he obtained witness that he was righteous, God testifying of his gifts: and by it he being dead yet speaketh."
          reference="Hebrews 11:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>By faith.</strong>
          </p>
          <p>
            Abel brought his offering trusting God and meaning it. Scripture never tells us Cain
            brought his offering with that same heart. The difference was not on the altar. The
            difference was in the man standing behind it.
          </p>
          <p>
            💡 It was the faith and the heart behind the gift, not the ingredients in it. God was
            never grading the menu. He was reading the giver.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Cain&apos;s Countenance Fell
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Watch what Cain does with being turned down.</p>
        </div>
        <VerseQuote
          text="But unto Cain and to his offering he had not respect. And Cain was very wroth, and his countenance fell."
          reference="Genesis 4:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            He does not ask what was wrong with his offering. He does not ask what was right about
            his brother&apos;s. He does not look inward at all.
          </p>
          <p>⚠️ He just gets angry, and it shows on his face.</p>
          <p>
            &quot;His countenance fell&quot; is a simple phrase with a lot packed into it. His
            whole expression changed. Whatever was happening inside him, it was visible from the
            outside before he ever acted on it.
          </p>
          <p>
            📌 <strong>That is worth sitting with. God saw the anger on Cain&apos;s face long
            before He saw it in Cain&apos;s hands.</strong>
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Warning at the Door
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            This is the center of the whole story, and it is the part almost nobody remembers.
            Before anything else happens, God speaks to Cain directly.
          </p>
        </div>
        <VerseQuote
          text="And the LORD said unto Cain, Why art thou wroth? and why is thy countenance fallen? If thou doest well, shalt thou not be accepted? and if thou doest not well, sin lieth at the door. And unto thee shall be his desire, and thou shalt rule over him."
          reference="Genesis 4:6 and 7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Sin lieth at the door.</strong>
          </p>
          <p>
            Picture exactly what that line is describing. Not sin as an idea, or a rule on a list
            somewhere. Sin pictured as a wild animal, crouching right outside Cain&apos;s door,
            waiting for the moment he opens it.
          </p>
          <p>
            It wants in. It desires him, the verse says. But God does not tell Cain he is helpless
            against it.
          </p>
          <p>
            <strong>Thou shalt rule over him.</strong>
          </p>
          <p>
            💡 God puts the choice in Cain&apos;s hands, in the same breath He names the danger.
            This was not a prediction that Cain would fail. It was a warning meant to help him
            win.
          </p>
          <p>
            He still had a choice. That is the whole point of God speaking at all. If the outcome
            were already fixed, there would be nothing left to warn him about.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. He Ignores the Warning
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Cain had just been told, plainly, that he could rule over what was crouching at his
            door. Here is what he does with that.
          </p>
        </div>
        <VerseQuote
          text="And Cain talked with Abel his brother: and it came to pass, when they were in the field, that Cain rose up against Abel his brother, and slew him."
          reference="Genesis 4:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Not a sudden accident. Not a moment he lost control of himself without warning. He
            talked with his brother, and then, in the field, he rose up against him.
          </p>
          <p>
            ⚠️ <strong>The door was still open to be shut. Cain walked through it anyway.</strong>
          </p>
          <p>
            Then God asks him the same kind of question He opened with, and Cain answers with one
            of the most famous lies in Scripture.
          </p>
        </div>
        <VerseQuote
          text="And the LORD said unto Cain, Where is Abel thy brother? And he said, I know not: Am I my brother's keeper?"
          reference="Genesis 4:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Am I my brother&apos;s keeper?</strong>
          </p>
          <p>
            A question meant to sound innocent, asked by the one person in the world who already
            knew exactly where his brother was.
          </p>
          <p>
            💡 The oldest excuse in the book, and it was already being used in the second
            generation of the human race.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. What the Text Does Not Say
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Read the whole chapter closely, and notice who is missing from it. Not Cain. Abel.
          </p>
          <p>
            📌 <strong>Abel never mocks Cain. Abel never does anything to Cain at all.</strong>
          </p>
          <p>
            There is no argument recorded, no insult, no provocation on Abel&apos;s side of the
            story. Scripture does not even give Abel a single recorded word in this whole account.
          </p>
          <p>
            The entire tension in Genesis 4 runs between Cain and God. It is Cain who is angry at
            being turned down. It is Cain who gets the warning. It is Cain who makes the choice.
          </p>
          <p>⚠️ Abel simply paid for a conflict that was never actually his.</p>
          <p>
            That detail matters more than it looks. Whatever was wrong in Cain, it did not start
            with his brother. His brother just happened to be standing closest to it when it
            finally broke.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. It Started in His Heart, Not in the Field
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Put the whole chapter together and the real sequence becomes clear.</p>
          <p>
            📌 <strong>Cain&apos;s problem did not start in the field. It started in his heart.
            And God warned him before it ever reached his hands.</strong>
          </p>
          <p>
            Anger he did not deal with. Jealousy he did not name. A grudge against his own brother
            that he kept feeding instead of starving.
          </p>
          <p>
            Every one of those is quiet at first. None of them look like murder on day one. That
            is exactly why the warning came early, while it was still small enough to rule over.
          </p>
          <p>
            Here is the part that has to be said honestly, because this story can scare a person
            into thinking every bad feeling is one step from disaster.{" "}
            <ArticleLink href="/blog/what-is-sin">Sin is not first a rule you break</ArticleLink>.
            It is a relationship that is breaking down, long before it ever shows up as an action.
          </p>
          <p>
            ⚠️ <strong>Not every angry thought leads to violence.</strong> Most anger passes. Most
            grudges fade before they grow teeth. This is not a warning that you are one bad mood
            away from becoming Cain.
          </p>
          <p>
            But it is a warning that the feeling you brush off as nothing is exactly where God
            wants to meet you. Before it grows into something bigger than you ever planned for it
            to become.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ✅ Practical Tips: What to Do With the Warning
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            You are probably not planning anything close to what Cain did. But the pattern in his
            story, the fallen face, the unexamined anger, the warning either heard or ignored, is
            still exactly how smaller things grow into bigger ones.
          </p>
          <p>Here are seven ways to actually listen the next time God warns you.</p>
        </div>
        <ol className="mt-4 list-decimal space-y-4 pl-6 text-lg leading-8 text-slate-700">
          <li>
            <strong>Notice the moment your face falls, not just the moment you act.</strong> God
            saw Cain&apos;s anger before Cain did anything with it. Catch the feeling early, while
            it is still just a feeling, and you catch it while it is still small.
          </li>
          <li>
            <strong>Ask what is wrong with you before you ask what is wrong with them.</strong>{" "}
            Cain never examined his own offering. He only looked at the outcome. Turn the question
            back toward your own heart first.
          </li>
          <li>
            <strong>Name the grudge out loud before it names you.</strong> Say it plainly, to God
            or to someone you trust. &quot;I am angry about this, and it is growing.&quot; A named
            grudge is a lot easier to deal with than a silent one.
          </li>
          <li>
            <strong>Go to the person, not around them.</strong> Cain talked with Abel, then turned
            on him in the field. If something is wrong between you and someone else, say it to
            their face while you can still say it kindly.
          </li>
          <li>
            <strong>Remember you still have a choice.</strong> &quot;Thou shalt rule over
            him&quot; was not a suggestion. Whatever is crouching at your door right now, you are
            not required to open it.
          </li>
          <li>
            <strong>Tell someone the truth before you tell yourself a lie.</strong> Cain&apos;s lie
            was ready before God even finished the question. Decide now, before the moment comes,
            that you will be honest instead of quick with an excuse.
          </li>
          <li>
            <strong>Deal with it at the door, not after the field.</strong> Every warning has a
            window. Cain&apos;s window was Genesis 4:7. Find out what yours looks like, and answer
            it while it is still open.
          </li>
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top 5 Bible Verses About Cain, Abel, and the Warning at the Door
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Five verses that carry the weight of this whole story.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Genesis 4:7</h3>
        <VerseQuote
          text="If thou doest well, shalt thou not be accepted? and if thou doest not well, sin lieth at the door. And unto thee shall be his desire, and thou shalt rule over him."
          reference="Genesis 4:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The center of the whole account. Sin pictured as something crouching outside your
            door, wanting in, and you still holding the power to keep it out. This is God warning,
            not threatening.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Hebrews 11:4</h3>
        <VerseQuote
          text="By faith Abel offered unto God a more excellent sacrifice than Cain, by which he obtained witness that he was righteous, God testifying of his gifts: and by it he being dead yet speaketh."
          reference="Hebrews 11:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            This verse settles the offering question for good. The difference between the two
            brothers was faith, not farming. Abel is still speaking through this one verse,
            thousands of years later.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 John 3:12</h3>
        <VerseQuote
          text="Not as Cain, who was of that wicked one, and slew his brother. And wherefore slew he him? Because his own works were evil, and his brother's righteous."
          reference="1 John 3:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            John reaches all the way back to Genesis 4 to make his point about love inside the
            church. He names the real reason for the murder plainly. Cain&apos;s own works were
            evil, and his brother&apos;s were not, and that gap was more than he could live with.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. James 1:14 and 15</h3>
        <VerseQuote
          text="But every man is tempted, when he is drawn away of his own lust, and enticed. Then when lust hath conceived, it bringeth forth sin: and sin, when it is finished, bringeth forth death."
          reference="James 1:14 and 15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            James describes the exact process Genesis 4 shows in one family. A desire is drawn
            out, it conceives, and if nobody stops it, it is finally born as sin, and sin finished
            is death. Cain&apos;s story is this verse acted out in real life.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Matthew 5:21 and 22</h3>
        <VerseQuote
          text="Ye have heard that it was said by them of old time, Thou shalt not kill; and whosoever shall kill shall be in danger of the judgment: But I say unto you, That whosoever is angry with his brother without a cause shall be in danger of the judgment."
          reference="Matthew 5:21 and 22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Jesus traces the command all the way back to where it actually starts. Not just the
            killing. The anger underneath it. He is teaching the same lesson God gave Cain at the
            door, generations earlier.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Cain and Abel
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Did God really warn Cain before he killed Abel?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. Genesis 4:6 and 7 records God speaking to Cain directly after his offering was
          turned down, naming the anger on his face and telling him plainly that he could still
          rule over the sin crouching at his door. The murder in verse 8 happens after that
          warning, not before it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why did God accept Abel&apos;s offering and not Cain&apos;s?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It was not about crops against sheep. Hebrews 11:4 says Abel offered &quot;by faith,&quot;
          which is the difference the text actually points to. God had already commanded grain
          offerings elsewhere in Scripture, so the type of gift was never the issue. The heart
          behind the gift was.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What does &quot;sin lieth at the door&quot; mean?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It pictures sin as a wild animal crouching right outside, wanting in. The verse does not
          say Cain is helpless against it. It says the opposite, that he can rule over it, which
          makes the whole line a warning meant to help him, not a sentence already decided.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Was Cain&apos;s anger itself a sin?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Feeling angry is not the same as acting on it. God does not condemn Cain for being
          angry in verse 6. He asks him about it, and warns him about where it could lead if left
          unchecked. The danger was never the feeling by itself. It was what Cain chose to do with
          it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Could Cain have actually stopped himself from killing Abel?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Scripture says so directly. &quot;Thou shalt rule over him&quot; in Genesis 4:7 is a
          statement that Cain had real power over the sin at his door. He was warned, he was given
          a choice, and he chose wrong. The text never treats the outcome as something fixed in
          advance.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why did Cain say &quot;Am I my brother&apos;s keeper&quot;?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It was a lie dressed up as an innocent question, from a man who already knew exactly
          where his brother&apos;s body was. It has become the oldest excuse in Scripture for
          avoiding responsibility for someone else&apos;s wellbeing, asked by the very person who
          had just removed it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Did Abel do anything to provoke Cain?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Genesis 4 never records Abel doing or saying anything against Cain. The whole conflict
          in this chapter runs between Cain and God, over the offering and the warning. Abel is
          not given a single recorded word. He is the one who suffers for a tension that was
          never actually about him.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What was the mark God put on Cain?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Genesis 4:15 only says God set a mark on Cain so no one who found him would kill him. It
          never describes what the mark looked like. The rest of that part of his story, including
          who he would have been afraid of, is covered in{" "}
          <ArticleLink href="/blog/who-was-cains-wife">
            who Cain&apos;s wife was and who Cain was afraid of
          </ArticleLink>
          .
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does God warn people before they sin?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Because He is not interested in only handing out consequences after the damage is done.
          Cain&apos;s warning came while there was still a door that could be shut. That is the
          same God who still speaks to a heart before it hardens, not only after.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Does every grudge or angry thought lead to something like this?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No, and it would be wrong to read the story that way. Most anger passes without becoming
          anything close to what Cain did. The point of this story is not that every bad feeling
          ends in disaster. It is that the feeling is exactly where God wants to meet you, while it
          is still small enough to rule over.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Strip the story down to what actually happened, in order.</p>
          <p>
            📌 <strong>Cain&apos;s offering was turned down, and his face fell before he said a
            word.</strong>
          </p>
          <p>
            📌 <strong>God warned him by name, while Abel was still alive, and told him plainly
            that he could still rule over what was crouching at his door.</strong>
          </p>
          <p>
            📌 <strong>Cain&apos;s problem never started in the field. It started in his heart,
            and God warned him before it ever reached his hands.</strong>
          </p>
          <p>
            The whole account, the offering, the warning, the murder, and the mercy God still
            showed Cain afterward, is worth reading slowly in{" "}
            <ArticleLink href="/blog/genesis-4-explained">Genesis 4 Explained</ArticleLink>.
          </p>
          <p>
            You are probably not standing where Cain stood. But you have probably felt something
            start the way his anger started. Small. Quiet. Easy to brush off as nothing.
          </p>
          <p>
            ❓ <strong>What are you allowing to grow in your heart right now that you need to deal
            with before it becomes something bigger?</strong>
          </p>
          <p>Name it tonight. Bring it to God while the door is still something you can shut.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          🚀 Keep Growing With Bible Buddy
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Reading the hard stories slowly, the way this one deserves, is a lot easier when you
            are not doing it alone.
          </p>
          <p>
            Bible Buddy gives you daily devotionals, a reading streak that keeps you consistent,
            and a real community of people chasing the same thing you are. No pressure, no
            performance, just a place to keep showing up.
          </p>
          <p>There is room for you.</p>
          <p>Start studying by clicking the button below. 👇</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
