import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("job-5-explained", {
  title: "Job 5 Explained: Eliphaz's Advice to Accept God's Correction",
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

export default function JobFiveExplainedPage() {
  return (
    <BlogPostShell
      slug="job-5-explained"
      title={<>📖 Job 5 Explained: Eliphaz&apos;s Advice to Accept God&apos;s Correction</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Eliphaz is not finished. He just moves from a haunting vision to a closing argument.</p>
            <p>
              <strong>Job 5 explained</strong> is the back half of Eliphaz&apos;s first speech, the
              part where he stops describing what he saw in the night and starts telling Job exactly
              what to do about his suffering. Turn to God, he says. Accept the correction. Trust that
              a God who reverses fortunes this often will not leave you broken forever.
            </p>
            <p>Some of it is true. All of it is aimed at a man Eliphaz has already misjudged.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Who are the saints Eliphaz dares Job to call on?</li>
            <li>❓ Does being born unto trouble mean suffering is simply fate?</li>
            <li>❓ Is it true that God&apos;s correction always means happiness?</li>
            <li>❓ Does any of what Eliphaz promises in this chapter actually happen to Job?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Almost every line in Job 5 could sit comfortably in a psalm of praise. The
              danger is not the theology. It is who Eliphaz is handing it to, and why.</strong>
            </p>
            <p>
              Here is a full walkthrough of the chapter, verse by verse: the dare Eliphaz throws at
              Job&apos;s grief, the fate he claims always catches up with fools, the advice he says he
              would follow himself, and the long list of blessings he promises a corrected man.
            </p>
            <p>Read slowly. This chapter rewards a second look more than almost any other in Job.</p>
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
            <ArticleLink href="/blog/job-4-explained">Job 4</ArticleLink> opened Eliphaz&apos;s first
            speech. He reminded Job that Job himself had spent years comforting other grieving
            people, then stated the rule he has built his whole life on: the innocent never truly
            perish. He backed that claim with a frightening night vision, a spirit he could not name
            or describe clearly, whose voice declared that no human being is pure before God.
          </p>
          <p>
            Chapter 4 ended mid argument, with Eliphaz having only laid the groundwork. Job 5
            continues the very same speech without a pause. There is no new scene, no new speaker,
            no break in the conversation. Eliphaz simply moves from what he saw in the dark to what
            he thinks Job should now do about it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Job 5 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Dare Aimed at Job&apos;s Grief (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Eliphaz opens the second half of his speech with a challenge, not a comfort.</p>
        </div>
        <VerseQuote
          text="Call now, if there be any that will answer thee; and to which of the saints wilt thou turn?"
          reference="Job 5:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Eliphaz is daring Job to find anyone, human or heavenly, who will take his
            side.</strong> The &quot;saints&quot; here are almost certainly holy ones in heaven, the
            same kind of beings called the sons of God in the opening chapters of the book, not
            canonized believers in the later church sense. Eliphaz is implying that no heavenly
            court will hear an appeal from a man under this kind of judgment.
          </p>
          <p>He follows the dare with an example from his own observation.</p>
        </div>
        <VerseQuote
          text="For wrath killeth the foolish man, and envy slayeth the silly one."
          reference="Job 5:2"
        />
        <VerseQuote
          text="I have seen the foolish taking root: but suddenly I cursed his habitation."
          reference="Job 5:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Eliphaz claims to have watched this pattern play out himself. A foolish man seems
            settled and secure, then disaster lands on his household without warning. He is building
            his case on personal experience, not just inherited proverbs, and he wants Job to notice
            the timing, how sudden the fall came for the man in his story.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The Fate Eliphaz Says Always Catches Up (verses 4 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>He spells out what that sudden fall looked like for the fool&apos;s family.</p>
        </div>
        <VerseQuote
          text="His children are far from safety, and they are crushed in the gate, neither is there any to deliver them."
          reference="Job 5:4"
        />
        <VerseQuote
          text="Whose harvest the hungry eateth up, and taketh it even out of the thorns, and the robber swalloweth up their substance."
          reference="Job 5:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Children crushed, a harvest stolen, a household stripped bare.</strong> Job has
            just lived through almost this exact list in{" "}
            <ArticleLink href="/blog/job-1-explained">Job 1</ArticleLink>, and Eliphaz surely knows
            it. Whether he intends the comparison or not, describing a fool&apos;s downfall in words
            that echo Job&apos;s own loss puts an accusation in the room neither man has to speak out
            loud.
          </p>
          <p>Then Eliphaz steps back to a wider principle about suffering in general.</p>
        </div>
        <VerseQuote
          text="Although affliction cometh not forth of the dust, neither doth trouble spring out of the ground;"
          reference="Job 5:6"
        />
        <VerseQuote
          text="Yet man is born unto trouble, as the sparks fly upward."
          reference="Job 5:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Verse 7 is one of the most quoted lines in the whole book, and it cuts in two
            directions at once.</strong> Trouble is not random, Eliphaz says, the way weeds are not
            random in a field. It is as certain as sparks rising from a fire. Taken alone that is
            simply true of every human life since{" "}
            <ArticleLink href="/blog/genesis-3-explained">Genesis 3</ArticleLink>. But said to Job
            right now, it also quietly shrinks his specific disaster down to ordinary human trouble,
            as if nothing unusual has actually happened to him at all.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. What Eliphaz Would Do in Job&apos;s Place (verses 8 to 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Eliphaz now turns from observation to advice, telling Job what he himself would do.</p>
        </div>
        <VerseQuote
          text="I would seek unto God, and unto God would I commit my cause:"
          reference="Job 5:8"
        />
        <VerseQuote
          text="Which doeth great things and unsearchable; marvellous things without number:"
          reference="Job 5:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 On its own this is excellent counsel, and it turns out later in the book to be
            exactly what Job is already doing. What follows is a list of the great things Eliphaz
            has in mind, each one a picture of God reversing a fixed situation.
          </p>
        </div>
        <VerseQuote
          text="Who giveth rain upon the earth, and sendeth waters upon the fields:"
          reference="Job 5:10"
        />
        <VerseQuote
          text="To set up on high those that be low; that those which mourn may be exalted to safety."
          reference="Job 5:11"
        />
        <VerseQuote
          text="He disappointeth the devices of the crafty, so that their hands cannot perform their enterprise."
          reference="Job 5:12"
        />
        <VerseQuote
          text="He taketh the wise in their own craftiness: and the counsel of the froward is carried headlong."
          reference="Job 5:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Rain on dry fields, the low lifted up, the crafty outsmarted by their own cleverness.
            Every example is a picture of God overturning whoever seems to hold the advantage.{" "}
            <strong>Froward</strong> means stubborn or willfully contrary, the kind of person who
            twists everything toward their own gain. Verse 13 is quoted centuries later almost word
            for word in the New Testament, when Paul warns the Corinthian church that God takes the
            wise in their own craftiness.
          </p>
          <p>Eliphaz finishes this section by naming who finally benefits from all this reversing.</p>
        </div>
        <VerseQuote
          text="They meet with darkness in the day time, and grope in the noonday as in the night."
          reference="Job 5:14"
        />
        <VerseQuote
          text="But he saveth the poor from the sword, from their mouth, and from the hand of the mighty."
          reference="Job 5:15"
        />
        <VerseQuote
          text="So the poor hath hope, and iniquity stoppeth her mouth."
          reference="Job 5:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The clever grope in broad daylight while the powerless are rescued from the
            sword.</strong> Eliphaz is describing a God who rearranges every normal order of
            strength. The trouble is not the picture of God. It is the unspoken suggestion riding
            underneath it, that Job currently stands with the clever and the mighty rather than with
            the poor God rescues.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Happy Is the Man Whom God Corrects (verses 17 to 26)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Eliphaz now reaches the verse his whole speech has been building toward.</p>
        </div>
        <VerseQuote
          text="Behold, happy is the man whom God correcteth: therefore despise not thou the chastening of the Almighty:"
          reference="Job 5:17"
        />
        <VerseQuote
          text="For he maketh sore, and bindeth up: he woundeth, and his hands make whole."
          reference="Job 5:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This is good theology, stated well.</strong> Centuries later, Hebrews 12
            quotes almost this exact idea when it says the Lord chastens those he loves. Correction
            from God is never the same thing as abandonment by God. The hand that wounds in this
            verse is the same hand that heals. The problem is not the principle. It is Eliphaz
            handing it to a man the reader already knows is not being corrected for any sin at
            all.
          </p>
          <p>Eliphaz then spends eight verses promising exactly what that correction leads to.</p>
        </div>
        <VerseQuote
          text="He shall deliver thee in six troubles: yea, in seven there shall no evil touch thee."
          reference="Job 5:19"
        />
        <VerseQuote
          text="In famine he shall redeem thee from death: and in war from the power of the sword."
          reference="Job 5:20"
        />
        <VerseQuote
          text="Thou shalt be hid from the scourge of the tongue: neither shalt thou be afraid of destruction when it cometh."
          reference="Job 5:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>Six troubles, yea in seven</strong> is a Hebrew way of saying however many
            troubles come, none will land. Eliphaz lists them out: famine, war, slander, and in the
            next verses, destruction and wild beasts.
          </p>
        </div>
        <VerseQuote
          text="At destruction and famine thou shalt laugh: neither shalt thou be afraid of the beasts of the earth."
          reference="Job 5:22"
        />
        <VerseQuote
          text="For thou shalt be in league with the stones of the field: and the beasts of the field shall be at peace with thee."
          reference="Job 5:23"
        />
        <VerseQuote
          text="And thou shalt know that thy tabernacle shall be in peace; and thou shalt visit thy habitation, and shalt not sin."
          reference="Job 5:24"
        />
        <VerseQuote
          text="Thou shalt know also that thy seed shall be great, and thine offspring as the grass of the earth."
          reference="Job 5:25"
        />
        <VerseQuote
          text="Thou shalt come to thy grave in a full age, like as a shock of corn cometh in in his season."
          reference="Job 5:26"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>A peaceful home, a thriving family, a long life that ends like ripe grain
            gathered at harvest, not cut down early.</strong> Set this list beside{" "}
            <ArticleLink href="/blog/job-3-explained">Job 3</ArticleLink>, where Job wished he had
            died the moment he was born. Eliphaz is offering Job the opposite of everything Job just
            said he wanted. Whether Job can hear that as comfort or as pressure depends entirely on
            whether he believes he is actually being corrected for something.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. &quot;We Have Searched It, So It Is&quot; (verse 27)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Eliphaz closes with a claim that his whole speech has already been tested and proven.</p>
        </div>
        <VerseQuote
          text="Lo this, we have searched it, so it is; hear it, and know thou it for thy good."
          reference="Job 5:27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice the plural. &quot;We have searched it,&quot; not &quot;I.&quot;</strong>{" "}
            Eliphaz is not presenting one man&apos;s private opinion. He is speaking for an entire
            tradition of accumulated wisdom, generations of people who watched life closely and
            drew the same conclusions he has. That is exactly what makes his error so easy to miss.
            He is not careless. He is confidently wrong, backed by what looks like careful research.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions Job 5 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Who are the saints Eliphaz mentions in verse 1?</strong> What the text says: Job
            5:1 asks Job to call on &quot;any that will answer thee,&quot; and &quot;which of the
            saints.&quot; How this is read: the Hebrew word pictures holy ones, almost certainly
            heavenly beings rather than departed human believers, the same category as the sons of
            God who appear before the Lord in Job 1 and 2. Eliphaz is saying no court in heaven will
            take Job&apos;s appeal, which turns out later in the book to be exactly backward.
          </p>
          <p>
            <strong>Does &quot;man is born unto trouble&quot; mean suffering should never be
            questioned?</strong> What the text says: verse 7 states trouble is as certain for a human
            being as sparks rising from a fire. How this is read: the statement is true as a general
            description of life after Eden. The danger is using a true general statement to settle a
            specific case. Job 1 and 2 already told the reader that Job&apos;s disaster was not
            ordinary trouble but a targeted test, something verse 7 cannot account for on its own.
          </p>
          <p>
            <strong>Is Job 5:17, that God&apos;s correction brings happiness, actually true?</strong>{" "}
            What the text says: &quot;happy is the man whom God correcteth,&quot; followed by the
            promise that the same hand that wounds also heals. How this is read: later Scripture
            agrees with the principle itself. Hebrews 12:5 and 6 quote nearly identical language
            about the Lord chastening those he loves. The failure in Job 5 is not the theology. It is
            applying a verse about correcting sin to a man the book has already declared blameless.
          </p>
          <p>
            <strong>Did any of the blessings Eliphaz promises in verses 19 to 26 ever happen to
            Job?</strong> What the text says: Eliphaz promises peace, family, and a long life ending
            in old age. How this is read: remarkably, most of it does come true by the end of the
            book. Job 42 records God giving him twice what he had, new children, and a death at a
            full age after many more years. The twist is that it happens because God restores Job
            directly, not because Eliphaz&apos;s diagnosis of hidden sin was ever correct.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From Job 5
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Job 5:17</h3>
        <VerseQuote
          text="Behold, happy is the man whom God correcteth: therefore despise not thou the chastening of the Almighty:"
          reference="Job 5:17"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          True theology, aimed at the wrong moment. Centuries later Hebrews 12 echoes almost the same
          idea, about those God truly does correct, which was never Job&apos;s situation.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Job 5:7</h3>
        <VerseQuote
          text="Yet man is born unto trouble, as the sparks fly upward."
          reference="Job 5:7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          One of the most quoted lines in the book, true of every human life, and used here to
          quietly shrink a very specific disaster down to something ordinary.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Job 5:8 and 9</h3>
        <VerseQuote
          text="I would seek unto God, and unto God would I commit my cause: Which doeth great things and unsearchable; marvellous things without number:"
          reference="Job 5:8 and 9"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Advice that turns out to be exactly right, even if Eliphaz does not yet know Job is already
          doing it, just without the explanation Eliphaz assumes he needs.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Job 5:19</h3>
        <VerseQuote
          text="He shall deliver thee in six troubles: yea, in seven there shall no evil touch thee."
          reference="Job 5:19"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A promise of total deliverance, offered to a man already in the middle of more trouble
          than Eliphaz has yet admitted he cannot explain.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Job 5:27</h3>
        <VerseQuote
          text="Lo this, we have searched it, so it is; hear it, and know thou it for thy good."
          reference="Job 5:27"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The closing confidence of an entire tradition, not just one man, which is exactly why it
          is so hard for Job to argue against and so important for the book to eventually correct.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Job 5
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in Job chapter 5?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Eliphaz finishes his first speech to Job. He dares Job to find anyone who will take his
          side, describes the sudden ruin he claims always falls on fools, tells Job what he himself
          would do in his place, seek God, and lists a long string of blessings that come to anyone
          who accepts God&apos;s correction instead of resisting it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who are the saints in Job 5:1?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Almost certainly heavenly beings, the same category as the sons of God who appear before
          the Lord in Job 1 and 2, not departed human believers in the later church sense. Eliphaz
          is asking which of them Job thinks will answer his case.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;man is born unto trouble, as the sparks fly upward&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It means trouble is as certain in human life as sparks rising from a fire, never random
          like weeds growing by chance. Eliphaz uses it to argue that suffering follows a fixed,
          predictable order rather than striking people arbitrarily.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is Job 5:7 saying nobody should question their suffering?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. The verse states a true general fact about life after Eden, but it cannot settle a
          specific case on its own. The rest of the book shows that Job&apos;s disaster was not
          ordinary trouble, which is exactly what Eliphaz&apos;s general rule misses.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;happy is the man whom God correcteth&quot; mean in Job 5:17?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It means that when God disciplines someone for wrongdoing, the discipline is ultimately a
          mercy, not a punishment with no purpose, because the same hand that wounds also heals. The
          principle is sound. Eliphaz simply applies it to a man the book has already called
          blameless.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Does Hebrews quote Job 5:17?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Not directly as a quotation, but Hebrews 12:5 and 6 teach almost the identical idea, that
          the Lord chastens those he loves and that enduring correction is a sign of being treated as
          a true son rather than being rejected.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;he shall deliver thee in six troubles, yea in seven&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is a Hebrew way of saying however many troubles come, whether six, seven, or any number
          at all, none of them will succeed against the person God is protecting. It is a promise of
          total and repeated rescue, not a literal count of exactly seven dangers.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did the blessings Eliphaz promises in Job 5 ever happen to Job?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Remarkably, most of them do, by the end of the book. Job 42 describes God giving him twice
          what he had before, new children, and a long life that ends in old age, exactly the kind of
          restoration Eliphaz describes here. The difference is that it happens through God&apos;s
          own direct restoration of Job, not because Eliphaz&apos;s theory about hidden sin was ever
          right.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is Eliphaz&apos;s advice in Job 5 good advice?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Much of it, taken as general wisdom about God&apos;s character, is genuinely good advice,
          especially the call in verses 8 and 9 to seek God and commit your cause to him. The problem
          is never the theology by itself. It is Eliphaz aiming true statements about correction and
          discipline at a man who, the reader already knows, is not being corrected for sin at all.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens after Job 5?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Eliphaz&apos;s first speech ends with Job 5. Job finally answers him starting in chapter 6,
          defending the weight of his own grief and pushing back directly against the assumptions
          Eliphaz has built across both chapters.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job 5 is the hardest kind of wrong to spot, because so much of it is right.</p>
          <p>
            📌 <strong>True doctrine can still be misapplied.</strong> Correction, discipline, and
            trouble as part of human life are all real biblical ideas. None of them were ever meant
            for a man the book has already declared blameless.
          </p>
          <p>
            📌 <strong>Confidence is not the same thing as being correct.</strong> &quot;We have
            searched it, so it is&quot; sounds like careful research. It still leads Eliphaz
            somewhere the rest of the book will eventually have to undo.
          </p>
          <p>
            You have probably heard someone quote a true verse at exactly the wrong moment in your
            own life, or caught yourself doing it to someone else without noticing.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Before you offer someone a verse about correction, ask first whether they are actually
            being corrected, or simply suffering. {" "}
            <ArticleLink href="/blog/why-does-god-allow-suffering">Why God allows
            suffering</ArticleLink> still has no full answer by this point in{" "}
            <ArticleLink href="/blog/who-was-job">Job&apos;s story</ArticleLink>, and the difference
            between the two questions is exactly what Eliphaz keeps missing.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
