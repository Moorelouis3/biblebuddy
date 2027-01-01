import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("job-14-explained", {
  title: "Job 14 Explained: Job Asks If a Man Can Live Again",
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

export default function JobFourteenExplainedPage() {
  return (
    <BlogPostShell
      slug="job-14-explained"
      title={<>📖 Job 14 Explained: Job Asks If a Man Can Live Again</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A tree that gets cut down can still come back to life.</p>
            <p>Job looks at that tree, then looks at himself, and says a man cannot say the same thing.</p>
            <p>
              <strong>Job 14 explained</strong> is the closing chapter of Job&apos;s long answer to
              Zophar, the same speech that ran through{" "}
              <ArticleLink href="/blog/job-12-explained">Job 12</ArticleLink> and{" "}
              <ArticleLink href="/blog/job-13-explained">Job 13</ArticleLink>. Job stops arguing his
              own innocence for a moment and starts thinking out loud about how short his life is,
              whether death is really the end of everything, and whether he has any hope left at all.
            </p>
            <p>This chapter moves from a hard complaint to a flicker of hope, and then back to despair, inside twenty two verses.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Job compare himself to a flower and a shadow?</li>
            <li>❓ Why does Job say a cut down tree has more hope than a man does?</li>
            <li>❓ Does &quot;if a man die, shall he live again&quot; mean Job believed in the resurrection?</li>
            <li>❓ Why does the chapter end in despair right after such a hopeful question?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Job 14 is not a tidy argument. It is a man thinking honestly about death,
              catching a real glimpse of hope, and then watching it slip again before the chapter
              ends.</strong>
            </p>
            <p>
              Here is a full walkthrough of the chapter, verse by verse: the shortness of life, the
              tree that has more hope than a man, the wish to be hidden in the grave, Job&apos;s
              famous question about living again, and the despair that closes the chapter right
              after that question.
            </p>
            <p>
              Read slowly. Job is asking a question almost everyone asks eventually, long before
              Scripture answers it the way the resurrection finally will.
            </p>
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
            <ArticleLink href="/blog/job-13-explained">Job 13</ArticleLink> ended with Job setting
            two conditions for an honest conversation with God, demanding to know his own specific
            sins, and then closing on decay: he called himself &quot;a rotten thing&quot; and
            &quot;a garment that is moth eaten,&quot; his questions still hanging in the air with
            no answer from God.
          </p>
          <p>
            Job 14 keeps going in the same breath. Job has said what he needed to say about his own
            innocence for now, and instead of waiting in silence for God&apos;s reply, he widens the
            subject. This is not only about whether Job himself is guilty. It is about what it means
            that any human being, guilty or not, only gets a short stretch of days before dying.
            This is still the same long answer to{" "}
            <ArticleLink href="/blog/job-2-explained">Eliphaz, Bildad, and Zophar</ArticleLink> that
            began back in Job 12. Job 15 will finally bring a new voice into the conversation when
            Eliphaz answers him.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Job 14 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. The Shortness of Life (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job opens with one of the most quoted descriptions of human life in the whole Bible.</p>
        </div>
        <VerseQuote
          text="Man that is born of a woman is of few days, and full of trouble. He cometh forth like a flower, and is cut down: he fleeth also as a shadow, and continueth not."
          reference="Job 14:1 and 2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>A flower and a shadow are both things that look present one moment and are
            simply gone the next.</strong> Job is not exaggerating for effect. He is describing
            exactly how his own life feels right now, stripped of his children, his health, and his
            standing, all inside what felt like one long afternoon. These two verses are still read
            at funerals today, a reminder that Job&apos;s words about life&apos;s shortness have
            outlived almost everyone who first heard them.
          </p>
        </div>
        <VerseQuote
          text="And dost thou open thine eyes upon such an one, and bringest me into judgment with thee?"
          reference="Job 14:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Job is not asking God to let him off the hook for sin. He is asking why God would
            spend careful, watchful attention on bringing a case against something this brief and
            this fragile. The question is not &quot;am I guilty,&quot; it is &quot;why does
            something this small matter enough to you to judge it this closely.&quot;
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. No Clean Thing From Unclean, and a Plea for Rest (verses 4 to 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Before Job asks for anything, he states a fact he thinks settles part of his case.</p>
        </div>
        <VerseQuote
          text="Who can bring a clean thing out of an unclean? not one."
          reference="Job 14:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Job is saying that no human being starts out clean, himself included. Later Christian
            teaching about inherited sin often points back to short, blunt verses like this one. In
            Job&apos;s own argument here, the point is narrower: if no one produces a clean life out
            of an unclean start, it seems unreasonable to judge one short, flawed life as harshly as
            Job feels he is being judged.
          </p>
        </div>
        <VerseQuote
          text="Seeing his days are determined, the number of his months are with thee, thou hast appointed his bounds that he cannot pass; Turn from him, that he may rest, till he shall accomplish, as an hireling, his day."
          reference="Job 14:5 and 6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Job already believes God has fixed the exact length of his life, down to the
            month.</strong> Since that boundary cannot be moved either way, Job asks God to look
            away just long enough for him to have some rest before it runs out, the way a hired
            laborer gets to finish his shift in peace. Job used this same &quot;hireling&quot; image
            back in <ArticleLink href="/blog/job-7-explained">Job 7</ArticleLink>, when he first
            compared his suffering to a servant longing for the day to end.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A Tree Has More Hope Than a Man (verses 7 to 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job turns to a picture from nature, and it is the saddest comparison in the chapter.</p>
        </div>
        <VerseQuote
          text="For there is hope of a tree, if it be cut down, that it will sprout again, and that the tender branch thereof will not cease. Though the root thereof wax old in the earth, and the stock thereof die in the ground; Yet through the scent of water it will bud, and bring forth boughs like a plant."
          reference="Job 14:7 to 9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>A tree whose trunk has been cut down can still send up new growth from the
            same root system, even after the stump itself looks dead.</strong> Job is not making
            this up for the sake of an argument. It is simply what a felled tree can do. He sets
            that plain fact next to what happens to a person.
          </p>
        </div>
        <VerseQuote
          text="But man dieth, and wasteth away: yea, man giveth up the ghost, and where is he?"
          reference="Job 14:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            A tree has roots left underground that can bud again. Job asks where a dead man&apos;s
            equivalent is, and the question has no comforting answer inside the chapter.
          </p>
        </div>
        <VerseQuote
          text="As the waters fail from the sea, and the flood decayeth and drieth up: So man lieth down, and riseth not: till the heavens be no more, they shall not awake, nor be raised out of their sleep."
          reference="Job 14:11 and 12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>A dried up sea or riverbed does not refill itself the way a season changes.
            Job is picturing something that simply does not come back.</strong> Notice the phrase
            &quot;till the heavens be no more.&quot; Job is not necessarily closing the door on any
            future waking at all, only saying that from where he is standing right now, in the
            middle of his own grief, he sees no ordinary way back from death.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Hide Me in the Grave Until Your Wrath Is Past (verse 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Right after that bleak picture, Job says something unexpected.</p>
        </div>
        <VerseQuote
          text="O that thou wouldest hide me in the grave, that thou wouldest keep me secret, until thy wrath be past, that thou wouldest appoint me a set time, and remember me!"
          reference="Job 14:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice what this wish actually contains: a hiding place, a set time, and
            being remembered afterward.</strong> Job is not asking to simply stop existing. He is
            asking for a temporary shelter, somewhere to wait out God&apos;s anger, with a promise
            that he will be called back out and remembered once it has passed. A wish that ends in
            &quot;remember me&quot; is not a wish for nothing to follow.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Famous Question: If a Man Die, Shall He Live Again? (verses 14 and 15)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job takes the hope from verse 13 and turns it into the question the whole chapter is remembered for.</p>
        </div>
        <VerseQuote
          text="If a man die, shall he live again? all the days of my appointed time will I wait, till my change come."
          reference="Job 14:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>Job asks the question and then answers it with a decision, not a
            doctrine.</strong> He says he will wait, for as long as his appointed time lasts, for
            whatever &quot;change&quot; is coming. The Bible&apos;s full teaching on the
            resurrection of the body comes later and more clearly, but here, centuries earlier, Job
            is already reaching toward a hope he cannot fully explain yet.
          </p>
        </div>
        <VerseQuote
          text="Thou shalt call, and I will answer thee: thou wilt have a desire to the work of thine hands."
          reference="Job 14:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Job pictures God calling and Job answering, like a relationship being
            renewed rather than simply ended.</strong> &quot;The work of thine hands&quot; is Job
            himself, the same language he used about being formed by God in{" "}
            <ArticleLink href="/blog/job-10-explained">Job 10</ArticleLink>. There, being formed by
            God&apos;s hands felt like a reason to ask why God was destroying him. Here, for one
            verse, it becomes a reason to hope God might want him back.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Despair Returns: The Mountain Falls (verses 16 to 20)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The hope does not last. Job&apos;s thinking swings back toward the fear he started with.</p>
        </div>
        <VerseQuote
          text="For now thou numberest my steps: dost thou not watch over my sin? My transgression is sealed up in a bag, and thou sewest up mine iniquity."
          reference="Job 14:16 and 17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Sealing something up in a bag means keeping it safe and intact, not
            destroying it.</strong> Job pictures his own sins being carefully preserved rather than
            forgiven, the opposite of what he hoped for just two verses earlier.
          </p>
        </div>
        <VerseQuote
          text="And surely the mountain falling cometh to nought, and the rock is removed out of his place. The waters wear the stones: thou washest away the things which grow out of the dust of the earth; and thou destroyest the hope of man."
          reference="Job 14:18 and 19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Mountains and rocks look permanent, but water wears them down eventually. Job uses
            that slow erosion as a picture of how completely his own hope has worn away under the
            pressure he is under, until he states it flatly: God &quot;destroyest the hope of
            man.&quot;
          </p>
        </div>
        <VerseQuote
          text="Thou prevailest for ever against him, and he passeth: thou changest his countenance, and sendest him away."
          reference="Job 14:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Death &quot;changest his countenance,&quot; which is a bitter echo of the
            hopeful &quot;change&quot; Job was waiting for back in verse 14.</strong> One change he
            hoped would bring him back to God. This change only sends a person away.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. A Father Who Will Never Know (verses 21 and 22)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter ends on the loneliest note in it.</p>
        </div>
        <VerseQuote
          text="His sons come to honour, and he knoweth it not; and they are brought low, but he perceiveth it not of them. But his flesh upon him shall have pain, and his soul within him shall mourn."
          reference="Job 14:21 and 22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Job pictures a dead man whose children either rise to honor or fall into trouble, and
            he never finds out either way. The line lands harder knowing Job had already lost all of
            his own children in{" "}
            <ArticleLink href="/blog/job-1-explained">Job 1</ArticleLink>. All that is left for the
            dying man, Job says, is his own bodily pain and an inward, private grief that no one
            outside can see.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions Job 14 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Does &quot;if a man die, shall he live again&quot; mean Job believed in
            bodily resurrection the way the New Testament teaches it?</strong> What the text says:
            Job asks the question, then says he will wait for his &quot;change&quot; to come, with
            God calling and Job answering. How this is read: most readers treat this as an early,
            unfinished flash of hope rather than settled doctrine. Clearer teaching on the
            resurrection of the body comes later, and Job himself sounds like a man reaching toward
            something he cannot yet fully explain, not a man stating a belief he is certain of.
          </p>
          <p>
            <strong>Is Job&apos;s wish to be hidden in the grave in verse 13 a wish to simply stop
            existing?</strong> What the text says: Job asks to be hidden &quot;until thy wrath be
            past,&quot; given &quot;a set time,&quot; and then &quot;remembered.&quot; How this is
            read: this is different from wanting nothing to follow death. The whole shape of the
            verse depends on there being a &quot;remember me&quot; on the other side of the hiding,
            which points to a temporary shelter, not an ending.
          </p>
          <p>
            <strong>Does &quot;who can bring a clean thing out of an unclean&quot; in verse 4
            teach that every person is sinful from birth?</strong> What the text says: Job states
            flatly that no one can produce a clean thing from an unclean source. How this is read:
            later theology about inherited sin often points to verses like this one, but in Job&apos;s
            own argument here it mainly supports his complaint that judging a short, flawed life this
            harshly seems unreasonable, not a standalone statement meant to settle the doctrine on
            its own.
          </p>
          <p>
            <strong>Does the despair in verses 18 to 22 cancel the hope Job found in verses 13 to
            15?</strong> What the text says: the chapter moves from &quot;thou shalt call, and I
            will answer thee&quot; to &quot;thou destroyest the hope of man&quot; within a few
            verses. How this is read: rather than a contradiction, many readers see this as Job
            being honest about a hope that is real but not yet settled into full confidence. A few
            chapters later, in Job 19:25, Job will say, &quot;I know that my redeemer liveth,&quot;
            with far less hesitation, suggesting the flicker in this chapter grows rather than dies,
            even though despair gets the last word here.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From Job 14
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Job 14:14</h3>
        <VerseQuote
          text="If a man die, shall he live again? all the days of my appointed time will I wait, till my change come."
          reference="Job 14:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The question the whole chapter is remembered for, asked thousands of years before anyone
          could answer it with an empty tomb.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Job 14:1</h3>
        <VerseQuote
          text="Man that is born of a woman is of few days, and full of trouble."
          reference="Job 14:1"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          One of the most quoted lines in Job, still read at funerals as an honest description of
          how brief and hard a single human life actually is.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Job 14:7</h3>
        <VerseQuote
          text="For there is hope of a tree, if it be cut down, that it will sprout again, and that the tender branch thereof will not cease."
          reference="Job 14:7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Job&apos;s saddest comparison in the chapter: a plain fact about nature, set right next to
          what does not happen to a person who dies.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Job 14:13</h3>
        <VerseQuote
          text="O that thou wouldest hide me in the grave, that thou wouldest keep me secret, until thy wrath be past, that thou wouldest appoint me a set time, and remember me!"
          reference="Job 14:13"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Not a wish to disappear. A wish for a hiding place with an end date and a promise to be
          remembered once it is over.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Job 14:19</h3>
        <VerseQuote
          text="The waters wear the stones: thou washest away the things which grow out of the dust of the earth; and thou destroyest the hope of man."
          reference="Job 14:19"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The bluntest line in the chapter, proof that Job does not force a happy ending onto a
          passage that has not earned one yet.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Job 14
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in Job chapter 14?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Job reflects on how short and fragile human life is, compares a dying man unfavorably to a
          cut down tree, wishes he could be hidden in the grave until God&apos;s wrath passes, asks
          whether a man who dies can live again, and then slides back into despair, ending on the
          thought that a dead man never learns what becomes of his own children.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What does &quot;man that is born of a woman is of few days and full of trouble&quot; mean?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It means every human life is short and mixed with hardship, without exception. Job says it
          as plain description, not self pity, comparing a person&apos;s life to a flower that
          blooms and is cut, and a shadow that cannot be held in place.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What does &quot;if a man die, shall he live again&quot; mean?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is Job asking out loud whether death is truly final. He does not answer with a clear
          doctrine, but he answers with a decision: he will wait out his appointed time for whatever
          &quot;change&quot; might be coming.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Does Job 14 teach that there is no resurrection?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. Job describes what death looks like from where he is standing, in deep grief with no
          clear answer yet given to him. The chapter holds both his doubt and a genuine hope in the
          same breath, rather than settling the question either way.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does Job compare a man to a tree in Job 14?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Because a cut down tree can still sprout new growth from its roots, while Job sees no such
          path back for a person who has died. The comparison is not flattering to human beings on
          purpose, to make the loss feel as real as it does to him.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What does &quot;no clean thing out of an unclean&quot; mean in Job 14:4?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It means no human being starts out morally clean. Job uses the idea to argue that judging
          one short, flawed human life this harshly does not make sense, since every human life
          shares the same unclean starting point.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Is Job asking to die in Job 14:13?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Not in the way that sounds. He asks to be hidden temporarily, with a set time and a
          promise to be remembered afterward, which is closer to asking for shelter than asking for
          an ending.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does Job say God destroys the hope of man?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Because after reaching for hope in verses 13 to 15, Job watches that hope wear away again
          the same way water wears down stone, and he says so honestly instead of pretending the
          hope held steady the whole time.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens after Job 14?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Job 14 closes out Job&apos;s long answer to Zophar. In Job 15, Eliphaz speaks again, and
          his tone turns noticeably sharper than his first speech, opening the second and harsher
          round of arguments between Job and his three friends.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job 14 does not resolve into either hope or despair. It holds both, honestly, in the same chapter.</p>
          <p>
            📌 <strong>Job says a tree has more visible hope than a man, and he does not soften that
            to make it sound nicer.</strong> Honesty about how bleak something feels is not the same
            as giving up on God.
          </p>
          <p>
            📌 <strong>His wish to be hidden in the grave is not a wish to disappear. It is a wish
            to be remembered on the other side of it.</strong> Even his bleakest request in this
            chapter has a future built into it.
          </p>
          <p>
            📌 <strong>The question &quot;if a man die, shall he live again&quot; gets no full
            answer in this chapter,</strong> but Scripture keeps answering it more fully as it goes,
            all the way to an empty tomb Job never lived to see.
          </p>
          <p>So here is your one next step.</p>
          <p>
            The next time your own mortality or a short life unsettles you, do not rush past it the
            way easy comfort does. Sit with Job&apos;s question as honestly as he asked it, and let
            the rest of Scripture&apos;s answer catch up to you.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
