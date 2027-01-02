import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("job-21-explained", {
  title: "Job 21 Explained: Job Answers the Lie That the Wicked Always Suffer",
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

export default function JobTwentyOneExplainedPage() {
  return (
    <BlogPostShell
      slug="job-21-explained"
      title={<>📖 Job 21 Explained: Job Answers the Lie That the Wicked Always Suffer</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Zophar just said the wicked always lose everything.</p>
            <p>Job looks around at real life and says that simply is not true.</p>
            <p>
              <strong>Job 21 explained</strong> is Job&apos;s answer to Zophar&apos;s second
              speech, and it closes out the second round of arguments between Job and his three
              friends. Job stops defending his own innocence for a moment and goes after the
              friends&apos; entire theory instead. He points to wicked people who grow old, stay
              rich, raise healthy families, and die peacefully in their beds, never once hit by
              the sudden disaster Zophar just promised. Then he asks his friends to explain that,
              if they can.
            </p>
            <p>Maybe you have watched someone who treats God like an afterthought live a comfortable, easy life while you struggle.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Is Job saying God never judges the wicked?</li>
            <li>❓ What does &quot;the candle of the wicked&quot; mean?</li>
            <li>❓ Why does Job say death treats everyone the same?</li>
            <li>❓ Why does he call his friends&apos; answers &quot;falsehood&quot;?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Job does not deny that God judges sin. He denies that you can read a
              person&apos;s standing with God off of how their life is going.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter, verse by verse: Job&apos;s request
              to actually be heard, his honest description of wicked people who prosper their
              whole lives, his challenge about how rarely real judgment seems to fall, the
              leveling truth of the grave, and his final answer to the argument his friends were
              already forming in their heads.
            </p>
            <p>Read slowly. This is one of the most honest chapters in the whole Bible about a question you have probably asked yourself.</p>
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
            <ArticleLink href="/blog/job-20-explained">Job 20</ArticleLink> was Zophar&apos;s last
            speech in the book. He painted a detailed picture of a wicked man whose stolen wealth
            turns to poison inside him, whose house collapses, and whose own sin eventually drags
            him down in full view of everyone who once envied him. He stated it as old, settled
            wisdom: the triumph of the wicked never lasts.
          </p>
          <p>
            Job has heard some version of that same claim from all three friends by now, going
            back to Eliphaz in{" "}
            <ArticleLink href="/blog/job-15-explained">Job 15</ArticleLink>, and he made a similar
            argument himself earlier in{" "}
            <ArticleLink href="/blog/job-12-explained">Job 12</ArticleLink>. This time he does not
            just assert the opposite. He builds a case, point by point, and asks his friends to
            actually look at the world instead of repeating the proverb.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Job 21 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Job Asks to Actually Be Heard (verses 1 to 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job opens by asking for something his friends have not given him yet: a real hearing.</p>
        </div>
        <VerseQuote
          text="Hear diligently my speech, and let this be your consolations."
          reference="Job 21:2"
        />
        <VerseQuote
          text="Suffer me that I may speak; and after that I have spoken, mock on."
          reference="Job 21:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 That last line is sharp. Job is not expecting agreement. He expects to be mocked
            again, but asks for the simple courtesy of finishing his point first.
          </p>
        </div>
        <VerseQuote
          text="As for me, is my complaint to man? and if it were so, why should not my spirit be troubled?"
          reference="Job 21:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Job says plainly that his real quarrel was never with these three men.</strong>{" "}
            His struggle is with God and what God allows, which is exactly why he needs them to
            stop arguing technicalities and actually listen.
          </p>
        </div>
        <VerseQuote
          text="Mark me, and be astonished, and lay your hand upon your mouth."
          reference="Job 21:5"
        />
        <VerseQuote
          text="Even when I remember I am afraid, and trembling taketh hold on my flesh."
          reference="Job 21:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Job warns them the next part will be disturbing, and admits it disturbs even him.
            This is not a casual observation he is about to make. He trembles at what he has
            noticed about how the world actually works.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The Wicked Who Actually Prosper (verses 7 to 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Here is the question Job has apparently been sitting on through every friend&apos;s speech.</p>
        </div>
        <VerseQuote
          text="Wherefore do the wicked live, become old, yea, are mighty in power?"
          reference="Job 21:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            This single question undoes Zophar&apos;s entire speech from the chapter before. If
            the wicked always lose everything quickly, Job asks, then why do so many of them
            clearly live long, strong, comfortable lives right in front of everyone?
          </p>
        </div>
        <VerseQuote
          text="Their seed is established in their sight with them, and their offspring before their eyes."
          reference="Job 21:8"
        />
        <VerseQuote
          text="Their houses are safe from fear, neither is the rod of God upon them."
          reference="Job 21:9"
        />
        <VerseQuote
          text="Their bull gendereth, and faileth not; their cow calveth, and casteth not her calf."
          reference="Job 21:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Job describes exactly the kind of life the friends keep promising him he would have
            if he were righteous: healthy children who stay close, a house untouched by fear, and
            livestock that never miscarries. He is saying wicked households get that life too.
          </p>
        </div>
        <VerseQuote
          text="They send forth their little ones like a flock, and their children dance."
          reference="Job 21:11"
        />
        <VerseQuote
          text="They take the timbrel and harp, and rejoice at the sound of the organ."
          reference="Job 21:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Timbrel</strong> is a small hand drum, similar to a tambourine. The
            &quot;organ&quot; here is not a keyboard instrument; it is an old English translation
            of a simple reed or pipe instrument. The picture is a household full of music, dancing
            children, and celebration, not a family under judgment.
          </p>
        </div>
        <VerseQuote
          text="They spend their days in wealth, and in a moment go down to the grave."
          reference="Job 21:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice how they die: in a moment, not through a long, humiliating
            collapse.</strong> Zophar pictured the wicked man&apos;s end as slow exposure and
            ruin. Job says plenty of wicked people simply go to the grave quickly and
            comfortably, wealth intact.
          </p>
        </div>
        <VerseQuote
          text="Therefore they say unto God, Depart from us; for we desire not the knowledge of thy ways."
          reference="Job 21:14"
        />
        <VerseQuote
          text="What is the Almighty, that we should serve him? and what profit should we have, if we pray unto him?"
          reference="Job 21:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Job is not describing people who are secretly godly underneath. These people openly
            tell God to leave them alone and see no point in prayer, yet their lives go well
            anyway by every normal measure.
          </p>
        </div>
        <VerseQuote
          text="Lo, their good is not in their hand: the counsel of the wicked is far from me."
          reference="Job 21:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Job adds an important line so he is not misread. He is describing what he sees, not
            approving of it. Their prosperity does not come from their own wisdom, and he wants no
            part of their thinking, even while admitting their lives look good from the outside.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. How Often Does Judgment Actually Fall? (verses 17 to 21)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job turns his friends&apos; own proverb into a question they have to answer honestly.</p>
        </div>
        <VerseQuote
          text="How oft is the candle of the wicked put out! and how oft cometh their destruction upon them! God distributeth sorrows in his anger."
          reference="Job 21:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>The candle of the wicked</strong> is a common Old Testament picture for a
            person&apos;s life and prosperity still burning. Job is not denying that candle ever
            gets put out. He is asking how often it actually happens compared to how often his
            friends claim it happens.
          </p>
        </div>
        <VerseQuote
          text="They are as stubble before the wind, and as chaff that the storm carrieth away."
          reference="Job 21:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            That same chaff image shows up again in{" "}
            <ArticleLink href="/blog/job-16-explained">Job&apos;s earlier speeches</ArticleLink>{" "}
            and all through the Psalms for the fate of the wicked. Job quotes it almost
            sarcastically here, as if to say, yes, that is the old line, but is it actually what
            happens?
          </p>
        </div>
        <VerseQuote
          text="God layeth up his iniquity for his children: he rewardeth him, and he shall know it."
          reference="Job 21:19"
        />
        <VerseQuote
          text="His eyes shall see his destruction, and he shall drink of the wrath of the Almighty."
          reference="Job 21:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Job raises a real problem with punishing the children after the father is
            gone.</strong> If the guilty man has already died in comfort, what good does it do to
            make his descendants pay for it later? Job insists that if judgment is fair, the
            wicked man himself needs to see and feel it, not just his family after him.
          </p>
        </div>
        <VerseQuote
          text="For what pleasure hath he in his house after him, when the number of his months is cut off in the midst?"
          reference="Job 21:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Once a man is dead, Job points out, he has no stake left in what happens to his
            household. Punishing his descendants is not punishing him.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Death Does Not Play Favorites (verses 22 to 26)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job pulls back to make a bigger point about who is even qualified to explain how God runs the world.</p>
        </div>
        <VerseQuote
          text="Shall any teach God knowledge? seeing he judgeth those that are high."
          reference="Job 21:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This line cuts both ways.</strong> It stops the friends from claiming they
            know exactly how God&apos;s justice works in every case, but it also stops Job from
            claiming the same thing for his own side of the argument.
          </p>
        </div>
        <VerseQuote
          text="One dieth in his full strength, being wholly at ease and quiet."
          reference="Job 21:23"
        />
        <VerseQuote
          text="His breasts are full of milk, and his bones are moistened with marrow."
          reference="Job 21:24"
        />
        <VerseQuote
          text="And another dieth in the bitterness of his soul, and never eateth with pleasure."
          reference="Job 21:25"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Job sets two deaths side by side: one man healthy and at ease, his body full of
            strength right to the end, and another man bitter, never once enjoying a meal. Job
            is not saying which one was more righteous. That is exactly his point.
          </p>
        </div>
        <VerseQuote
          text="They shall lie down alike in the dust, and the worms shall cover them."
          reference="Job 21:26"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The grave does not sort people by how their life went. The comfortable man and the
            bitter man end up in the exact same dust. Whatever your life looked like is not proof
            of where you stood with God, because death erases the difference either way.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Job Answers the Argument Before They Make It (verses 27 to 34)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job closes by naming the exact objection he expects his friends to raise next.</p>
        </div>
        <VerseQuote
          text="Behold, I know your thoughts, and the devices which ye wrongfully imagine against me."
          reference="Job 21:27"
        />
        <VerseQuote
          text="For ye say, Where is the house of the prince? and where are the dwelling places of the wicked?"
          reference="Job 21:28"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Job expects them to point at famous ruins, the fallen houses of once powerful men,
            as proof that the wicked always lose in the end. He answers that before they can even
            say it.
          </p>
        </div>
        <VerseQuote
          text="Have ye not asked them that go by the way? and do ye not know their tokens,"
          reference="Job 21:29"
        />
        <VerseQuote
          text="That the wicked is reserved to the day of destruction? they shall be brought forth to the day of wrath."
          reference="Job 21:30"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Job says ordinary travelers will tell you the opposite of what his friends
            claim.</strong> Final judgment for the wicked is real, Job agrees, but it is saved for
            a day still coming, not handed out visibly during their lifetime the way the friends
            keep insisting.
          </p>
        </div>
        <VerseQuote
          text="Who shall declare his way to his face? and who shall repay him what he hath done?"
          reference="Job 21:31"
        />
        <VerseQuote
          text="Yet shall he be brought to the grave, and shall remain in the tomb."
          reference="Job 21:32"
        />
        <VerseQuote
          text="The clods of the valley shall be sweet unto him, and every man shall draw after him, as there are innumerable before him."
          reference="Job 21:33"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Clods of the valley shall be sweet unto him</strong> pictures a gentle,
            honored burial, the soil resting kindly over him instead of the disgrace Zophar
            promised. Job says a huge funeral procession follows this kind of man, just like it
            followed the many powerful people buried before him. Nobody confronts him to his face
            while he lives, and he is honored even in death.
          </p>
        </div>
        <VerseQuote
          text="How then comfort ye me in vain, seeing in your answers there remaineth falsehood?"
          reference="Job 21:34"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Job&apos;s final word in this round is not gentle.</strong> He calls their
            whole comforting strategy empty and says what is left in their answers, once the
            examples are actually checked against real life, is falsehood.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions Job 21 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Is Job saying God never judges the wicked?</strong> What the text says: Job
            agrees in verse 30 that the wicked are reserved for a day of destruction and wrath.
            How this is read: Job is not denying final judgment exists. He is denying that you can
            read someone&apos;s standing with God off of how smoothly their life is going right
            now. The friends kept treating present comfort and present suffering as a scoreboard.
            Job says the scoreboard Ecclesiastes 8:14 complains about is real: sometimes it looks
            like the wicked get what the righteous deserve, and the righteous get what the wicked
            deserve.
          </p>
          <p>
            <strong>Doesn&apos;t this contradict what Job&apos;s friends, and even Job himself,
            said earlier?</strong> What the text says: Zophar just claimed that the wicked man&apos;s
            joy never lasts. How this is read: Job made a version of this same prosperity argument
            back in Job 12, so this is not
            a new position for him, only his fullest version of it. The book never resolves the
            disagreement by letting one side simply win the debate. When God finally speaks from
            the whirlwind later in the book, He does not settle the exact question either; He
            answers a bigger one instead.
          </p>
          <p>
            <strong>Why does Job say the candle of the wicked is &quot;not often&quot; put
            out?</strong> What the text says: verse 17 phrases it as a question, how often does
            this actually happen. How this is read: Job is not claiming judgment never falls on
            the wicked in this life. He is challenging his friends&apos; claim that it happens
            reliably and visibly, often enough to treat it as a rule anyone could use to judge a
            suffering man like Job.
          </p>
          <p>
            <strong>Is Job being bitter here, or making a fair theological point?</strong> What
            the text says: Job admits in verse 6 that even he trembles at what he is about to say.
            How this is read: the honesty of that admission is part of why many readers take this
            chapter seriously rather than dismissing it as mere complaint. Job is describing
            something true and troubling about the world, the same struggle{" "}
            <ArticleLink href="/blog/who-was-job">Job&apos;s whole story</ArticleLink> wrestles
            with from beginning to end, not simply venting about his own situation.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From Job 21
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Job 21:7</h3>
        <VerseQuote
          text="Wherefore do the wicked live, become old, yea, are mighty in power?"
          reference="Job 21:7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The question that drives the whole chapter, aimed straight at the theory every friend
          has repeated for twenty chapters.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Job 21:13</h3>
        <VerseQuote
          text="They spend their days in wealth, and in a moment go down to the grave."
          reference="Job 21:13"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A quiet, comfortable death, the exact opposite of the violent collapse Zophar promised
          one chapter earlier.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Job 21:17</h3>
        <VerseQuote
          text="How oft is the candle of the wicked put out! and how oft cometh their destruction upon them! God distributeth sorrows in his anger."
          reference="Job 21:17"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Job turns his friends&apos; own proverb into an honest question about how often it is
          actually true.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Job 21:26</h3>
        <VerseQuote
          text="They shall lie down alike in the dust, and the worms shall cover them."
          reference="Job 21:26"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The leveling truth underneath the whole chapter: the grave does not sort people by how
          easy or hard their life was.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Job 21:34</h3>
        <VerseQuote
          text="How then comfort ye me in vain, seeing in your answers there remaineth falsehood?"
          reference="Job 21:34"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Job&apos;s closing verdict on the entire second round of speeches, blunt and final.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Job 21
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in Job chapter 21?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Job answers Zophar&apos;s claim that the wicked always lose everything by describing
          wicked people who actually live long, comfortable, prosperous lives and die peacefully,
          then challenges his friends to explain what they see in the real world instead of
          repeating an old proverb.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What does &quot;is my complaint to man&quot; mean in Job 21:4?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Job is saying his real struggle is with God and what God allows, not with his three
          friends personally. That is why he asks them to actually hear him out instead of just
          correcting his theology.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Is Job saying God does not care about wickedness?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. Job says plainly in verse 30 that the wicked are reserved for a day of destruction
          and wrath. He is arguing against the idea that this judgment always shows up visibly
          during a wicked person&apos;s lifetime, not against the idea of judgment itself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What does &quot;the candle of the wicked&quot; mean?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is an Old Testament picture of a person&apos;s life and prosperity still burning like
          a lit lamp. Job asks how often that candle is actually put out, challenging how
          confidently his friends apply the idea.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What does &quot;the clods of the valley shall be sweet unto him&quot; mean?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It pictures a gentle, honored burial, with a large funeral procession following behind,
          the opposite of the shameful death Zophar described for the wicked man in the previous
          chapter.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does Job say the grave treats everyone the same?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          In verses 23 to 26, Job sets a man who dies strong and at ease next to a man who dies
          bitter, and says both end up lying in the same dust. He uses this to show that the
          condition of someone&apos;s life, or death, is not reliable proof of their standing with
          God.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Does this contradict what Job said earlier in the book?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No, Job made a similar point about the wicked prospering back in Job 12. Job 21 is his
          fullest statement of an argument he has already been making, not a new or contradictory
          position.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens after Job 21?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Job 21 ends the second round of speeches. In Job 22, Eliphaz opens the third and final
          round by accusing Job directly of specific sins for the first time, rather than only
          describing a nameless wicked man.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job 21 is Job at his most clear eyed, and his most willing to say what he actually sees.</p>
          <p>
            📌 <strong>A comfortable life is not proof that God approves of you, and a hard life
            is not proof that He does not.</strong> Job watches wicked people thrive and says so
            plainly, refusing the easy formula his friends keep offering.
          </p>
          <p>
            📌 <strong>The grave does not sort people by how their life went.</strong> Strength
            and ease, bitterness and poverty, all end in the same dust. Whatever answer exists has
            to hold up after death, not just before it.
          </p>
          <p>
            If you have ever watched someone who ignores God live an easy life while you carry a
            hard one, Job is not telling you that feeling is wrong, or sinful, or something to
            hide. He felt it too, and said so out loud, right in the middle of Scripture.
          </p>
          <p>So here is your one next step.</p>
          <p>
            The next time a tidy explanation for someone&apos;s suffering, or someone&apos;s ease,
            comes to mind, test it against Job 21 before you say it out loud.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
