import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("job-6-explained", {
  title: "Job 6 Explained: Job Answers Eliphaz and Names His Pain",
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

export default function JobSixExplainedPage() {
  return (
    <BlogPostShell
      slug="job-6-explained"
      title={<>📖 Job 6 Explained: Job Answers Eliphaz and Names His Pain</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Two chapters of Eliphaz. Job has heard enough.</p>
            <p>
              <strong>Job 6 explained</strong> is Job&apos;s first answer to any of his three
              friends, and it is not the humble agreement Eliphaz seemed to expect. Job asks for
              his grief to be weighed on a scale, compares his friends to a desert stream that
              looks full in winter and vanishes the moment anyone actually needs water from it,
              and dares them to show him exactly where he has sinned.
            </p>
            <p>He is not calm here. He is wounded, and he says so in plain words.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Job want his suffering weighed in a balance?</li>
            <li>❓ Is it a sin for Job to ask God to let him die?</li>
            <li>❓ What is the point of the wild ass and the ox in verse 5?</li>
            <li>❓ Who are the brook, Tema, and Sheba, and why do they matter?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Job does not deny that he is in pain. He denies that his friends have
              earned the right to explain it to him.</strong>
            </p>
            <p>
              Here is a full walkthrough of the chapter, verse by verse: the complaint Job finally
              voices, the death he asks God for, the rebuke he aims straight at the men sitting
              with him, and the one request he makes of them before this fight goes any further.
            </p>
            <p>Read slowly. This is the most honest chapter in the book so far.</p>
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
            <ArticleLink href="/blog/job-4-explained">Job 4</ArticleLink> and{" "}
            <ArticleLink href="/blog/job-5-explained">Job 5</ArticleLink> are one long speech from
            Eliphaz, Job&apos;s first friend to break the silence. He opened by praising Job for
            comforting other grieving people in the past, then stated his core belief that the
            innocent never truly perish, backed it with a vague night vision of a spirit he could
            not fully describe, and closed by promising Job a long list of blessings if he would
            simply accept that God was correcting him.
          </p>
          <p>
            Eliphaz never named a specific sin. He did not have to. The whole shape of his two
            chapters assumes Job has done something to deserve this, and it leaves Job sitting
            there expected to agree. Job 6 is where Job finally picks up the argument and refuses
            every part of that assumption, one piece at a time.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Job 6 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Grief Too Heavy for the Scale (verses 1 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job opens, not by answering Eliphaz point by point, but by describing the sheer weight of what he is carrying.</p>
        </div>
        <VerseQuote
          text="Oh that my grief were throughly weighed, and my calamity laid in the balances together!"
          reference="Job 6:2"
        />
        <VerseQuote
          text="For now it would be heavier than the sand of the sea: therefore my words are swallowed up."
          reference="Job 6:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Job wishes there were a literal scale that could hold his suffering, because
            he knows no one listening to him believes how heavy it actually is.</strong> Sand of
            the sea is a picture of something too vast to count, the very phrase used elsewhere in
            Scripture for the size of a promise or a multitude. Job uses it here for pain instead.
            That is why his words come out tangled. The grief is bigger than the sentence trying to
            hold it.
          </p>
          <p>He names the source of that weight directly.</p>
        </div>
        <VerseQuote
          text="For the arrows of the Almighty are within me, the poison whereof drinketh up my spirit: the terrors of God do set themselves in array against me."
          reference="Job 6:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Job believes God Himself is the one who has shot these arrows into him. This is the
            part of the chapter most readers skip past too quickly. Job is not blaming bad luck or
            even blaming the devil who appears back in{" "}
            <ArticleLink href="/blog/job-1-explained">Job 1</ArticleLink>. He is naming God as the
            one who struck him, and the poison is not an exaggeration to Job. It is how the
            suffering actually feels, draining his spirit the way venom drains a body.
          </p>
          <p>Then comes the proverb that explains why he is even allowed to complain at all.</p>
        </div>
        <VerseQuote
          text="Doth the wild ass bray when he hath grass? or loweth the ox over his fodder?"
          reference="Job 6:5"
        />
        <VerseQuote
          text="Can that which is unsavoury be eaten without salt? or is there any taste in the white of an egg?"
          reference="Job 6:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Animals only make noise when something is actually wrong.</strong> A wild
            donkey with grass in front of it stays quiet. An ox with fodder does not low in
            distress. Job is saying that his own loud complaint proves, by the same logic, that
            something is genuinely wrong with his life, not merely that he has lost his patience
            for no reason. The bland food in verse 6 works the same way. Tasteless food is hard to
            swallow, and Job says that is exactly what Eliphaz&apos;s comfort has felt like going
            down.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. A Request to Die, and a Reason That Is Not Despair Alone (verses 8 to 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job then says the hardest thing he has said yet, and states exactly why he wants it.</p>
        </div>
        <VerseQuote
          text="Oh that I might have my request; and that God would grant me the thing that I long for!"
          reference="Job 6:8"
        />
        <VerseQuote
          text="Even that it would please God to destroy me; that he would let loose his hand, and cut me off!"
          reference="Job 6:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Job is asking God to end his life. There is no softening that. But look closely at
            what he says would make that death bearable to him.
          </p>
        </div>
        <VerseQuote
          text="Then should I yet have comfort; yea, I would harden myself in sorrow: let him not spare; for I have not concealed the words of the Holy One."
          reference="Job 6:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Job&apos;s one comfort, even in wanting to die, is that he has never denied
            God&apos;s own words.</strong> This is not a man turning away from God. It is a man in
            so much pain that death looks kinder than his current life, who still clings to the one
            thing he is sure of about himself: he has stayed honest with God, even now.
          </p>
          <p>He explains why he has nothing left to keep going on.</p>
        </div>
        <VerseQuote
          text="What is my strength, that I should hope? and what is mine end, that I should prolong my life?"
          reference="Job 6:11"
        />
        <VerseQuote
          text="Is my strength the strength of stones? or is my flesh of brass?"
          reference="Job 6:12"
        />
        <VerseQuote
          text="Is not my help in me? and is wisdom driven quite from me?"
          reference="Job 6:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Job is not made of stone or brass. He is flesh, with a limit, and he has reached it.
            Verse 13 is the quiet center of this section. Job admits his own inner resources are
            gone. He has nothing left in himself to keep fighting with, which is exactly why what
            his friends say to him now matters so much.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. The Brook That Runs Dry Right When It Is Needed (verses 14 to 23)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job turns from his own pain to the men who are supposed to be easing it, and he opens with a direct charge.</p>
        </div>
        <VerseQuote
          text="To him that is afflicted pity should be shewed from his friend; but he forsaketh the fear of the Almighty."
          reference="Job 6:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Job says withholding kindness from a suffering friend is itself a failure to
            fear God.</strong> That is a sharp reversal of what Eliphaz has been implying. Eliphaz
            suggested Job&apos;s suffering proves something wrong in Job. Job says the real failure
            of reverence in the room belongs to the man who came to comfort and instead brought an
            accusation.
          </p>
          <p>Then Job builds a picture that runs for nine straight verses.</p>
        </div>
        <VerseQuote
          text="My brethren have dealt deceitfully as a brook, and as the stream of brooks they pass away;"
          reference="Job 6:15"
        />
        <VerseQuote
          text="Which are blackish by reason of the ice, and wherein the snow is hid:"
          reference="Job 6:16"
        />
        <VerseQuote
          text="What time they wax warm, they vanish: when it is hot, they are consumed out of their place."
          reference="Job 6:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>A desert wadi runs dark and full in the cold months, swollen with melting
            ice and hidden snow. The moment real heat arrives, it disappears completely.</strong>
            Job is comparing his friends to exactly that kind of stream. They looked reliable when
            nothing was actually required of them. The instant Job&apos;s situation turned into
            real heat, real need, they dried up.
          </p>
          <p>He finishes the picture with travelers who counted on that water and found nothing.</p>
        </div>
        <VerseQuote
          text="The troops of Tema looked, the companies of Sheba waited for them."
          reference="Job 6:19"
        />
        <VerseQuote
          text="They were confounded because they had hoped; they came thither, and were ashamed."
          reference="Job 6:20"
        />
        <VerseQuote
          text="For now ye are nothing; ye see my casting down, and are afraid."
          reference="Job 6:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>Tema and Sheba</strong> were caravan routes through the Arabian desert,
            places where a trading company could die of thirst if a known water source failed them.
            Job is saying his friends made promises, by simply being his friends, the way that
            riverbed promised water to any caravan passing by. Now that he is desperate, they have
            nothing to offer and are too afraid of what they see in him to even try.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Teach Me Where I Have Erred (verses 24 to 30)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job first clears up something his friends have not even accused him of, before he moves to his real demand.</p>
        </div>
        <VerseQuote
          text="Did I say, Bring unto me? or, Give a reward for me of your substance?"
          reference="Job 6:22"
        />
        <VerseQuote
          text="Or, Deliver me from the enemy's hand? or, Redeem me from the hand of the mighty?"
          reference="Job 6:23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Job never asked them for money or for rescue from an enemy. He only wanted their
            presence and their honesty. That makes their failure sting more, not less. Then he
            throws open the door he has wanted open since Eliphaz started speaking.
          </p>
        </div>
        <VerseQuote
          text="Teach me, and I will hold my tongue: and cause me to understand wherein I have erred."
          reference="Job 6:24"
        />
        <VerseQuote
          text="How forcible are right words! but what doth your arguing reprove?"
          reference="Job 6:25"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Job is not refusing correction. He is asking for actual proof instead of
            implication.</strong> Right words, he admits, really do carry force. The problem is
            that Eliphaz has not spoken any words that actually prove Job has sinned. He has only
            argued around the edges of Job&apos;s grief.
          </p>
          <p>Job then names what he thinks Eliphaz&apos;s arguing has really been doing.</p>
        </div>
        <VerseQuote
          text="Do ye imagine to reprove words, and the speeches of one that is desperate, which are as wind?"
          reference="Job 6:26"
        />
        <VerseQuote
          text="Yea, ye overwhelm the fatherless, and ye dig a pit for your friend."
          reference="Job 6:27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Job accuses his friends of treating his desperate words like wind, as if
            nothing he says under this much pain should even count.</strong> Then he compares them
            to people who would prey on a fatherless child or dig a trap for the very friend they
            came to help. That is the harshest line in the chapter, and Job means it. He is not
            asking for pity speeches anymore. He wants them to stop treating his grief as evidence
            against him.
          </p>
          <p>The chapter closes with Job asking them to look him in the face and reconsider.</p>
        </div>
        <VerseQuote
          text="Now therefore be content, look upon me; for it is evident unto you if I lie."
          reference="Job 6:28"
        />
        <VerseQuote
          text="Return, I pray you, let it not be iniquity; yea, return again, my righteousness is in it."
          reference="Job 6:29"
        />
        <VerseQuote
          text="Is there iniquity in my tongue? cannot my taste discern perverse things?"
          reference="Job 6:30"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Job asks for one thing above everything else: look at me honestly before you
            decide what my suffering means.</strong> He insists his own tongue has not sinned in
            this complaint, and that his taste can still tell right from wrong even while he is
            broken. He is not asking to be let off easy. He is asking to be judged on evidence, not
            on a theory about how suffering is supposed to work.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions Job 6 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Is it a sin for Job to ask God to let him die?</strong> What the text says: Job
            6:8 and 9 ask God directly to destroy him and cut him off. How this is read: the book
            never condemns Job for this request, and God later tells Eliphaz that Job, not the
            friends, spoke rightly about him. Job&apos;s wish for death comes from unbearable pain,
            not from rejecting God. He states in the same breath that he has never concealed
            God&apos;s own words, which is a strange thing for a man in open rebellion to say about
            himself.
          </p>
          <p>
            <strong>Does Job believe God Himself caused his suffering?</strong> What the text says:
            verse 4 names &quot;the arrows of the Almighty&quot; as the source of his pain. How
            this is read: Job 1 and 2 already told the reader that Satan struck the actual blows,
            with God permitting but not personally inflicting them. Job does not have access to
            that scene. From where he stands, everything traces back to God, and the book never
            corrects him for saying so, since in the deepest sense nothing happens outside what God
            allows.
          </p>
          <p>
            <strong>What does the wild ass and ox proverb in verse 5 actually prove?</strong> What
            the text says: Job asks whether an animal cries out when it already has what it needs.
            How this is read: Job is defending the legitimacy of complaint itself. A loud complaint,
            he argues, is evidence that something is truly wrong, not proof of a bad attitude. It
            is one of the clearest statements in the Bible that honest lament is not the same thing
            as sin.
          </p>
          <p>
            <strong>Is Job 6:27, the charge that his friends dig a pit for a friend, fair to
            Eliphaz?</strong> What the text says: Job accuses them of overwhelming the fatherless
            and trapping a friend. How this is read: Eliphaz has not said anything that cruel in
            Job 4 and 5 on its surface. Job&apos;s charge is about effect, not intention. Whatever
            Eliphaz meant, Job experiences his theology as a trap closing around him, and the rest
            of the book sides with Job&apos;s sense that something in his friends&apos; approach is
            genuinely failing him.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From Job 6
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Job 6:2 and 3</h3>
        <VerseQuote
          text="Oh that my grief were throughly weighed, and my calamity laid in the balances together! For now it would be heavier than the sand of the sea: therefore my words are swallowed up."
          reference="Job 6:2 and 3"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The opening cry of the chapter, and one of the most honest descriptions of overwhelming
          grief anywhere in Scripture, too heavy for Job&apos;s own words to carry.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Job 6:14</h3>
        <VerseQuote
          text="To him that is afflicted pity should be shewed from his friend; but he forsaketh the fear of the Almighty."
          reference="Job 6:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A direct reversal of Eliphaz&apos;s charge against Job. The failure Job names in this
          verse belongs to the comforter who withholds kindness, not to the man suffering.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Job 6:15 to 17</h3>
        <VerseQuote
          text="My brethren have dealt deceitfully as a brook, and as the stream of brooks they pass away; Which are blackish by reason of the ice, and wherein the snow is hid: What time they wax warm, they vanish: when it is hot, they are consumed out of their place."
          reference="Job 6:15 to 17"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          One of the most vivid pictures in the Old Testament of a friend who looks dependable
          until the moment you actually need them, like a desert stream that vanishes in the heat.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Job 6:24</h3>
        <VerseQuote
          text="Teach me, and I will hold my tongue: and cause me to understand wherein I have erred."
          reference="Job 6:24"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Job is not refusing to be corrected. He is asking for proof instead of implication, a
          request his friends never actually answer.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Job 6:29 and 30</h3>
        <VerseQuote
          text="Return, I pray you, let it not be iniquity; yea, return again, my righteousness is in it. Is there iniquity in my tongue? cannot my taste discern perverse things?"
          reference="Job 6:29 and 30"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Job&apos;s closing appeal, asking to be judged on evidence rather than on a theory about
          how suffering is supposed to work.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Job 6
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in Job chapter 6?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Job gives his first answer to Eliphaz. He describes his grief as too heavy to weigh,
          admits he wants God to let him die, rebukes his friends by comparing them to a desert
          stream that dries up right when travelers need it, and demands they show him exactly
          where he has sinned instead of assuming he has.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does Job want his grief weighed in a balance?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Because he believes no one around him grasps how heavy it actually is. He compares it to
          the sand of the sea, something too vast to count, as a way of showing his friends that
          his words have failed to carry the full weight of what he is feeling.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is it sinful that Job asks God to let him die?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The book never treats it that way. Job states in the same breath that he has never
          concealed the words of the Holy One, and God later says Job spoke rightly about him. His
          death wish comes out of unbearable pain, not out of rejecting God.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does the wild ass and ox proverb mean in Job 6:5?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Job argues that animals only cry out when something is genuinely wrong, never when their
          needs are already met. He uses it to defend his own loud complaint as proof that real
          trouble has happened to him, not evidence of a bad attitude.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who are the brethren Job compares to a brook?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He means Eliphaz and the other friends sitting with him. He pictures them as a desert
          stream, full and dark with melted snow in winter, that vanishes completely the moment
          real heat arrives, exactly when it was finally needed.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who were Tema and Sheba in Job 6:19?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          They were trading caravans traveling through the Arabian desert, the kind of travelers
          who could die of thirst if a water source they counted on turned out to be dry. Job uses
          their disappointment as a picture of his own, hoping in friends who came up empty.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Job ever ask his friends for money or rescue?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No, and he says so directly in verses 22 and 23. He never asked them to pay a ransom or
          deliver him from an enemy. He only wanted their honest presence, which makes their
          failure to give even that sting more.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does Job mean by &quot;teach me where I have erred&quot;?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He is challenging Eliphaz to stop implying and start proving. Job says he will go silent
          immediately if anyone can actually show him a specific sin, rather than arguing in
          general terms around the edges of his grief.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens after Job 6?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Job&apos;s answer to Eliphaz continues straight into Job 7, where he turns from his
          friends and addresses God directly, describing his sleepless nights and asking why God
          watches him so closely.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Job 6 is the sound of a grieving man refusing to pretend his friends have earned the right to explain his pain to him.</p>
          <p>
            📌 <strong>A loud complaint is not proof of weak faith.</strong> Job defends his own
            cry the same way he would defend any animal in real distress. The volume of his grief
            matches the size of what has actually happened to him.
          </p>
          <p>
            📌 <strong>Comfort that shows up only when it costs nothing is not comfort at all.</strong>{" "}
            The brook that runs dry in the heat is still one of the sharpest pictures in Scripture
            of a friend who disappears exactly when they are needed most.
          </p>
          <p>
            You have probably been the dry brook to someone once, or had someone be one to you.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Before you answer someone in pain, ask whether you are offering proof or only
            assumption, the way <ArticleLink href="/blog/who-was-job">Job&apos;s story</ArticleLink>{" "}
            keeps testing. The question of{" "}
            <ArticleLink href="/blog/why-does-god-allow-suffering">why God allows
            suffering</ArticleLink> still has no answer in this chapter, and Job would rather sit
            in that unanswered question honestly than accept a tidy one that does not fit his life.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
