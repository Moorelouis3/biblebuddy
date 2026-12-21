import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("are-there-dinosaurs-in-the-bible", {
  title: "Are There Dinosaurs in the Bible?",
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

export default function AreThereDinosaursInTheBiblePage() {
  return (
    <BlogPostShell
      slug="are-there-dinosaurs-in-the-bible"
      title={<>📖 Are There Dinosaurs in the Bible?</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Your kid just asked you a question you were not ready for.</p>
            <p>Are there dinosaurs in the Bible?</p>
            <p>Maybe you laughed. Maybe you froze. Maybe you said &quot;let me get back to you on that.&quot;</p>
            <p>
              📌 <strong>Here is the honest answer. The word dinosaur never appears in the Bible,
              but the Bible does describe enormous creatures that still make readers wonder.</strong>
            </p>
            <p>
              That is not a dodge. It is where we have to start, because the question people
              actually want answered is bigger than one word.
            </p>
            <p>Did God make creatures like that? Did people ever see one? Does the Bible even care?</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>🔲 A giant called behemoth with a tail like a cedar tree.</li>
            <li>🔲 A sea beast called leviathan that breathes fire and smoke.</li>
            <li>🔲 Creatures the old King James Bible simply calls dragons.</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>Real passages. Real verses. Still in your Bible right now.</p>
            <p>So this guide is going to walk through them slowly, in context, before anyone tries to label them.</p>
            <p>
              Then it will lay out the two honest ways Christians read them, without mocking
              either one.
            </p>
            <p>And it will land on the one point that holds steady no matter which view you take.</p>
            <p>
              ❓ <strong>Can you believe the Bible and still wonder about dinosaurs? Yes. Let&apos;s
              look at what it actually says.</strong>
            </p>
          </div>
        </>
      }
    >
      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          💙 Why This Matters for Your Faith
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>You might think this is a kid question, not a faith question.</p>
          <p>It is both.</p>
          <p>
            ⚠️ <strong>A lot of young people quietly decide the Bible cannot be trusted over a
            question just like this one.</strong>
          </p>
          <p>Not because the Bible failed them.</p>
          <p>Because nobody sat down and showed them it has room for honest questions.</p>
          <p>
            So before this becomes about bones and fossils, settle something simpler. God made
            every living thing that has ever walked, swum, or flown.
          </p>
        </div>
        <VerseQuote text="In the beginning God created the heaven and the earth." reference="Genesis 1:1" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Whatever lived, whenever it lived, that verse covers it.</p>
          <p>
            📌 <strong>This is not a question that can shake your salvation.</strong> You can read
            this entire guide and still disagree with another sincere Christian about the details.
          </p>
          <p>What matters is learning to ask hard questions without flinching, and without lying to a child to avoid one.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 What the Bible Actually Says
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. The Word Dinosaur Did Not Exist Yet
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Start with a plain historical fact.</p>
          <p>
            The word <strong>dinosaur</strong> was coined by a scientist named Richard Owen in
            1842.
          </p>
          <p>
            The King James Bible was translated in 1611. That is more than two hundred years
            earlier.
          </p>
          <p>
            💡 <strong>The translators could not have written a word that did not exist yet,
            no matter what the original Hebrew described.</strong>
          </p>
          <p>
            So if you go searching for the exact word dinosaur in your Bible, you will not find
            it. That is expected. It tells you nothing about what the text does or does not
            describe.
          </p>
          <p>
            The real question is not whether that modern word shows up. It is whether the
            creatures people today call dinosaurs are ever described at all.
          </p>
          <p>
            For more on why your Bible uses the words it uses, and how later translations handle
            the same Hebrew differently, see{" "}
            <ArticleLink href="/blog/why-so-many-bible-translations">
              why there are so many Bible translations
            </ArticleLink>
            .
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Why God Brings Up These Creatures at All
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Before you meet behemoth and leviathan, meet the moment they show up in.</p>
          <p>Job has lost everything. His children, his health, his peace of mind.</p>
          <p>
            He has spent chapters demanding that God explain Himself. His friends have spent just
            as many chapters giving bad answers.
          </p>
          <p>
            Job is one of the oldest books in the Bible, and figuring out exactly who wrote it
            down is its own question worth studying, the kind{" "}
            <ArticleLink href="/blog/who-wrote-the-bible">
              who actually wrote the Bible
            </ArticleLink>{" "}
            walks through for every book.
          </p>
          <p>Then God finally speaks, out of a whirlwind.</p>
        </div>
        <VerseQuote text="Where wast thou when I laid the foundations of the earth? declare, if thou hast understanding." reference="Job 38:4" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>For four whole chapters, God does not answer Job&apos;s questions directly.</p>
          <p>
            Instead He walks Job through the sheer scale of what He made. The stars. The sea. The
            weather. Wild donkeys. Ostriches. Horses. Hawks.
          </p>
          <p>
            📌 <strong>Behemoth and leviathan arrive at the very end of that list, as the two
            biggest, wildest examples God saves for last.</strong>
          </p>
          <p>
            That matters more than it sounds like. God is not handing Job a zoology lecture.
          </p>
          <p>
            He is showing Job that the God who can name and command creatures this enormous is
            also big enough to be trusted with Job&apos;s pain, even without a full explanation.
          </p>
          <p>Keep that purpose in view as you read the actual descriptions.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Behemoth, the Creature With a Tail Like a Cedar
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>God introduces this creature by name in Job 40.</p>
        </div>
        <VerseQuote
          text="Behold now behemoth, which I made with thee; he eateth grass as an ox. Lo now, his strength is in his loins, and his force is in the navel of his belly. He moveth his tail like a cedar: the sinews of his stones are wrapped together. His bones are as strong pieces of brass; his bones are like bars of iron."
          reference="Job 40:15 to 18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Read that slowly, because it is specific.</p>
        </div>
        <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
          <li>🟢 It eats grass, like an ox.</li>
          <li>🟢 Its strength sits in its loins and its belly.</li>
          <li>🟢 Its tail moves like a cedar tree.</li>
          <li>🟢 Its bones are described as strong as iron bars.</li>
        </ul>
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            A cedar is not a twig. It is one of the largest trees in the ancient Near East. A
            tail that moves like one is not describing a hippo or an elephant, whose tails are
            thin and short.
          </p>
          <p>
            That detail alone is why this passage has puzzled readers for centuries, long before
            anyone had heard the word dinosaur.
          </p>
          <p>The text keeps going.</p>
        </div>
        <VerseQuote
          text="He lieth under the shady trees, in the covert of the reed, and fens. The shady trees cover him with their shadow; the willows of the brook compass him about. Behold, he drinketh up a river, and hasteth not: he trusteth that he can draw up Jordan into his mouth."
          reference="Job 40:21 to 23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            A creature so large that a whole river barely slows it down, and so calm that it
            naps in the shade like livestock.
          </p>
          <p>
            💡 <strong>Whatever behemoth was, Scripture describes it as something God made, and
            something no man could tame.</strong> That is the point God is making to Job, not a
            field guide entry.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Leviathan, the Creature No Man Can Tame
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>God moves straight from behemoth into an even longer description, in Job 41.</p>
          <p>This one lives in the water, and it opens with a dare.</p>
        </div>
        <VerseQuote text="Canst thou draw out leviathan with an hook? or his tongue with a cord which thou lettest down?" reference="Job 41:1" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>No fishing line is going to land this one.</p>
        </div>
        <VerseQuote
          text="By his neesings a light doth shine, and his eyes are like the eyelids of the morning. Out of his mouth go burning lamps, and sparks of fire leap out. Out of his nostrils goeth smoke, as out of a seething pot or caldron. His breath kindleth coals, and a flame goeth out of his mouth."
          reference="Job 41:18 to 21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Fire and smoke from its mouth and nose. Scales like armor. A heart as hard as a
            millstone.
          </p>
        </div>
        <VerseQuote text="Upon earth there is not his like, who is made without fear. He beholdeth all high things: he is a king over all the children of pride." reference="Job 41:33 and 34" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Leviathan shows up elsewhere in Scripture too, usually as shorthand for a
            sea creature of overwhelming power.</strong>
          </p>
          <p>The psalmist names it among God&apos;s ordinary sea life:</p>
        </div>
        <VerseQuote
          text="So is this great and wide sea, wherein are things creeping innumerable, both small and great beasts. There go the ships: there is that leviathan, whom thou hast made to play therein."
          reference="Psalm 104:25 and 26"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Notice the tone there. Leviathan is not a monster outside God&apos;s control. It
            plays in the sea God made for it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. What About the Dragons in the King James Bible?
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            This is the detail that catches people off guard. Open a King James Bible and the
            word <strong>dragons</strong> actually appears, more than once.
          </p>
        </div>
        <VerseQuote
          text="And the wild beasts of the islands shall cry in their desolate houses, and dragons in their pleasant palaces: and her time is near to come, and her days shall not be prolonged."
          reference="Isaiah 13:22"
        />
        <VerseQuote
          text="And thorns shall come up in her palaces, nettles and brambles in the fortresses thereof: and it shall be an habitation of dragons, and a court for owls."
          reference="Isaiah 34:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>Here is what the word actually translates.</strong> The Hebrew word behind
            most of these, tannin, is a broad word for a large or fearsome creature, often one
            that lives in dry, abandoned ruins.
          </p>
          <p>
            Most Bible scholars understand these particular verses to mean jackals or wild
            desert animals howling in the rubble of a ruined city, not sea serpents or giant
            reptiles.
          </p>
          <p>Micah uses it the same way:</p>
        </div>
        <VerseQuote text="Therefore I will wail and howl, I will go stripped and naked: I will make a wailing like the dragons, and mourning as the owls." reference="Micah 1:8" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>A wailing sound, paired with owls. That is an animal noise in a ruin, not a legend.</p>
          <p>
            But the same Hebrew word is used elsewhere for leviathan, the sea beast you just read
            about:
          </p>
        </div>
        <VerseQuote
          text="Thou didst divide the sea by thy strength: thou brakest the heads of the dragons in the waters. Thou brakest the heads of leviathan in pieces, and gavest him to be meat to the people inhabiting the wilderness."
          reference="Psalm 74:13 and 14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>One word, several meanings, depending on context.</strong> That is normal
            for Hebrew, and for English too. The word that means a wild desert animal in Isaiah
            is not automatically the same creature in Psalm 74.
          </p>
          <p>
            The honest answer is that the King James translators used dragons the way their own
            language used it, for any large or frightening creature they did not have a precise
            English word for. It was never meant as a scientific label.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Two Honest Christian Views on Dinosaurs
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            So did people and dinosaurs ever share the earth? Faithful, Bible believing
            Christians land in two different places on this, and both deserve to be heard
            honestly.
          </p>
        </div>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ❓ <strong>The young earth view.</strong> Many Christians read Genesis 1 as describing
            a recent creation, with land animals, including creatures like behemoth, made on
            day six alongside the first humans. On this view, dinosaurs lived alongside early
            people, and passages like Job 40 and 41 may be describing them directly, from
            firsthand memory.
          </p>
          <p>
            ❓ <strong>The old earth view.</strong> Other Christians, equally committed to
            Scripture, read the days of Genesis 1 as longer ages, or hold that the earth is far
            older than human history, with most dinosaurs long extinct before people appeared.
            On this view, Job 40 and 41 describe real, enormous creatures God made, but not ones
            Job himself ever watched walk by.
          </p>
        </div>
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Do not let anyone shame you for holding either one.</strong> This is not a
            question the Bible settles with a single verse, and sincere believers who love
            Scripture have studied their way into both positions.
          </p>
          <p>
            If you want to go deeper on how Christians think about the age of the earth and the
            claims of modern science alongside Genesis, read{" "}
            <ArticleLink href="/blog/christian-and-science">
              can you be a Christian and believe in science
            </ArticleLink>
            .
          </p>
          <p>
            Here is the one point both views share completely, and it is worth more than the
            disagreement.
          </p>
        </div>
        <VerseQuote text="In the beginning God created the heaven and the earth." reference="Genesis 1:1" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Whatever lived, whenever it lived, God made it.</strong> Nothing that ever
            walked this planet surprised Him, outran His plan, or existed apart from His word.
          </p>
          <p>
            For the full picture of what that first verse is doing in the Bible&apos;s own story,
            see{" "}
            <ArticleLink href="/blog/genesis-1-explained">Genesis 1 explained</ArticleLink>.
          </p>
          <p>
            And remember what was said at the start of this guide. This is not a salvation
            question. You can study it your whole life and still be exactly as saved as the day
            you started.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ✅ Practical Tips: Talking About Dinosaurs and the Bible Honestly
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Whether a child asked you or you asked yourself, here is how to handle it well.</p>
        </div>
        <ol className="mt-4 list-decimal space-y-4 pl-6 text-lg leading-8 text-slate-700">
          <li>
            <strong>Answer the question in the first minute.</strong> Do not stall or change the
            subject. Say plainly that the word dinosaur is not in the Bible, but that God made
            every creature that ever lived, including the biggest ones.
          </li>
          <li>
            <strong>Read Job 40 and 41 together.</strong> Reading the actual verses out loud is
            far more convincing than any summary. Let the child or the skeptic hear the words for
            themselves.
          </li>
          <li>
            <strong>Say what you do not know.</strong> Nobody alive today can prove exactly what
            behemoth and leviathan were. Saying &quot;we are not completely sure&quot; is honest,
            and it builds trust instead of breaking it later.
          </li>
          <li>
            <strong>Do not treat the other Christian view as the enemy.</strong> If your church
            holds a young earth and another believer holds an old earth, that disagreement is not
            a reason to doubt either one&apos;s salvation.
          </li>
          <li>
            <strong>Separate the science question from the faith question.</strong> &quot;How old
            is a fossil&quot; and &quot;did God make it&quot; are two different questions. You
            can take time with the first one without ever wavering on the second.
          </li>
          <li>
            <strong>Point back to Genesis 1:1 when things feel uncertain.</strong> It is the one
            verse that never needs updating no matter what new evidence turns up.
          </li>
          <li>
            <strong>Welcome the next hard question.</strong> A child who gets a calm, honest
            answer today will keep bringing you their doubts instead of burying them.
          </li>
          <li>
            <strong>Keep studying the actual text.</strong> Most of what people assume about this
            topic comes from documentaries and cartoons, not Scripture. Go back to Job yourself
            before you repeat what you heard secondhand.
          </li>
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top 5 Bible Verses About God&apos;s Power Over Every Creature He Made
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>These five verses carry the whole weight of this topic.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Genesis 1:1</h3>
        <VerseQuote text="In the beginning God created the heaven and the earth." reference="Genesis 1:1" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The first sentence of the Bible settles the one question that actually matters here.
          Every creature, giant or small, ancient or recent, traces back to this verse. Start
          every conversation about dinosaurs with this line and you will not go wrong.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Job 38:4</h3>
        <VerseQuote text="Where wast thou when I laid the foundations of the earth? declare, if thou hast understanding." reference="Job 38:4" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          This is the question God opens with, before behemoth and leviathan ever get named. It
          is a gentle, pointed reminder that none of us watched creation happen. Humility, not
          certainty, is the right posture for this whole subject.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Job 40:15</h3>
        <VerseQuote text="Behold now behemoth, which I made with thee; he eateth grass as an ox." reference="Job 40:15" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Notice the phrase &quot;which I made with thee.&quot; God is not describing a myth from
          somewhere else. He made this creature in the same world He made Job in. Whatever it
          was, it was real, and it was His.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Job 41:34</h3>
        <VerseQuote text="He beholdeth all high things: he is a king over all the children of pride." reference="Job 41:34" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Leviathan is the fiercest creature in the chapter, yet the verse right before this one
          already called it something God made, not something God feared. The point is not how
          scary leviathan is. The point is how much bigger God is than leviathan.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Psalm 104:24 and 25</h3>
        <VerseQuote
          text="O LORD, how manifold are thy works! in wisdom hast thou made them all: the earth is full of thy riches. So is this great and wide sea, wherein are things creeping innumerable, both small and great beasts."
          reference="Psalm 104:24 and 25"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          This psalm takes the same creature that terrified Job and calls it ordinary, part of a
          sea full of wonders God made in wisdom. That is the posture worth landing on. Not fear
          of the unknown creature, but awe at the God who made it.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Dinosaurs and the Bible
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Does the Bible mention dinosaurs?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Not by that name, because the word dinosaur was not invented until 1842, long after the
          King James Bible was translated. But the Bible does describe massive creatures, like
          behemoth in Job 40 and leviathan in Job 41, that readers have wondered about for
          centuries.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is Behemoth in the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Behemoth is a massive land creature God describes to Job in Job 40:15 to 24. It eats
          grass, has a tail that moves like a cedar tree, and bones as strong as iron. Scripture
          never tells us exactly what modern animal, if any, it corresponds to.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is Leviathan in the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Leviathan is an enormous sea creature described in Job 41, with armored scales, a heart
          as hard as stone, and smoke and fire pictured coming from its mouth and nose. It also
          appears in Psalm 104 as part of God&apos;s ordinary sea life, and in Psalm 74 as a
          symbol of chaos God has already defeated.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does the Bible not use the word dinosaur?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Because the word itself is modern. It was coined by the scientist Richard Owen in 1842
          to classify fossil remains. The King James Bible was translated in 1611, more than two
          hundred years before that word existed, so it could never have appeared there no
          matter what the text was describing.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Did dinosaurs live at the same time as people?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Christians disagree honestly here. Some, holding a young earth view, believe land
          animals including creatures like behemoth were created on day six alongside the first
          humans, so they overlapped. Others, holding an old earth view, believe most dinosaurs
          went extinct long before humans appeared. Both groups affirm that God made every one
          of them.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did dinosaurs die in Noah&apos;s flood?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Some who hold a young earth view believe dinosaurs were on the ark alongside other land
          animals and that most later died out after the flood, through a changed climate or
          being hunted. Others see the extinction happening long before the flood for different
          reasons. Scripture itself does not name dinosaurs in the flood account one way or the
          other. If the ark itself interests you, see{" "}
          <ArticleLink href="/blog/have-they-found-noahs-ark">
            have they found Noah&apos;s ark
          </ArticleLink>{" "}
          for what has actually been discovered so far.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Were dragons real animals?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The word dragons in the King James Bible mostly translates a Hebrew word for wild,
          fearsome creatures, and in several passages it likely points to jackals or desert
          animals howling in ruined cities. In a few other passages the same word is used for
          leviathan, a real sea creature Scripture describes directly. It was never meant as a
          label for a mythical beast breathing fire for fun.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          How old is the earth according to the Bible?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The Bible does not give a direct number for the age of the earth. Christians calculate
          different estimates depending on how they read the genealogies and the days of Genesis
          1, which is why both a young earth and an old earth view exist among Bible believing
          Christians today.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Can a Christian believe in dinosaurs and still believe the Bible?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes, completely. Believing dinosaurs existed does not contradict Genesis 1:1, which
          simply says God created the heaven and the earth. Christians across both the young
          earth and old earth views affirm that dinosaurs were real creatures God made, whatever
          their exact timeline looked like.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Here is what to carry away from this whole question.</p>
          <p>
            📌 <strong>The word dinosaur is not in the Bible, and that is not a problem.</strong>{" "}
            The word is modern. The creatures God made are not.
          </p>
          <p>
            📌 <strong>Behemoth and leviathan were never meant to be solved like a puzzle.</strong>{" "}
            They were meant to show Job, and you, how much bigger God is than the biggest thing
            you can imagine.
          </p>
          <p>
            📌 <strong>You do not have to pick a side to keep your faith.</strong> Young earth or
            old earth, the Bible still opens with the same unshakable line.
          </p>
          <p>So the next time a child, or your own doubting mind, asks this question, you do not need to flinch.</p>
          <p>Open Job 40 and 41 together. Read it slowly. Let the size of it land.</p>
          <p>Then land where Job landed, humbled, not by a monster, but by the God who made it.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          🚀 Keep Growing With Bible Buddy
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Questions like this one are exactly what a daily walk with Scripture is built to
            handle. Not with fear, and not by skipping the hard parts.
          </p>
          <p>
            Bible Buddy gives you daily devotionals, a reading streak that keeps you consistent,
            and a real community of people asking honest questions right alongside you.
          </p>
          <p>There is room for you.</p>
          <p>Start studying by clicking the button below. 👇</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
