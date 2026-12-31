import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("job-8-explained", {
  title: "Job 8 Explained: Bildad's Harsh Answer and the Spider's Web",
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

export default function JobEightExplainedPage() {
  return (
    <BlogPostShell
      slug="job-8-explained"
      title={<>📖 Job 8 Explained: Bildad&apos;s Harsh Answer and the Spider&apos;s Web</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A second friend finally speaks, and he is not gentler than the first.</p>
            <p>
              <strong>Job 8 explained</strong> is Bildad the Shuhite&apos;s first answer to Job,
              and he opens by comparing Job&apos;s words to a strong wind, then says something
              Eliphaz never dared say out loud: that Job&apos;s children most likely died for
              their own sin. He spends the rest of the chapter building a case from nature and
              tradition, ending on a picture of hope as fragile as a spider&apos;s web.
            </p>
            <p>Where Eliphaz leaned on a vision, Bildad leans on what everyone already assumes.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Did Bildad really say Job&apos;s children deserved to die?</li>
            <li>❓ What does the rush and the flag in verse 11 actually mean?</li>
            <li>❓ Why does Bildad appeal to &quot;the former age&quot; instead of his own eyes?</li>
            <li>❓ Does Bildad&apos;s promise in verse 21 ever come true for Job?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Bildad never once uses Job&apos;s name. He only talks about what happens
              to people in general, and leaves Job to apply it to himself.</strong>
            </p>
            <p>
              Here is a full walkthrough of the chapter, verse by verse: the accusation about
              Job&apos;s children, the appeal to the wisdom of earlier generations, the plant and
              spider pictures Bildad builds his whole argument on, and the conditional blessing he
              dangles at the end.
            </p>
            <p>Read slowly. This is correct theology aimed at the wrong target.</p>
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
            <ArticleLink href="/blog/job-7-explained">Job 7</ArticleLink> closed Job&apos;s first
            answer to Eliphaz. Job stopped arguing with his friends partway through and turned to
            speak straight at God, comparing his sleepless nights to a hired laborer&apos;s endless
            shift, asking why God watched him as closely as a dangerous sea creature, and ending
            with a plea for pardon before his short life ran out. Eliphaz never got a reply to
            that.
          </p>
          <p>
            Job 8 is Bildad&apos;s turn. He is the second of Job&apos;s three friends, and he waits
            for Job to finish, then answers with none of the slow buildup Eliphaz used. He goes
            straight at Job&apos;s words, calling them wind, before he has said a single comforting
            sentence.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Job 8 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Job&apos;s Words Called a Strong Wind (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Bildad opens with a question, not a greeting.</p>
        </div>
        <VerseQuote
          text="Then answered Bildad the Shuhite, and said, How long wilt thou speak these things? and how long shall the words of thy mouth be like a strong wind?"
          reference="Job 8:1 and 2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Bildad hears Job&apos;s raw honesty in chapters 6 and 7 and calls it
            noise.</strong> A strong wind moves a lot of air and leaves nothing behind. That is
            Bildad&apos;s verdict on everything Job just said straight to God, the hired servant,
            the weaver&apos;s shuttle, the plea to be let alone. To Bildad it is all just loud talk.
          </p>
          <p>He follows the insult with a question meant to sound unanswerable.</p>
        </div>
        <VerseQuote
          text="Doth God pervert judgment? or doth the Almighty pervert justice?"
          reference="Job 8:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>No, God does not pervert justice.</strong> That statement, on its own, is
            true, and nothing in the rest of the Bible contradicts it. The problem is what Bildad
            does with it next. He treats it as proof that Job&apos;s suffering must be a fair,
            earned verdict, which is a much bigger leap than the plain statement actually supports.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. A Hard Line About Job&apos;s Children (verse 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Bildad&apos;s very next sentence is the hardest in the whole chapter.</p>
        </div>
        <VerseQuote
          text="If thy children have sinned against him, and he have cast them away for their transgression;"
          reference="Job 8:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Bildad is talking about Job&apos;s ten sons and daughters, all of whom died
            together in one afternoon</strong> back in{" "}
            <ArticleLink href="/blog/job-1-explained">Job 1</ArticleLink>, when a great wind
            collapsed the house they were feasting in. Bildad was not there for that. He has no
            new information. He simply reasons backward from his own rule, if something bad
            happened to them, it must have been their own sin that caused it, and says it to a
            father who just buried all ten of his children in a single day.
          </p>
          <p>
            Bildad frames it as an &quot;if,&quot; which has led some readers to soften the verse.
            But the whole speech that follows only makes sense if Bildad believes the if is true. He
            is not raising a hypothetical. He is explaining what he is confident actually happened.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A Conditional Offer of Restoration (verses 5 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Having explained the children, Bildad turns to Job himself, and his tone shifts to something closer to an offer.</p>
        </div>
        <VerseQuote
          text="If thou wouldest seek unto God betimes, and make thy supplication to the Almighty;"
          reference="Job 8:5"
        />
        <VerseQuote
          text="If thou wert pure and upright; surely now he would awake for thee, and make the habitation of thy righteousness prosperous."
          reference="Job 8:6"
        />
        <VerseQuote
          text="Though thy beginning was small, yet thy latter end should greatly increase."
          reference="Job 8:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Verse 7 is almost word for word what actually happens to Job at the end of
            the book.</strong> <ArticleLink href="/blog/who-was-job">Job&apos;s story</ArticleLink>{" "}
            closes with his latter days blessed more than his beginning. Bildad is not wrong about
            the outcome. He is wrong about the condition he attaches to it, that Job must first
            prove himself pure, as if Job&apos;s suffering were evidence he currently is not.
          </p>
          <p>
            👀 The phrase &quot;if thou wert pure and upright&quot; is the quiet accusation hiding
            inside what sounds like encouragement. Bildad is not sure Job is pure right now. That
            doubt is the whole engine of his speech.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. An Appeal to the Wisdom of Earlier Generations (verses 8 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Instead of a vision like Eliphaz had, Bildad reaches for a different kind of authority.</p>
        </div>
        <VerseQuote
          text="For enquire, I pray thee, of the former age, and prepare thyself to the search of their fathers:"
          reference="Job 8:8"
        />
        <VerseQuote
          text="(For we are but of yesterday, and know nothing, because our days upon earth are a shadow:)"
          reference="Job 8:9"
        />
        <VerseQuote
          text="Shall not they teach thee, and tell thee, and utter words out of their heart?"
          reference="Job 8:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>Bildad admits his own generation is too short lived to know much on its
            own, a shadow compared to the fathers who came before.</strong> His solution is to lean
            entirely on inherited tradition instead. That is not automatically wrong. Scripture
            often values the wisdom passed down through generations. But tradition repeated with
            total confidence is still only as reliable as the assumption behind it, and Bildad&apos;s
            tradition assumes suffering always tracks with sin.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Rush, the Flag, and a Fast Withering (verses 11 to 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Bildad now builds his case out of plants, the first of two nature pictures in this chapter.</p>
        </div>
        <VerseQuote
          text="Can the rush grow up without mire? can the flag grow without water?"
          reference="Job 8:11"
        />
        <VerseQuote
          text="Whilst it is yet in his greenness, and not cut down, it withereth before any other herb."
          reference="Job 8:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>The rush and the flag are marsh reeds, papyrus type plants that only grow in
            wet mud.</strong> Cut them off from water and they do not slowly decline the way an oak
            might. They wither first, faster than ordinary dry land plants, because their whole
            life depended on a source they never controlled. Bildad then names exactly who this
            picture is aimed at.
          </p>
        </div>
        <VerseQuote
          text="So are the paths of all that forget God; and the hypocrite's hope shall perish:"
          reference="Job 8:13"
        />
        <VerseQuote
          text="Whose hope shall be cut off, and whose trust shall be a spider's web."
          reference="Job 8:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>A spider&apos;s web looks like real structure until you actually lean on
            it.</strong> It is one of the most memorable images in the whole book, a hope that
            appears to hold weight and gives way the instant anything real is set on it. Bildad
            says that is what the hypocrite&apos;s confidence amounts to. He never uses the word
            hypocrite for Job directly, but there is no one else in the room his argument could be
            about.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. A House That Will Not Stand (verses 15 to 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Bildad stretches the spider&apos;s web picture into a house that cannot hold up.</p>
        </div>
        <VerseQuote
          text="He shall lean upon his house, but it shall not stand: he shall hold it fast, but it shall not endure."
          reference="Job 8:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ The word &quot;house&quot; here would land hard on Job, whose own house collapsed
            and killed his children in chapter 1. Whether Bildad intends the echo or not, the
            picture of a man leaning on a house that gives way sits uncomfortably close to Job&apos;s
            own story.
          </p>
          <p>He widens the picture to a plant thriving in full sun before its sudden end.</p>
        </div>
        <VerseQuote
          text="He is green before the sun, and his branch shooteth forth in his garden."
          reference="Job 8:16"
        />
        <VerseQuote
          text="His roots are wrapped about the heap, and seeth the place of stones."
          reference="Job 8:17"
        />
        <VerseQuote
          text="If he destroy him from his place, then it shall deny him, saying, I have not seen thee."
          reference="Job 8:18"
        />
        <VerseQuote
          text="Behold, this is the joy of his way, and out of the earth shall others grow."
          reference="Job 8:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>The ground itself denies ever knowing the plant once it is gone, and other
            growth simply takes its place.</strong> Bildad is describing a complete erasure, not
            just a death. The wicked man&apos;s whole mark on the world, in Bildad&apos;s picture,
            disappears as if he had never been there at all, and life around him carries on
            indifferent to the loss.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. A Conditional Promise to Close the Speech (verses 20 to 22)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Bildad ends where he started, with a flat rule about how God operates.</p>
        </div>
        <VerseQuote
          text="Behold, God will not cast away a perfect man, neither will he help the evil doers:"
          reference="Job 8:20"
        />
        <VerseQuote
          text="Till he fill thy mouth with laughing, and thy lips with rejoicing."
          reference="Job 8:21"
        />
        <VerseQuote
          text="They that hate thee shall be clothed with shame; and the dwelling place of the wicked shall come to nought."
          reference="Job 8:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Bildad closes on a genuinely kind sounding promise, laughter and rejoicing
            for Job, shame for his enemies.</strong> But it still hangs entirely on the unproven
            premise sitting underneath the whole chapter, that Job&apos;s current suffering proves
            he has not yet been found perfect. Bildad never once addresses Job by name in this
            entire speech. He talks about hypocrites, wicked men, and perfect men in general terms,
            and leaves Job to decide which category fits him.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions Job 8 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Did Bildad really accuse Job&apos;s dead children of causing their own
            deaths?</strong> What the text says: verse 4 states, as an &quot;if,&quot; that Job&apos;s
            children sinned and God cast them away for it. How this is read: the conditional
            wording has led some readers to treat it gently, but the rest of Bildad&apos;s speech
            only makes sense if he believes this is exactly what happened. He is applying his fixed
            rule, that suffering always proves sin, to the deaths of ten specific people, in front
            of their grieving father.
          </p>
          <p>
            <strong>Is Bildad&apos;s core theology wrong, that God will not cast away a perfect man
            or help the wicked?</strong> What the text says: verse 20 states this as settled fact.
            How this is read: taken as a general statement about God&apos;s justice, it is true, and
            it even matches how Job&apos;s own story ends in{" "}
            <ArticleLink href="/blog/who-was-job">Job 42</ArticleLink>. The error is not the
            theology itself. It is Bildad&apos;s certainty that he can read Job&apos;s current
            suffering as proof of which category Job belongs in, before the full story has played
            out.
          </p>
          <p>
            <strong>Why does Bildad lean on tradition instead of his own experience, like Eliphaz
            did with his vision?</strong> What the text says: verses 8 to 10 call his own
            generation a shadow and point Job toward &quot;the former age&quot; instead. How this is
            read: each friend argues from a different source of authority, a private vision for
            Eliphaz, inherited tradition for Bildad, which shows the book is not just answering one
            bad argument. It is showing that confident certainty about suffering can be built on
            several different foundations and still land in the same wrong place.
          </p>
          <p>
            <strong>Does anything Bildad says in this chapter actually come true for Job?</strong>{" "}
            What the text says: verse 7 promises Job&apos;s latter end will greatly increase, and
            verse 21 promises his mouth will be filled with laughing. How this is read: both of
            these happen, almost word for word, by the end of the book. The book is not saying
            Bildad&apos;s facts about God&apos;s goodness were false. It is saying his timing and
            his reason for saying them, that Job had to first prove himself pure, were wrong. Job
            is restored because God vindicates him, not because Job met Bildad&apos;s condition.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From Job 8
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Job 8:3</h3>
        <VerseQuote
          text="Doth God pervert judgment? or doth the Almighty pervert justice?"
          reference="Job 8:3"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A true statement about God&apos;s character, used here as the first step in an argument
          that goes somewhere Scripture never actually takes it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Job 8:7</h3>
        <VerseQuote
          text="Though thy beginning was small, yet thy latter end should greatly increase."
          reference="Job 8:7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Almost exactly what happens to Job by the final chapter, spoken here as a conditional
          promise rather than the certainty it turns out to be.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Job 8:11 and 12</h3>
        <VerseQuote
          text="Can the rush grow up without mire? can the flag grow without water? Whilst it is yet in his greenness, and not cut down, it withereth before any other herb."
          reference="Job 8:11 and 12"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A sharp picture of a life that looks healthy only because its real source has not yet
          been cut off, the first of two plant images Bildad builds his whole case on.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Job 8:14</h3>
        <VerseQuote
          text="Whose hope shall be cut off, and whose trust shall be a spider's web."
          reference="Job 8:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          One of the most quoted lines in the book, a hope that looks like structure until
          something real is set on it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Job 8:20</h3>
        <VerseQuote
          text="Behold, God will not cast away a perfect man, neither will he help the evil doers:"
          reference="Job 8:20"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Bildad&apos;s closing conviction, true as a general statement about God&apos;s character,
          misapplied as a verdict on a man whose story is nowhere near finished.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Job 8
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in Job chapter 8?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Bildad the Shuhite gives his first answer to Job. He calls Job&apos;s words a strong
          wind, suggests Job&apos;s children died for their own sin, appeals to the wisdom of
          earlier generations, compares a hypocrite&apos;s hope to a spider&apos;s web, and closes
          with a conditional promise of restored joy if Job is actually pure.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Bildad the Shuhite?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He is the second of Job&apos;s three friends who come to comfort him. Shuhite likely
          points to descent from Shuah, a son of Abraham through Keturah in Genesis 25, placing
          Bildad from a region east of Israel, like Job himself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Bildad say Job&apos;s children deserved to die?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He comes very close to it. Verse 4 frames it as an &quot;if,&quot; but the rest of his
          argument only works if he believes it is true, that Job&apos;s ten children died because
          they had sinned against God.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does the rush and the flag mean in Job 8:11?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          They are marsh reeds that only grow in wet mud. Bildad uses them to argue that anyone
          whose life depends on something other than God will wither fast, the moment that source
          dries up, faster even than an ordinary plant.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;trust shall be a spider&apos;s web&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It pictures a confidence that looks like real support but cannot hold any actual weight.
          Bildad says that is what the hope of anyone who forgets God amounts to, convincing to
          look at, worthless to lean on.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does Bildad appeal to &quot;the former age&quot; in Job 8:8?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He admits his own generation&apos;s days are a shadow and knows little on its own, so he
          points Job to the accumulated wisdom of earlier generations instead of a personal
          experience, the way Eliphaz leaned on his vision in Job 4.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is Bildad&apos;s theology in this chapter wrong?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Not as general statements. God does not pervert justice, and He does not abandon the
          upright. The error is applying that true theology as a verdict on Job&apos;s specific
          suffering, treating pain as proof of guilt before the story has finished playing out.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Does Bildad&apos;s promise about laughter and rejoicing come true?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Almost exactly, by the end of the book. But it happens because God restores Job after
          vindicating him, not because Job ever met the condition Bildad attaches to it in this
          chapter, proving himself pure to Bildad&apos;s satisfaction.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How is Bildad different from Eliphaz?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Eliphaz built his case on a personal night vision in Job 4. Bildad builds his on
          inherited tradition and nature imagery instead, and he is noticeably blunter, naming
          Job&apos;s dead children directly where Eliphaz never did.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens after Job 8?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Job answers Bildad in Job 9 and 10, agreeing that no one can be truly just before God,
          but arguing that God&apos;s overwhelming power makes a fair hearing for a human being
          feel impossible to get.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job 8 is true theology spoken by the wrong mouth, at the wrong moment, about the wrong man.</p>
          <p>
            📌 <strong>Correct statements about God can still be cruel when aimed at the wrong
            target.</strong> Bildad says little here that is false about God&apos;s character. He
            is simply certain he knows why Job is suffering, and he is wrong about that.
          </p>
          <p>
            📌 <strong>A hope that only impresses from a distance is the one Scripture compares to
            a spider&apos;s web.</strong> Bildad meant that as a warning for Job. It is worth
            testing your own hope the same way, not by how it looks, but by whether it holds weight.
          </p>
          <p>
            You have probably heard someone explain your pain to you with true sounding words that
            still landed wrong, the way Bildad&apos;s words land on Job.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Before you explain someone else&apos;s suffering with a rule, even a true one, ask
            whether you actually know their story, or only your own theory about how suffering is
            supposed to work.{" "}
            <ArticleLink href="/blog/job-7-explained">Job&apos;s own words</ArticleLink> are still
            waiting for someone in the room willing to ask instead of assume.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
