import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("job-12-explained", {
  title: "Job 12 Explained: Job Answers All Three Friends at Once",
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

export default function JobTwelveExplainedPage() {
  return (
    <BlogPostShell
      slug="job-12-explained"
      title={<>📖 Job 12 Explained: Job Answers All Three Friends at Once</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Three friends have each taken a turn. Job answers all three of them in one breath, and he opens with sarcasm.</p>
            <p>
              <strong>Job 12 explained</strong> is Job&apos;s reply after Eliphaz, Bildad, and
              Zophar have each said their piece. Job refuses to be talked down to. He tells them
              plainly that he understands exactly what they understand, then spends the rest of the
              chapter proving it with a long, dark description of God&apos;s power, a description
              that their own tidy formula for suffering cannot survive.
            </p>
            <p>This is Job at his most cutting, and also his most theologically bold.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Job say wisdom will die with his friends?</li>
            <li>❓ Is Job really saying that robbers and wicked men prosper?</li>
            <li>❓ Why does Job tell his friends to go ask the animals?</li>
            <li>❓ What is Job trying to prove by listing everything God tears down?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Job is not denying that God is wise and strong. He is showing that God&apos;s
              wisdom and strength include tearing down the very order his friends insist God always
              protects.</strong>
            </p>
            <p>
              Here is a full walkthrough of the chapter, verse by verse: Job&apos;s opening sarcasm,
              the ache of being mocked while still calling on God, the call to ask the animals, and
              the long, unsettling list of kings, counselors, and whole nations that God topples
              without warning.
            </p>
            <p>Read slowly. This chapter does not comfort anyone. It argues.</p>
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
            <ArticleLink href="/blog/job-11-explained">Job 11</ArticleLink> was Zophar&apos;s first
            speech, and it was the harshest thing anyone had said to Job yet. Zophar called Job a
            man full of empty talk, claimed God was already punishing him less than his sins
            deserved, and offered him a bright, secure future on the condition that he confess a
            sin Job insists he has not committed. Zophar ended by splitting the world into two
            camps, the repentant who prosper and the wicked whose hope fails, with no room left over
            for a righteous man suffering for reasons that have nothing to do with hidden guilt.
          </p>
          <p>
            Job 12 opens Job&apos;s answer, and for the first time in the book he responds to all
            three friends at once instead of one at a time. <ArticleLink href="/blog/job-2-explained">
            Eliphaz, Bildad, and Zophar</ArticleLink> arrived together to comfort Job before any of
            this arguing started. By chapter 12, Job has had enough of being treated like a student
            who simply has not learned what they already know.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Job 12 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Job&apos;s Sarcastic Opening (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job does not ease into this reply. He opens by mocking the confidence of the men in front of him.</p>
        </div>
        <VerseQuote
          text="No doubt but ye are the people, and wisdom shall die with you."
          reference="Job 12:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Job is not complimenting his friends here. He is mimicking the way they have
            been talking to him, as though true wisdom exists only in their three mouths and will
            disappear the day they stop speaking.</strong> It is the sharpest line Job has spoken to
            them so far, sharper even than anything the friends have said to him.
          </p>
          <p>Then he answers their implied claim directly.</p>
        </div>
        <VerseQuote
          text="But I have understanding as well as you; I am not inferior to you: yea, who knoweth not such things as these?"
          reference="Job 12:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Job&apos;s complaint is not that his friends are wrong about God&apos;s power.
            It is that they keep explaining things to him that he already knows, as if repeating
            obvious truths somehow proves he is guilty.</strong> Everything they have said about
            God&apos;s greatness so far, Job says, is common knowledge. The disagreement was never
            there.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Mocked for Calling on God (verses 4 to 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job turns from their pride to his own painful situation.</p>
        </div>
        <VerseQuote
          text="I am as one mocked of his neighbour, who calleth upon God, and he answereth him: the just upright man is laughed to scorn."
          reference="Job 12:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>The Hebrew behind &quot;who calleth upon God, and he answereth him&quot; can
            be read as Job remembering better days, when his prayers were met and his life showed
            it.</strong> Now the very man who used to be answered has become a joke to the people
            around him, mocked for still calling himself upright.
          </p>
          <p>Job then says something that cuts straight against his friends&apos; whole argument.</p>
        </div>
        <VerseQuote
          text="He that is ready to slip with his feet is as a lamp despised in the thought of him that is at ease."
          reference="Job 12:5"
        />
        <VerseQuote
          text="The tabernacles of robbers prosper, and they that provoke God are secure; into whose hand God bringeth abundantly."
          reference="Job 12:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This is the verse that undoes Zophar&apos;s entire closing argument from the
            previous chapter.</strong> Zophar had promised that the wicked lose hope and fail. Job
            points out, from plain observation, that robbers often live comfortably and men who
            openly defy God often stay secure. The person who has slipped, meanwhile, gets treated
            with contempt by people who are simply more comfortable than he is right now.
          </p>
          <p>
            ⚠️ Job is not praising injustice or claiming God rewards wickedness on purpose. He is
            pointing out that the world does not sort neatly into suffering sinners and thriving
            saints, which is exactly the sorting his friends keep insisting on.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Ask the Animals (verses 7 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job then does something almost mocking of his own. He tells his friends to go get a lesson from creatures that cannot even talk.</p>
        </div>
        <VerseQuote
          text="But ask now the beasts, and they shall teach thee; and the fowls of the air, and they shall tell thee:"
          reference="Job 12:7"
        />
        <VerseQuote
          text="Or speak to the earth, and it shall teach thee: and the fishes of the sea shall declare unto thee."
          reference="Job 12:8"
        />
        <VerseQuote
          text="Who knoweth not in all these that the hand of the LORD hath wrought this?"
          reference="Job 12:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>Job&apos;s point is not that animals have theology.</strong> It is that the
            basic fact his friends keep lecturing him about, that the LORD&apos;s hand stands behind
            everything that happens, is so obvious that even beasts and birds and fish could be said
            to know it. The whole created order runs on this one truth, and Job never once argued
            against it.
          </p>
        </div>
        <VerseQuote
          text="In whose hand is the soul of every living thing, and the breath of all mankind."
          reference="Job 12:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Every breath belongs to God, Job&apos;s own included. This is not a man arguing that God
            does not rule the world. It is a man insisting that ruling the world is not the same
            thing as running it by the simple rulebook his friends keep quoting at him.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Ear Tries Words (verses 11 and 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job pauses on one short image before he launches into the long description that fills the rest of the chapter.</p>
        </div>
        <VerseQuote
          text="Doth not the ear try words? and the mouth taste his meat?"
          reference="Job 12:11"
        />
        <VerseQuote
          text="With the ancient is wisdom; and in length of days understanding."
          reference="Job 12:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Just as the mouth tests the taste of food before swallowing it, the ear is
            supposed to test words before accepting them.</strong> Job is telling his friends to
            actually weigh what he says rather than dismiss it because he is the one suffering.
            Verse 12 sounds at first like Job conceding that age brings wisdom, the very claim his
            older friends might lean on, but it sets up the next section rather than settling
            anything. Whatever wisdom belongs to long life, Job is about to show, it is nothing
            compared to the wisdom that belongs to God alone.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The God Who Tears Down and Shuts Up (verses 13 to 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Job begins the long hymn that makes up most of the rest of the chapter, and it opens
            with demolition, not building. Job praised God&apos;s power once already, back in{" "}
            <ArticleLink href="/blog/job-9-explained">Job 9</ArticleLink>, but that hymn stayed with
            mountains, stars, and the sea. This one turns that same power loose on kings, judges,
            and nations.
          </p>
        </div>
        <VerseQuote
          text="With him is wisdom and strength, he hath counsel and understanding."
          reference="Job 12:13"
        />
        <VerseQuote
          text="Behold, he breaketh down, and it cannot be built again: he shutteth up a man, and there can be no opening."
          reference="Job 12:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice what Job chooses first. Not God building a house, but God breaking one
            down so completely that no one can rebuild it.</strong> Not God freeing a prisoner, but
            God shutting a man in so fully that no one can open the door. Job is describing power
            that can undo things permanently, and he is speaking from inside that exact kind of
            undoing.
          </p>
        </div>
        <VerseQuote
          text="Behold, he withholdeth the waters, and they dry up: also he sendeth them out, and they overturn the earth."
          reference="Job 12:15"
        />
        <VerseQuote
          text="With him is strength and wisdom: the deceived and the deceiver are his."
          reference="Job 12:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Verse 16 is easy to misread. &quot;The deceived and the deceiver are his&quot; does
            not mean God manufactures lies. It means no one, deceiver or deceived, operates outside
            God&apos;s rule, even when human deception is doing the damage. Job is describing the
            reach of God&apos;s authority, not handing God the blame for every lie ever told.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. God Topples Every Human Power (verses 17 to 21)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job now runs through a list of the most powerful people a person could imagine, and shows God undoing every one of them.</p>
        </div>
        <VerseQuote
          text="He leadeth counsellors away spoiled, and maketh the judges fools."
          reference="Job 12:17"
        />
        <VerseQuote
          text="He looseth the bond of kings, and girdeth their loins with a girdle."
          reference="Job 12:18"
        />
        <VerseQuote
          text="He leadeth princes away spoiled, and overthroweth the mighty."
          reference="Job 12:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>&quot;Looseth the bond of kings, and girdeth their loins with a girdle&quot;
            pictures a king stripped of his royal robe and dressed instead in the plain belt of a
            servant or a captive.</strong> Counselors who are supposed to be the sharpest minds in
            the room get led away with nothing left. Judges, the people trusted to know right from
            wrong, get turned into fools. None of these men lost their position because Job&apos;s
            friends would say they deserved it. The list is simply what God is able to do to anyone.
          </p>
        </div>
        <VerseQuote
          text="He removeth away the speech of the trusty, and taketh away the understanding of the aged."
          reference="Job 12:20"
        />
        <VerseQuote
          text="He poureth contempt upon princes, and weakeneth the strength of the mighty."
          reference="Job 12:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Verse 20 is pointed directly at the thing Job&apos;s friends have been
            leaning on the whole book: age and trustworthiness.</strong> Zophar and Bildad have both
            treated long life and a reputation for steady speech as proof of reliable wisdom. Job
            says God can strip exactly that away from exactly those people, whenever he chooses.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. God Leaves Nations Groping in the Dark (verses 22 to 25)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job widens the picture one more time, from individual people to whole nations.</p>
        </div>
        <VerseQuote
          text="He discovereth deep things out of darkness, and bringeth out to light the shadow of death."
          reference="Job 12:22"
        />
        <VerseQuote
          text="He increaseth the nations, and destroyeth them: he enlargeth the nations, and straiteneth them again."
          reference="Job 12:23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Nations rising and nations shrinking, a pattern any reader of ancient history already
            knew, is treated here as God&apos;s doing rather than random chance or human skill
            alone. The same hand that can expose secrets hidden in darkness can also expand an empire
            and then narrow it right back down.
          </p>
        </div>
        <VerseQuote
          text="He taketh away the heart of the chief of the people of the earth, and causeth them to wander in a wilderness where there is no way."
          reference="Job 12:24"
        />
        <VerseQuote
          text="They grope in the dark without light, and he maketh them to stagger like a drunken man."
          reference="Job 12:25"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Job ends the hymn on leaders who cannot even find a path, groping like drunk
            men in the dark.</strong> He does not land on a tidy moral. He lands on disorder, the
            exact thing his friends keep insisting God would never allow to happen without a clear,
            readable reason. Job&apos;s point is that God&apos;s wisdom is real, but it is not a
            wisdom his friends can fully map or predict, and his own unexplained suffering fits
            inside that same unmapped space.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions Job 12 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Is Job saying wicked people always prosper?</strong> What the text says: Job 12:6
            says &quot;the tabernacles of robbers prosper, and they that provoke God are secure.&quot;
            How this is read: Job is describing what he actually sees around him, not laying down a
            universal rule. He is correcting his friends&apos; claim that suffering always proves
            guilt and ease always proves innocence, not claiming the opposite rule instead.
          </p>
          <p>
            <strong>Does Job 12:16, &quot;the deceived and the deceiver are his,&quot; mean God
            causes lying and deception himself?</strong> What the text says: both the deceiver and
            the one deceived belong to God. How this is read: this states the reach of God&apos;s
            authority over everyone, not the authorship of their sin. The rest of Scripture is clear
            that God does not lie and is not the source of deceit, even while nothing escapes his
            rule.
          </p>
          <p>
            <strong>Is Job really saying animals and fish understand theology?</strong> What the text
            says: Job tells his friends to ask the beasts, the birds, the earth, and the fish, who
            will &quot;teach&quot; and &quot;declare&quot; that the LORD&apos;s hand made all things.
            How this is read: this is a rhetorical device, not a claim about animal intelligence.
            Job means the truth is so plain and universal that it could be said to be written into
            creation itself.
          </p>
          <p>
            <strong>Is Job 12&apos;s sarcasm toward his friends sinful?</strong> What the text says:
            Job opens by telling them wisdom will die with them, language dripping with scorn. How
            this is read: the book never condemns Job for this particular tone, though it is sharper
            than anything he has said before. Scripture elsewhere does warn against contempt toward
            others, so this remains one honest data point in a very long, very human argument, not a
            model response to imitate line for line.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From Job 12
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Job 12:10</h3>
        <VerseQuote
          text="In whose hand is the soul of every living thing, and the breath of all mankind."
          reference="Job 12:10"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A sweeping statement of God&apos;s authority over every living creature, spoken by a man
          in the middle of the worst suffering of his life, not in spite of it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Job 12:6</h3>
        <VerseQuote
          text="The tabernacles of robbers prosper, and they that provoke God are secure; into whose hand God bringeth abundantly."
          reference="Job 12:6"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The single verse that most directly challenges the simple suffering equals guilt formula
          Job&apos;s three friends have been repeating at him since chapter 4.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Job 12:14</h3>
        <VerseQuote
          text="Behold, he breaketh down, and it cannot be built again: he shutteth up a man, and there can be no opening."
          reference="Job 12:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The opening line of Job&apos;s long hymn about God&apos;s power, and it begins with
          demolition rather than building, setting the tone for everything that follows.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Job 12:22</h3>
        <VerseQuote
          text="He discovereth deep things out of darkness, and bringeth out to light the shadow of death."
          reference="Job 12:22"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A reminder that nothing stays permanently hidden from God, even the deepest darkness,
          words Job speaks without yet knowing his own story will end with a direct answer from God.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Job 12:25</h3>
        <VerseQuote
          text="They grope in the dark without light, and he maketh them to stagger like a drunken man."
          reference="Job 12:25"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The closing image of Job&apos;s hymn, leaders who cannot find their own way, left exactly
          where Job himself feels he is standing right now.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Job 12
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in Job chapter 12?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Job answers all three friends at once for the first time in the book. He mocks their
          confidence, points out that robbers and wicked men often live secure and comfortable
          lives, and then delivers a long description of God tearing down kings, counselors,
          judges, and whole nations without warning.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;wisdom shall die with you&quot; mean in Job 12:2?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is sarcasm. Job is mimicking the way his friends have been talking to him, as if they
          alone hold the only wisdom worth having, rather than actually claiming they are wise.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does Job tell his friends to ask the animals in Job 12:7 and 8?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          To say that the point they keep lecturing him with, that God&apos;s hand stands behind
          everything, is so obvious that even beasts, birds, and fish could be said to know it. Job
          never disputed that truth in the first place.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Does Job 12:6 contradict what Job&apos;s friends have been saying?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes, directly. Eliphaz, Bildad, and Zophar have all argued that suffering proves guilt and
          prosperity proves righteousness. Job points to robbers who prosper and wicked men who stay
          secure as evidence that life does not sort that cleanly.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does it mean that God &quot;girdeth&quot; kings with a girdle in Job 12:18?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It pictures a king stripped of his royal clothing and dressed instead in the plain belt of
          a servant or captive, a vivid image of God removing royal authority completely.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does Job list nations rising and falling in Job 12:23?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          To widen his argument from individual people to entire peoples. If God can expand and then
          shrink whole nations, no human life, including Job&apos;s own, is too small or too large to
          be outside that same rule.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is Job losing faith in Job 12, or making a theological argument?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He is arguing, not walking away. Every verse in this chapter still assumes God is real,
          powerful, and in charge. Job&apos;s fight is with his friends&apos; formula for reading
          that power, not with God&apos;s existence or authority.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens after Job 12?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Job continues the same speech into Job 13, telling his friends he knows as much as they do
          and accusing them of speaking lies on God&apos;s behalf, before turning to address God
          directly once again.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job 12 is not a chapter about losing faith in God&apos;s power. It is a chapter about refusing a tidy explanation for it.</p>
          <p>
            📌 <strong>Knowing that God is wise and strong does not mean you can predict exactly
            what that wisdom and strength will do next.</strong> Job&apos;s hymn lists kings toppled,
            judges made fools, and whole nations left groping in the dark, proof that God&apos;s
            rule includes far more disorder than his friends&apos; simple formula could admit.
          </p>
          <p>
            📌 <strong>Observing that the wicked sometimes prosper is not the same as envying
            them.</strong> Job says it plainly because it is true, and because it breaks the easy
            logic that comfort always equals innocence.
          </p>
          <p>
            If you have ever sat with{" "}
            <ArticleLink href="/blog/why-does-god-allow-suffering">a question about why God allows
            suffering</ArticleLink>{" "}
            that nobody around you could answer honestly, Job 12 shows you are not the first person
            to notice that the world resists simple explanations.
          </p>
          <p>So here is your one next step.</p>
          <p>
            The next time you are tempted to explain someone else&apos;s hardship with a tidy
            formula, read Job 12:6 first, and let it slow you down.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
