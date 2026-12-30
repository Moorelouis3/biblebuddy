import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("job-4-explained", {
  title: "Job 4 Explained: Eliphaz Answers With a Warning and a Vision",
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

export default function JobFourExplainedPage() {
  return (
    <BlogPostShell
      slug="job-4-explained"
      title={<>📖 Job 4 Explained: Eliphaz Answers With a Warning and a Vision</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Job finally stopped talking. Now someone else starts.</p>
            <p>
              <strong>Job 4 explained</strong> is the chapter where the longest silence in the
              Bible finally breaks from the other side. Eliphaz, the first of Job&apos;s three
              friends to speak, opens gently, reminding Job of all the people he has comforted
              over the years. Then the chapter turns. Eliphaz lays out a rule he has always
              trusted, backs it with a strange vision he says came to him in the night, and leaves
              Job with a question hanging in the air that the rest of the book will spend chapter
              after chapter trying to answer.
            </p>
            <p>You may have heard someone use this same kind of reasoning on you, or on someone you love.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Is Eliphaz right that the innocent never actually perish?</li>
            <li>❓ Where did his night vision come from, and was it really from God?</li>
            <li>❓ Is Eliphaz trying to help Job, or quietly accusing him?</li>
            <li>❓ Does this chapter prove Job did something wrong after all?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Eliphaz says nothing false about God&apos;s holiness in this chapter. He
              says something false about Job, by assuming his rule has no exceptions.</strong>
            </p>
            <p>
              Here is a full walkthrough of the chapter, verse by verse: Eliphaz&apos;s careful
              opening, the rule about suffering he has leaned on his whole life, the vision that
              shook him in the dark, and the message he says a voice spoke over him that night.
            </p>
            <p>Read slowly. This chapter is where good theology starts being used the wrong way.</p>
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
            <ArticleLink href="/blog/job-1-explained">Job 1</ArticleLink> and{" "}
            <ArticleLink href="/blog/job-2-explained">Job 2</ArticleLink> stripped Job of his
            children, his wealth, and his health in two separate disasters, and both chapters
            insist on the same verdict: Job did not sin. Three friends then arrived and sat with
            him on the ground for seven full days without speaking a single word.
          </p>
          <p>
            That silence ended in <ArticleLink href="/blog/job-3-explained">Job 3</ArticleLink>,
            when Job finally opened his mouth, not to curse God, but to curse the day he was born.
            He wished he had died at birth, pictured the grave as rest, and admitted he had always
            quietly feared something like this would happen. Nobody answered him. Job 4 is the
            answer, and Eliphaz is the one who gives it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Job 4 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Eliphaz Tests the Water (verses 1 to 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Eliphaz the Temanite is named first among the three friends, and he opens carefully.</p>
        </div>
        <VerseQuote
          text="If we assay to commune with thee, wilt thou be grieved? but who can withhold himself from speaking?"
          reference="Job 4:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Assay</strong> simply means to try or attempt. Eliphaz asks Job&apos;s
            permission before he even begins, but notice the second half of the verse. He is also
            telling Job that seven days of silence has reached its limit. Someone has to speak.
          </p>
          <p>Then he reminds Job of exactly who Job has always been to other people.</p>
        </div>
        <VerseQuote
          text="Behold, thou hast instructed many, and thou hast strengthened the weak hands. Thy words have upholden him that was falling, and thou hast strengthened the feeble knees."
          reference="Job 4:3 and 4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This is not flattery. Eliphaz is stating a fact everyone in the room already
            knows.</strong> Job has spent years comforting other grieving people, teaching them,
            holding them up when their own knees gave out. The friend who always had the right
            words for everyone else is now the one on the ground.
          </p>
          <p>Then the tone shifts, and the real question arrives.</p>
        </div>
        <VerseQuote
          text="But now it is come upon thee, and thou faintest; it toucheth thee, and thou art troubled. Is not this thy fear, thy confidence, thy hope, and the uprightness of thy ways?"
          reference="Job 4:5 and 6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Eliphaz is asking Job to lean on the very things he always told other people to
            lean on: his fear of God, his hope, his uprightness. It reads almost like
            encouragement. But underneath it sits an assumption Eliphaz has not stated out loud
            yet, that a genuinely upright man should not be faint under something like this.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The Rule Eliphaz Has Always Trusted (verses 7 to 11)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Eliphaz now states the belief that will shape everything his friends say for the rest of the book.</p>
        </div>
        <VerseQuote
          text="Remember, I pray thee, who ever perished, being innocent? or where were the righteous cut off?"
          reference="Job 4:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>That is a rhetorical question with only one acceptable answer in Eliphaz&apos;s
            mind: nobody, ever.</strong> He has watched life long enough, he believes, to see a
            fixed pattern, suffering only ever lands on the guilty. He backs it up with a farming
            picture next.
          </p>
        </div>
        <VerseQuote
          text="Even as I have seen, they that plow iniquity, and sow wickedness, reap the same."
          reference="Job 4:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Then he moves from farming to the most feared predator in the region.</p>
        </div>
        <VerseQuote
          text="The roaring of the lion, and the voice of the fierce lion, and the teeth of the young lions, are broken. The old lion perisheth for lack of prey, and the stout lion's whelps are scattered abroad."
          reference="Job 4:10 and 11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Even the lion, the strongest and loudest creature Eliphaz can picture, eventually
            goes hungry and falls apart once God&apos;s judgment catches up to it. His point is
            simple. Power and ferocity do not save anyone from the consequences of wickedness, not
            even a lion. The logic sounds airtight. The problem is where Eliphaz will take it next.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A Vision in the Night (verses 12 to 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Eliphaz does not rest his case on observation alone. He now tells Job about something
            far stranger that happened to him personally.
          </p>
        </div>
        <VerseQuote
          text="Now a thing was secretly brought to me, and mine ear received a little thereof. In thoughts from the visions of the night, when deep sleep falleth on men,"
          reference="Job 4:12 and 13"
        />
        <VerseQuote
          text="Fear came upon me, and trembling, which made all my bones to shake."
          reference="Job 4:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Whatever happened to Eliphaz, it did not feel peaceful. Fear and trembling arrived
            before any message did. Then comes the strangest moment in the whole chapter.
          </p>
        </div>
        <VerseQuote
          text="Then a spirit passed before my face; the hair of my flesh stood up: It stood still, but I could not discern the form thereof: an image was before mine eyes, there was silence, and I heard a voice, saying,"
          reference="Job 4:15 and 16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice how little Eliphaz can actually describe.</strong> A spirit passes.
            His hair stands up. He cannot make out a shape. There is only silence, and then a
            voice. He is building his entire theology for Job on an encounter he himself can barely
            put into words.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. What the Voice Said (verses 17 to 21)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The voice finally speaks, and its message is about how small every human being is next to God.</p>
        </div>
        <VerseQuote
          text="Shall mortal man be more just than God? shall a man be more pure than his maker?"
          reference="Job 4:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            No honest reader can disagree with that question. No human being is more just or more
            pure than God. The voice keeps building the case downward from there.
          </p>
        </div>
        <VerseQuote
          text="Behold, he put no trust in his servants; and his angels he charged with folly:"
          reference="Job 4:18"
        />
        <VerseQuote
          text="How much less in them that dwell in houses of clay, whose foundation is in the dust, which are crushed before the moth?"
          reference="Job 4:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>Houses of clay</strong> means human bodies, formed from dust and destined to
            return to it. If God does not fully trust even his angels, the argument runs, how much
            less should he trust creatures made of clay, so fragile a moth can crush them. The
            voice finishes with a bleak summary of human life.
          </p>
        </div>
        <VerseQuote
          text="They are destroyed from morning to evening: they perish for ever without any regarding it. Doth not their excellency which is in them go away? they die, even without wisdom."
          reference="Job 4:20 and 21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Here the chapter stops, mid argument. Eliphaz has not yet told Job directly that he has
            sinned. He has built a foundation, every human is impure before God and fragile before
            death, and he will keep building on it when his speech continues into chapter 5.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions Job 4 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Is Eliphaz right that the innocent never perish?</strong> What the text says:
            Job 4:7 states it as settled fact, something Eliphaz has watched happen his whole life.
            How this is read: the book as a whole says otherwise. Job 1 and 2 already told the
            reader plainly that Job was blameless before any of this happened, and much later, God
            himself rebukes Eliphaz by name for not speaking rightly about him, the way Job did.
            Eliphaz&apos;s rule describes how suffering usually works in a fallen world, but Job
            himself is the exception that breaks it.
          </p>
          <p>
            <strong>Where did Eliphaz&apos;s vision come from?</strong> What the text says: Job 4
            never names the spirit or says it came from God. It only describes fear, trembling, a
            form Eliphaz could not discern, and a voice. How this is read: this is genuinely
            disputed. Some readers take it as a real but limited revelation. Others note how
            differently God speaks later in the book, out of a whirlwind, directly and by name,
            and wonder whether a vague, frightening, unnamed spirit in the dark is the kind of
            messenger God typically sends. Scripture does not resolve the question here, and no
            later chapter confirms the vision as true revelation.
          </p>
          <p>
            <strong>Is Eliphaz trying to help Job, or accusing him?</strong> What the text says:
            his opening in verses 3 and 4 praises Job honestly, and nothing in chapter 4 directly
            says Job sinned. How this is read: most readers notice the undertow beneath the
            kindness. Reminding a suffering man that he always told others to stay strong, then
            asking whether his own uprightness should not be holding him up now, can comfort and
            wound in the very same sentence.
          </p>
          <p>
            <strong>Does this chapter prove Job sinned?</strong> What the text says: Job 4 states a
            general principle about human suffering and human impurity before God. It does not
            claim any specific sin of Job&apos;s. How this is read: Eliphaz is laying groundwork
            here that he and his friends will build on for many chapters, but the book keeps that
            accusation implicit in chapter 4 itself. The direct charges come later.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From Job 4
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Job 4:7</h3>
        <VerseQuote
          text="Remember, I pray thee, who ever perished, being innocent? or where were the righteous cut off?"
          reference="Job 4:7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The core claim of Eliphaz&apos;s whole speech, and of the three friends&apos; theology for
          the rest of the book. It sounds wise until Job himself becomes the exception that
          proves it wrong.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Job 4:17</h3>
        <VerseQuote
          text="Shall mortal man be more just than God? shall a man be more pure than his maker?"
          reference="Job 4:17"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A true statement delivered by an uncertain messenger. The question itself still stands
          at the center of the whole book, even if Eliphaz is the wrong person to be asking it of
          Job right now.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Job 4:3 and 4</h3>
        <VerseQuote
          text="Behold, thou hast instructed many, and thou hast strengthened the weak hands. Thy words have upholden him that was falling, and thou hast strengthened the feeble knees."
          reference="Job 4:3 and 4"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A reminder that comforting others is easier than carrying your own grief. The man who
          always knew what to say to the broken is now the one who is broken.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Job 4:8</h3>
        <VerseQuote
          text="Even as I have seen, they that plow iniquity, and sow wickedness, reap the same."
          reference="Job 4:8"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A true picture of how sin usually works, turned into a rule with no exceptions. The
          rest of Job shows what happens when a true principle gets stretched further than it was
          meant to go.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Job 4:19</h3>
        <VerseQuote
          text="How much less in them that dwell in houses of clay, whose foundation is in the dust, which are crushed before the moth?"
          reference="Job 4:19"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          One of the most vivid pictures of human frailty anywhere in the Old Testament. A body
          formed from dust, fragile enough for a moth to crush it, and yet the very thing God still
          bends down to speak with.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Job 4
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in Job chapter 4?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Eliphaz the Temanite breaks seven days of silence to answer Job. He opens by praising
          Job for comforting others in the past, then states his core belief that the innocent
          never truly perish, backs it with a night vision of a spirit and a voice, and closes
          with the voice&apos;s message about how fragile and impure every human being is before
          God.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Eliphaz in the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Eliphaz is identified as a Temanite, from Teman, a region connected to Edom in the Old
          Testament. He is the first of Job&apos;s three friends to speak, and his two speeches,
          Job 4 and 5, then again later in the book, set the tone that Bildad and Zophar largely
          follow.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;assay to commune&quot; mean in Job 4:2?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Assay is an older word for try or attempt. Eliphaz is asking Job for permission to
          attempt a conversation, while also signaling that the group&apos;s silence has reached
          its limit and someone has to speak.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is Eliphaz&apos;s argument in Job 4 correct?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Parts of it are, and parts of it are not. His statements about God&apos;s holiness and
          human frailty in verses 17 to 21 are true on their own. His claim in verse 7 that the
          innocent never perish is the part the rest of the book pushes back against, since Job
          himself is innocent and is perishing in front of everyone.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was Eliphaz&apos;s night vision in Job 4?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Eliphaz describes deep sleep, sudden fear and trembling, a spirit passing before his
          face, his hair standing up, an image he could not identify, and then a voice speaking
          over the silence. It is one of the eeriest scenes in the whole Old Testament.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Eliphaz&apos;s vision really from God?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The chapter never says. It names only a spirit and a voice, with no claim that God
          himself sent it. Readers disagree, and the contrast with how God speaks to Job directly
          later in the book, out of a whirlwind, leads many to read this vision with real caution.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;houses of clay&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is a picture of the human body, formed from dust the way Genesis describes, and
          fragile enough to be crushed by something as small as a moth. The phrase sits inside the
          vision&apos;s larger point about how little any human stands before his maker.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Does Job 4 prove that Job sinned?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. The chapter states a general principle and describes human impurity in general
          terms, without naming any specific sin of Job&apos;s. Eliphaz is laying the groundwork
          for arguments that get more direct in later chapters.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does Eliphaz bring up lions in Job 4?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He uses the lion, the strongest predator he can picture, to argue that even raw power
          cannot outrun the consequences of wickedness. If the fiercest lion eventually starves
          and scatters, his logic goes, nobody wicked escapes judgment forever.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens after Job 4?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Eliphaz is not finished. His speech continues straight into Job 5, where he urges Job to
          seek God and describes the blessings that come to a man God corrects, before Job finally
          answers him in chapters 6 and 7.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job 4 is unsettling for a reason most readers do not expect.</p>
          <p>
            📌 <strong>Eliphaz is not a villain quoting lies.</strong> Almost everything he says
            about God&apos;s holiness and human frailty is true. The danger is not in his theology.
            It is in treating a general pattern as a rule with no exceptions.
          </p>
          <p>
            📌 <strong>A true principle can still be aimed at the wrong person.</strong> &quot;The
            innocent never perish&quot; sounds like wisdom, right up until it is said to a man the
            reader already knows is innocent and perishing.
          </p>
          <p>
            You have probably had someone use good theology on you at the wrong moment, or caught
            yourself doing the same thing to someone grieving in front of you.
          </p>
          <p>So here is your one next step.</p>
          <p>
            The next time you sit with someone in pain, check whether you are comforting them the
            way Eliphaz opened, verses 3 and 4, or building a case against them the way he closed.{" "}
            <ArticleLink href="/blog/who-was-job">Job&apos;s story</ArticleLink> keeps showing that
            the right words said the wrong way still cost something, and{" "}
            <ArticleLink href="/blog/why-does-god-allow-suffering">why God allows
            suffering</ArticleLink> is a question this chapter raises but does not answer.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
