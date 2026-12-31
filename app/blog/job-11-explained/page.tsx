import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("job-11-explained", {
  title: "Job 11 Explained: Zophar's Harshest Rebuke of Job",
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

export default function JobElevenExplainedPage() {
  return (
    <BlogPostShell
      slug="job-11-explained"
      title={<>📖 Job 11 Explained: Zophar&apos;s Harshest Rebuke of Job</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Two friends have already spoken. Now the third one steps in, and he does not hold back.</p>
            <p>
              <strong>Job 11 explained</strong> is Zophar the Naamathite&apos;s first speech, and it
              is the sharpest thing anyone has said to Job so far. Where Eliphaz was gentle and
              Bildad leaned on tradition, Zophar simply calls Job a man full of empty talk who is
              mocking everyone around him. Then he says something no one else in the book has dared
              to say out loud. God is already punishing Job less than Job actually deserves.
            </p>
            <p>This is not comfort. It is a courtroom speech aimed at a grieving man.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ What does Zophar mean when he says God exacts less than Job&apos;s iniquity deserves?</li>
            <li>❓ Why does Zophar compare man to a wild donkey&apos;s colt?</li>
            <li>❓ Is the bright future Zophar promises in this chapter ever true for Job?</li>
            <li>❓ Why is Zophar the harshest of Job&apos;s three friends?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Zophar says true things about God that turn cruel the moment he aims them
              at a specific suffering man and assumes they prove Job&apos;s guilt.</strong>
            </p>
            <p>
              Here is a full walkthrough of the chapter, verse by verse: Zophar&apos;s opening
              accusation, his wish that God would speak, the unsearchable height and depth of God,
              his call to repentance, and the bright future he promises Job if he will only confess.
            </p>
            <p>Read slowly. This chapter shows how correct theology can still land as an accusation.</p>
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
            <ArticleLink href="/blog/job-10-explained">Job 10</ArticleLink> ended with Job asking
            God for nothing more than a short truce. He had just described God&apos;s own hands
            forming him in the womb, then accused those same hands of hunting him like a lion. The
            chapter closed with Job asking to be left alone long enough to catch his breath before
            death, which he pictured as a land with no light and no order.
          </p>
          <VerseQuote
            text="A land of darkness, as darkness itself; and of the shadow of death, without any order, and where the light is as darkness."
            reference="Job 10:22"
          />
          <p>
            Job has now spent two full chapters answering Bildad, and his friends have heard enough
            to decide he needs correcting, not comforting.{" "}
            <ArticleLink href="/blog/job-2-explained">Eliphaz, Bildad, and Zophar</ArticleLink> all
            arrived together at the start of the book to mourn with Job, but by chapter 11 the
            mourning has fully given way to argument. Zophar is the last of the three to speak, and
            he waited the longest to say the hardest thing.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Job 11 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Zophar&apos;s Opening Accusation (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Zophar does not ease into his speech. He opens with a question that is really a verdict.</p>
        </div>
        <VerseQuote
          text="Should not the multitude of words be answered? and should a man full of talk be justified?"
          reference="Job 11:2"
        />
        <VerseQuote
          text="Should thy lies make men hold their peace? and when thou mockest, shall no man make thee ashamed?"
          reference="Job 11:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Zophar calls Job&apos;s grief filled speeches lies and mocking in the same
            breath.</strong> Eliphaz had hinted at Job&apos;s guilt. Bildad had raised Job&apos;s
            dead children as evidence. Zophar skips straight past hints and names Job a liar to his
            face, in front of the other two friends.
          </p>
          <p>
            📌 <strong>Notice what Zophar treats as proof: the sheer length of what Job has said.</strong>{" "}
            A man full of talk cannot be right, in Zophar&apos;s mind, simply because he talks so
            much. Volume becomes evidence of guilt.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Zophar Wishes God Would Speak (verses 4 to 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Zophar quotes a claim he says Job has made, then answers it with the harshest line in the chapter.</p>
        </div>
        <VerseQuote
          text="For thou hast said, My doctrine is pure, and I am clean in thine eyes."
          reference="Job 11:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Job never actually said this in those exact words.</strong> He said he was
            not wicked in the secret, deliberate sense his friends meant. Zophar sharpens that into
            a claim of total purity, which is easier to knock down.
          </p>
          <p>Then Zophar says what he wishes would happen.</p>
        </div>
        <VerseQuote
          text="But oh that God would speak, and open his lips against thee;"
          reference="Job 11:5"
        />
        <VerseQuote
          text="And that he would shew thee the secrets of wisdom, that they are double to that which is! Know therefore that God exacteth of thee less than thine iniquity deserveth."
          reference="Job 11:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This is the boldest sentence any of the three friends has spoken.</strong>{" "}
            Zophar does not say Job might be guilty. He says Job is already getting off easy, that
            whatever Job has suffered is less than his actual sins deserve. He claims to know the
            size of a debt only God could see.
          </p>
          <p>
            ⚠️ Zophar is confident enough in his theology to fill in the one blank the whole book
            refuses to fill in for the reader: exactly why Job is suffering.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Can Job Search Out God? (verses 7 to 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Zophar shifts from Job&apos;s guilt to God&apos;s vastness, and here his words turn true.</p>
        </div>
        <VerseQuote
          text="Canst thou by searching find out God? canst thou find out the Almighty unto perfection?"
          reference="Job 11:7"
        />
        <VerseQuote
          text="It is as high as heaven; what canst thou do? deeper than hell; what canst thou know?"
          reference="Job 11:8"
        />
        <VerseQuote
          text="The measure thereof is longer than the earth, and broader than the sea."
          reference="Job 11:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>Heaven, hell, earth, and sea are Zophar&apos;s way of saying God has no
            edges a man can walk around.</strong> You cannot measure Him the way you measure a
            field or a sea voyage. On its own, this is good theology, and it sits close to what Job
            himself already said about God&apos;s power back in{" "}
            <ArticleLink href="/blog/job-9-explained">Job 9</ArticleLink>.
          </p>
          <p>
            The problem is not this truth. The problem is what Zophar does with it next.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. If God Shuts Up, Who Can Open It? (verses 10 to 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Zophar turns God&apos;s vastness into a warning aimed straight at Job.</p>
        </div>
        <VerseQuote
          text="If he cut off, and shut up, or gather together, then who can hinder him?"
          reference="Job 11:10"
        />
        <VerseQuote
          text="For he knoweth vain men: he seeth wickedness also; will he not then consider it?"
          reference="Job 11:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Zophar implies that whatever God has done to Job, no one has any standing to
            question it, because God already sees the wickedness that explains it.</strong> The
            logic only works if Job really is hiding something, which is exactly the point Job keeps
            denying.
          </p>
          <p>Then Zophar adds one more line, aimed at Job&apos;s character in general.</p>
        </div>
        <VerseQuote
          text="For vain man would be wise, though man be born like a wild ass's colt."
          reference="Job 11:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>A wild donkey&apos;s colt is untamed by nature, running where it pleases
            with no sense of limits.</strong> Zophar says that is what every person is born as, a
            creature that thinks itself wise while being fundamentally undisciplined. It is a real
            observation about human pride in general, applied here as a quiet insult to Job
            specifically.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Zophar&apos;s Call to Repent (verses 13 to 15)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Having built his case, Zophar finally tells Job what to do about it.</p>
        </div>
        <VerseQuote
          text="If thou prepare thine heart, and stretch out thine hands toward him;"
          reference="Job 11:13"
        />
        <VerseQuote
          text="If iniquity be in thine hand, put it far away, and let not wickedness dwell in thy tabernacles."
          reference="Job 11:14"
        />
        <VerseQuote
          text="For then shalt thou lift up thy face without spot; yea, thou shalt be stedfast, and shalt not fear:"
          reference="Job 11:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Each verse starts with the same word, if. Zophar is offering Job a condition, not a
            comfort. Put away the iniquity he assumes is there, and Job can lift his face again
            without shame.
          </p>
          <p>
            ⚠️ <strong>The call itself is not wrong.</strong> Scripture really does call people to
            put away sin and seek God with a prepared heart. What makes it land wrong here is the
            assumption underneath it, that Job has some specific, hidden iniquity he is simply
            refusing to name.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The Bright Future Zophar Promises (verses 16 to 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Zophar paints a picture of exactly what repentance will buy Job, and it is vivid.</p>
        </div>
        <VerseQuote
          text="Because thou shalt forget thy misery, and remember it as waters that pass away:"
          reference="Job 11:16"
        />
        <VerseQuote
          text="And thine age shall be clearer than the noonday: thou shalt shine forth, thou shalt be as the morning."
          reference="Job 11:17"
        />
        <VerseQuote
          text="And thou shalt be secure, because there is hope; yea, thou shalt dig about thee, and thou shalt take thy rest in safety."
          reference="Job 11:18"
        />
        <VerseQuote
          text="Also thou shalt lie down, and none shall make thee afraid; yea, many shall make suit unto thee."
          reference="Job 11:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>Forgotten misery, a noonday brightness, safe rest, and crowds coming to ask
            Job for favor.</strong> It is a genuinely beautiful picture, and it is not fiction.
            Years later, the end of the book does restore Job in ways that echo this exact language.
            The trouble with Zophar&apos;s version is the price tag he puts on it. He makes
            restoration conditional on a confession Job has no actual sin to make.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. A Warning for the Wicked (verse 20)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Zophar closes with a single verse that draws the line he has been drawing all speech long.</p>
        </div>
        <VerseQuote
          text="But the eyes of the wicked shall fail, and they shall not escape, and their hope shall be as the giving up of the ghost."
          reference="Job 11:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Zophar ends by splitting the whole world into two outcomes, and leaves Job
            to work out which side of the line he is standing on.</strong> Repent, and gain the
            bright future of verses 16 to 19. Stay wicked, and your hope fails with you. Zophar
            never considers a third option, a righteous man suffering for reasons that have nothing
            to do with his own sin.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions Job 11 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Does Job 11:6 really say Job deserves worse than he is getting?</strong> What
            the text says: Zophar tells Job that God &quot;exacteth of thee less than thine iniquity
            deserveth.&quot; How this is read: this is Zophar&apos;s own claim, not a statement the
            book confirms. At the very end of Job, God tells Eliphaz directly that the three friends
            have not spoken of Him what is right, as Job did, so this verse stands as an example of
            confident speech that turns out to be wrong.
          </p>
          <p>
            <strong>Is Zophar&apos;s picture of God in verses 7 to 9 inaccurate?</strong> What the
            text says: God is higher than heaven, deeper than hell, longer than the earth, and
            broader than the sea. How this is read: this part is sound. The rest of Scripture agrees
            that God&apos;s greatness is beyond full human comprehension. The chapter is not a case
            of bad theology being used against Job. It is a case of true theology being aimed
            wrongly.
          </p>
          <p>
            <strong>Why does Zophar promise Job a restored future if repentance is based on a false
            charge?</strong> What the text says: verses 16 to 19 promise Job forgotten misery,
            brightness, safety, and honor if he repents. How this is read: the promise itself
            reflects a real pattern Scripture supports elsewhere, genuine repentance does lead
            toward restoration, but Zophar misapplies it by assuming Job&apos;s suffering already
            proves the guilt that would make repentance necessary.
          </p>
          <p>
            <strong>Is comparing man to a wild donkey&apos;s colt in verse 12 meant as an insult?</strong>{" "}
            What the text says: &quot;vain man would be wise, though man be born like a wild
            ass&apos;s colt.&quot; How this is read: it is a general statement about human nature
            tending toward untamed pride, which Job&apos;s own book never disputes about people in
            general. Said in this setting, right after accusing Job of lying, it functions as an
            insult even if the underlying claim about human nature is broader than Job alone.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From Job 11
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Job 11:7</h3>
        <VerseQuote
          text="Canst thou by searching find out God? canst thou find out the Almighty unto perfection?"
          reference="Job 11:7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          One of the most quoted lines in the whole book, asking whether a human mind can ever fully
          map out who God is. The honest answer the rest of Scripture gives is no, and that is meant
          to humble, not discourage.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Job 11:6</h3>
        <VerseQuote
          text="And that he would shew thee the secrets of wisdom, that they are double to that which is! Know therefore that God exacteth of thee less than thine iniquity deserveth."
          reference="Job 11:6"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The sharpest accusation any friend makes in the entire book, and one God later says was
          not right about Job at all.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Job 11:12</h3>
        <VerseQuote
          text="For vain man would be wise, though man be born like a wild ass's colt."
          reference="Job 11:12"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A memorable picture of untamed human pride, true as a general statement about people, used
          here to question Job&apos;s own wisdom.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Job 11:18</h3>
        <VerseQuote
          text="And thou shalt be secure, because there is hope; yea, thou shalt dig about thee, and thou shalt take thy rest in safety."
          reference="Job 11:18"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Zophar&apos;s promise of safety and hope, offered on a condition Job cannot meet because
          the sin it assumes is not actually there.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Job 11:20</h3>
        <VerseQuote
          text="But the eyes of the wicked shall fail, and they shall not escape, and their hope shall be as the giving up of the ghost."
          reference="Job 11:20"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Zophar&apos;s closing line, drawing a hard border between the righteous and the wicked
          that leaves no room for a righteous man suffering for other reasons.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Job 11
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in Job chapter 11?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Zophar the Naamathite gives his first speech, the harshest of any friend so far. He accuses
          Job of lying and mocking, says God is already punishing Job less than he deserves, praises
          God&apos;s unsearchable greatness, and calls Job to repent in exchange for a restored,
          secure future.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who is Zophar the Naamathite?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Zophar is the third of Job&apos;s three friends, named from Naamah, a place not identified
          with certainty today. He is the sharpest spoken of the three and speaks only twice in the
          book, here in Job 11 and again in Job 20.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;God exacteth of thee less than thine iniquity deserveth&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Zophar is telling Job that his suffering, bad as it is, is actually a mercy compared to
          what his sins truly deserve. It is Zophar&apos;s own confident claim, and it is later
          corrected when God tells the friends they have not spoken rightly about Him.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does it mean that man is born like a wild ass&apos;s colt?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It pictures a person as naturally untamed and prone to think himself wise without real
          grounds for it. Zophar uses it as a general statement about human pride, aimed in context
          at Job.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Does Job 11 teach that God&apos;s greatness cannot be known at all?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It teaches that God cannot be fully searched out or measured by a human mind, not that He
          cannot be known at all. The rest of Scripture shows God revealing real, trustworthy things
          about Himself even while remaining beyond full human comprehension.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is the promise in Job 11:16 to 19 ever true for Job?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Job is restored at the end of the book in ways that echo this language, but not because he
          confessed the sin Zophar assumed was there. His restoration follows a direct encounter with
          God, not Zophar&apos;s formula.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why is Zophar harsher than Eliphaz and Bildad?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The book never explains why, but the pattern across the three speeches builds in
          intensity. Eliphaz appeals to a vision, Bildad to tradition, and Zophar simply states
          Job&apos;s guilt as settled fact.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Zophar right about anything in this chapter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. His description of God as unsearchable, higher than heaven and deeper than hell, is
          accurate and matches how the rest of Scripture speaks of God. His error is not his
          theology but applying it to prove Job must be guilty.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens after Job 11?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Job answers all three friends at once in Job 12, opening with a sharp line of his own,
          that wisdom will not die with them, before turning again to defend himself and question
          why the wicked so often seem to prosper.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job 11 is a warning about how true words can still do real damage.</p>
          <p>
            📌 <strong>Correct theology aimed at the wrong target still wounds.</strong> Zophar
            says real things about God&apos;s vastness and still manages to accuse an innocent man
            of hidden sin in the same breath.
          </p>
          <p>
            📌 <strong>A conditional comfort is not really comfort.</strong> Zophar&apos;s promise
            of restoration in verses 16 to 19 sounds beautiful until you notice it is only offered
            on the condition of a confession Job cannot honestly make.
          </p>
          <p>
            If you have ever had someone turn{" "}
            <ArticleLink href="/blog/why-does-god-allow-suffering">a real question about why God
            allows suffering</ArticleLink>{" "}
            into an accusation about your own character, Job 11 shows that this is not a new
            problem. It has been happening to suffering people since Job sat in the ashes.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Before you answer someone in pain with an explanation for their suffering, ask whether
            you actually know the reason, or whether, like Zophar, you are only certain you do.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
