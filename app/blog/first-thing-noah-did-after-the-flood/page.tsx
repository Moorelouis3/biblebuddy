import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("first-thing-noah-did-after-the-flood");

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

export default function FirstThingNoahDidAfterTheFloodPage() {
  return (
    <BlogPostShell
      slug="first-thing-noah-did-after-the-flood"
      title={<>📖 What Was the First Thing Noah Did After the Flood?</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Imagine being stuck inside a boat for over a year.</p>
            <p>No solid ground. No fresh air that is not shared with animals.</p>
            <p>Just the sound of water against wood, day after day after day.</p>
            <p>Then one morning the door finally opens.</p>
            <p>
              So what did Noah do after the flood, the very first time his feet touched dry
              ground again?
            </p>
            <p>
              📌 <strong>He did not build a house. He did not plant a field. He built an
              altar and worshipped God.</strong>
            </p>
            <p>That answer is easy to read past.</p>
            <p>It should not be.</p>
            <p>
              After the longest, strangest year of his life, worship is the very first thing
              Noah does with his freedom.
            </p>
            <p>Not relief. Not rest. Not a plan for tomorrow.</p>
            <p>
              Think about everything Noah actually had waiting for him outside that door.
            </p>
            <p>A world to rebuild. A family to resettle. Animals to release and feed. Land to figure out all over again.</p>
            <p>
              Any one of those could have gone first, and nobody would have blamed him for it.
            </p>
            <p>
              Genesis 8 gives us five short but loaded details about those first moments off
              the ark, and each one is worth slowing down for.
            </p>
            <p>Get comfortable. Let us walk through the passage in order.</p>
          </div>
        </>
      }
    >
      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          💙 Why This Matters for Your Faith
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>You might think this is just an interesting detail about an old story.</p>
          <p>It is more than that.</p>
          <p>
            ⚠️ <strong>What you do first, once the pressure finally lifts, reveals what you
            actually believe.</strong>
          </p>
          <p>Noah had just survived the one thing everyone else did not.</p>
          <p>He had every reason to think about himself first.</p>
          <p>
            Instead his first recorded act outside the ark points straight back to God.
          </p>
          <p>That is not a small detail. That is a window into his heart.</p>
          <p>Most of us never face a flood.</p>
          <p>But most of us do face a day the hard season finally ends.</p>
        </div>
        <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
          <li>❓ A diagnosis finally clears.</li>
          <li>❓ A job finally comes through.</li>
          <li>❓ A marriage finally starts to heal.</li>
        </ul>
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>What is the first thing you do when that moment arrives?</p>
          <p>Celebrate and move on, or stop and worship the God who carried you there?</p>
          <p>
            📌 <strong>Noah shows you what it looks like to let relief turn into worship
            instead of letting it turn into forgetfulness.</strong>
          </p>
          <p>
            The world is full of stories about people who survived something terrible and
            came out of it thinking only about themselves.
          </p>
          <p>
            Noah&apos;s story is not that story. The man who had just watched God judge the
            whole earth does not leave the ark thinking first about his own comfort.
          </p>
          <p>He leaves thinking about the God who brought him through it.</p>
          <p>
            If you only read this passage as ancient history, you will miss what it is
            actually asking you. It is asking where your own gratitude lands first, once the
            pressure finally breaks.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 What Genesis 8 Says About Noah&apos;s First Act
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. God Told Noah When to Leave
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Noah does not decide on his own that it is time to go. The ground dries first.
          </p>
        </div>
        <VerseQuote
          text="And it came to pass in the six hundredth and first year, in the first month, the first day of the month, the waters were dried up from off the earth: and Noah removed the covering of the ark, and looked, and, behold, the face of the ground was dry."
          reference="Genesis 8:13"
        />
        <VerseQuote
          text="And in the second month, on the seven and twentieth day of the month, was the earth dried."
          reference="Genesis 8:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Notice the careful dates. Whoever recorded this was tracking it day by day,
            month by month.
          </p>
          <p>Noah removes the covering. He looks. The ground is dry.</p>
          <p>And still, he does not walk out.</p>
          <p>He waits for God to say the word.</p>
        </div>
        <VerseQuote text="And God spake unto Noah, saying," reference="Genesis 8:15" />
        <VerseQuote
          text="Go forth of the ark, thou, and thy wife, and thy sons, and thy sons' wives with thee."
          reference="Genesis 8:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The same God who told Noah to enter the ark in{" "}
            <ArticleLink href="/blog/genesis-7-explained">Genesis 7</ArticleLink> is the
            same God who tells him when to leave it.</strong>
          </p>
          <p>
            Noah had been sealed inside by the LORD&apos;s own hand. He was not going to let
            himself out early just because the ground looked ready.
          </p>
          <p>That is patience most of us do not practice.</p>
          <p>We see the ground dry and we run for the door.</p>
          <p>Noah waited for the word.</p>
          <p>
            Picture how long that actually was. The ground was dry by Genesis 8:14. God does
            not speak again until verse 15. We are not told exactly how many days passed in
            between, only that Noah stayed put until he was told to move.
          </p>
          <p>
            💡 <strong>Obedience that waits until it is told is worth more than obedience
            that guesses and happens to be right.</strong>
          </p>
          <p>
            Noah could see the same dry ground you or I would have seen. He still let God
            decide the timing, not his own eyes.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Noah Built an Altar to the LORD
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Here is the answer to the question this whole article is asking.</p>
        </div>
        <VerseQuote
          text="And Noah builded an altar unto the LORD; and took of every clean beast, and of every clean fowl, and offered burnt offerings on the altar."
          reference="Genesis 8:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            An altar in Scripture is simply a place built to offer something to God. Usually
            stone, usually raised, always built for one purpose: sacrifice.
          </p>
          <p>
            Before a shelter for his family. Before a field to farm. Noah builds a place to
            give something back to God.
          </p>
          <p>💡 And this was not an improvised decision.</p>
          <p>
            Back in{" "}
            <ArticleLink href="/blog/genesis-7-explained">Genesis 7</ArticleLink>, God gave
            Noah a very specific instruction about the animals coming onto the ark.
          </p>
        </div>
        <VerseQuote
          text="Of every clean beast thou shalt take to thee by sevens, the male and his female: and of beasts that are not clean by two, the male and his female."
          reference="Genesis 7:2"
        />
        <VerseQuote
          text="Of fowls also of the air by sevens, the male and the female; to keep seed alive upon the face of all the earth."
          reference="Genesis 7:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Extra clean animals, by sevens instead of by twos, is why Noah had
            any to offer at all once he stepped off the ark.</strong>
          </p>
          <p>
            God planned for the worship before Noah even needed to worship. The altar in
            Genesis 8 was made possible by an instruction given back in Genesis 7.
          </p>
          <p>That is worth sitting with.</p>
          <p>God was preparing Noah to give thanks long before Noah knew there would be a reason to.</p>
          <p>
            Think about what that means for the instructions you are following right now,
            ones that make no obvious sense yet.
          </p>
          <p>
            Noah had no way of knowing, back when he was loading sevens of clean animals
            instead of twos, exactly why the number mattered. He just obeyed the instruction.
          </p>
          <p>
            📌 <strong>A year later, the reason became clear. Obedience now can be provision
            for a worship you have not even pictured yet.</strong>
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. God Received the Offering
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The offering does not just go up. It is received.</p>
        </div>
        <VerseQuote
          text="And the LORD smelled a sweet savour; and the LORD said in his heart, I will not again curse the ground any more for man's sake; for the imagination of man's heart is evil from his youth; neither will I again smite any more every thing living, as I have done."
          reference="Genesis 8:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            &quot;Sweet savour&quot; is not telling you God was hungry. It is the Bible&apos;s
            way of describing an offering that God finds pleasing, that He accepts with
            favour.
          </p>
          <p>
            ⚠️ Read the rest of that verse closely, because it is easy to miss what it is
            actually saying.
          </p>
          <p>
            God says He will not destroy every living thing again. But He says it while
            admitting something sobering: man&apos;s heart is still evil from his youth.
          </p>
          <p>The flood did not fix the human heart.</p>
          <p>
            📌 <strong>The flood removed the wicked generation. It did not remove the
            wickedness inside the people who were left.</strong>
          </p>
          <p>
            So the promise that follows is not God rewarding a changed humanity. It is God
            choosing patience with an unchanged one.
          </p>
          <p>That should change how you read the rest of the story.</p>
          <p>
            ❓ If the flood was meant to wipe out wickedness, and the very next chapter admits
            the human heart is still evil, what did the flood actually accomplish?
          </p>
          <p>
            It removed a generation that had become almost entirely corrupt, the one Genesis
            6 describes as filling the earth with violence. It did not, and could not, remove
            sin itself from the human race.
          </p>
          <p>
            📌 <strong>That is exactly why grace, not just judgment, has to be part of the
            story from here on.</strong>
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. God Speaks About Life Continuing
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Right after the offering, God speaks about the ordinary rhythm of life starting
            back up.
          </p>
        </div>
        <VerseQuote
          text="While the earth remaineth, seedtime and harvest, and cold and heat, and summer and winter, and day and night shall not cease."
          reference="Genesis 8:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Seedtime and harvest. Cold and heat. Summer and winter. Day and night. Four
            ordinary pairs of opposites.
          </p>
          <p>
            Nothing about angels or thrones or judgment. Just the promise that the seasons
            will keep turning.
          </p>
          <p>
            💡 <strong>After the most catastrophic event in human history, God&apos;s first
            promise about the future is a boring one on purpose.</strong>
          </p>
          <p>Planting season will come again. Harvest will come again.</p>
          <p>
            That is not a small mercy. Noah had just watched the whole world be undone. He
            needed to know ordinary life was coming back.
          </p>
          <p>
            Notice the order too. God does not speak this promise before the altar. He
            speaks it right after.
          </p>
          <p>
            📌 <strong>Worship came first, and the promise of ordinary life came second.</strong>
          </p>
          <p>
            That is a pattern worth remembering the next time you are waiting on God to tell
            you what normal life looks like again.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. A New Beginning, Not the End
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Genesis 9 opens with God blessing Noah and his sons and repeating the same charge
            given back at creation.
          </p>
        </div>
        <VerseQuote
          text="And God blessed Noah and his sons, and said unto them, Be fruitful, and multiply, and replenish the earth."
          reference="Genesis 9:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ One common mix up here, worth clearing up plainly. The sweet savour promise
            and the famous rainbow are not the same moment.
          </p>
          <p>
            The promise in{" "}
            <ArticleLink href="/blog/genesis-8-explained">Genesis 8:21</ArticleLink> happens
            right at the altar. The rainbow and the formal covenant that goes with it come
            later, in{" "}
            <ArticleLink href="/blog/genesis-9-explained">Genesis 9:8 to 17</ArticleLink>.
          </p>
          <p>Keep the two straight. One is a response at the altar. The other is a sign in the sky.</p>
          <p>
            Together they frame the whole scene the same way. This is not just an ending to
            the flood story.
          </p>
          <p>It is a beginning.</p>
          <p>
            📌 <strong>Noah&apos;s first recorded act outside the ark was worship.</strong>
          </p>
          <p>
            Before the new world got a single crop in the ground, it got an altar. That tells
            you what it was built to run on.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ✅ Practical Tips: Worshipping First, Not Last
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Noah&apos;s altar was not a grand gesture. It was a habit lived out the moment he had a chance.</p>
          <p>Here are eight ways to build that same habit into your own life.</p>
        </div>
        <ol className="mt-4 list-decimal space-y-4 pl-6 text-lg leading-8 text-slate-700">
          <li>
            <strong>Thank God before you tell anyone else the good news.</strong> When
            relief finally comes, your first call does not have to be God. But let it be.
            Say it out loud before you say it to anyone else.
          </li>
          <li>
            <strong>Build your own small altar.</strong> You do not need stone and fire. A
            prayer, a journal entry, a moment on your knees the instant the pressure lifts
            is the same idea Noah acted out.
          </li>
          <li>
            <strong>Remember what carried you through, not just that it is over.</strong>
            Noah&apos;s offering looked back at the whole year, not just the dry ground. Name
            what God did during the hard part, not only at the finish.
          </li>
          <li>
            <strong>Expect ordinary life to feel strange at first.</strong> Seedtime and
            harvest had to start again for Noah too. If normal life feels unfamiliar after a
            hard season, that is not weakness. That is adjusting.
          </li>
          <li>
            <strong>Watch your heart, not just your circumstances.</strong> Genesis 8:21
            says plainly that the flood did not fix the human heart. A cleared trial does
            not automatically clean up what is inside you. Keep bringing that to God too.
          </li>
          <li>
            <strong>Let patience finish what it started.</strong> Noah waited for God&apos;s
            word to leave the ark even after the ground was dry. Do not rush past the last
            step God has you on just because relief is in sight.
          </li>
          <li>
            <strong>Give before you build.</strong> Noah&apos;s first structure outside the
            ark was an altar, not a house. Whatever you are about to build next, in work,
            family, or a fresh start, put worship first and let everything else follow it.
          </li>
          <li>
            <strong>Do not wait for a perfect heart to give thanks.</strong> God accepted
            Noah&apos;s offering while plainly saying the human heart was still evil from its
            youth. You do not need to feel fixed before you worship. Bring the real, unfinished you.
          </li>
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Bible Verses About Noah&apos;s First Act
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Four verses carry the whole scene. Start here if you want to hold onto this story.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Genesis 8:16</h3>
        <VerseQuote
          text="Go forth of the ark, thou, and thy wife, and thy sons, and thy sons' wives with thee."
          reference="Genesis 8:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            This is permission, not just an observation about dry ground. Noah is told to go,
            by name, with every member of his family named alongside him.
          </p>
          <p>
            Nobody is left behind and nobody steps out ahead of the rest. The whole family
            that went in together comes out together.
          </p>
          <p>
            It echoes the care God took the whole way through the story, the same care shown
            back in{" "}
            <ArticleLink href="/blog/why-did-god-choose-noah">why God chose Noah</ArticleLink>{" "}
            in the first place.
          </p>
          <p>Nothing about this rescue was careless. The ending matches the beginning.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Genesis 8:20</h3>
        <VerseQuote
          text="And Noah builded an altar unto the LORD; and took of every clean beast, and of every clean fowl, and offered burnt offerings on the altar."
          reference="Genesis 8:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            This is the verse the whole article is built on. Worship, first, before shelter
            or food or a single word about what comes next.
          </p>
          <p>
            It is the shortest possible answer to a question a lot of people search for: what
            did Noah do after the flood. He worshipped.
          </p>
          <p>
            If you want the wider story of the boat itself, from its size to how it has been
            searched for,{" "}
            <ArticleLink href="/blog/5-things-you-didnt-know-about-noahs-ark">
              five things you probably did not know about Noah&apos;s ark
            </ArticleLink>{" "}
            fills in the rest.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Genesis 8:21</h3>
        <VerseQuote
          text="And the LORD smelled a sweet savour; and the LORD said in his heart, I will not again curse the ground any more for man's sake."
          reference="Genesis 8:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            This is God&apos;s response to the altar, not a reward for a perfect people. He
            says this knowing exactly how flawed the people He is speaking about still are.
          </p>
          <p>That is a promise of patience, not a verdict of approval.</p>
          <p>
            Hold onto that if you have ever felt like God only stays close to you when you
            have earned it.
          </p>
          <p>He did not wait for Noah&apos;s family to become sinless before He promised to stay patient with them.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Genesis 8:22</h3>
        <VerseQuote
          text="While the earth remaineth, seedtime and harvest, and cold and heat, and summer and winter, and day and night shall not cease."
          reference="Genesis 8:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            This is the verse for anyone waiting for ordinary life to feel normal again after
            something has shaken it.
          </p>
          <p>
            The seasons did not stop because the world was undone. They were promised to
            keep turning.
          </p>
          <p>
            Whatever flood you are walking out of right now, this verse is a reminder that
            ordinary days are still coming, even if they feel far off tonight.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Noah After the Flood
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What is the first thing Noah did when he left the ark?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He built an altar to the LORD and offered burnt offerings from the clean animals
          and birds he had brought onto the ark. Genesis 8:20 records it as his first
          recorded act once he and his family stepped onto dry ground.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why did Noah build an altar after the flood?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          An altar was the normal way people in the Bible gave thanks and made an offering to
          God. After surviving a year on the ark, Noah&apos;s altar was his way of putting
          God first before anything else he might build or plant next. It was also possible
          only because God had already told him, back in Genesis 7, to bring extra clean
          animals for exactly this purpose.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What does Genesis 8:21 mean by a sweet savour?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It does not mean God was hungry. A sweet savour is the Bible&apos;s way of saying
          God received the offering with favour. It describes His response, not a physical
          smell He needed.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Did God promise never to flood the earth again in Genesis 8?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          In Genesis 8:21, God says in His heart that He will not again curse the ground or
          destroy every living thing as He had done. The formal covenant and the rainbow that
          seal that promise come a little later, in Genesis 9:8 to 17.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Is the rainbow covenant the same as the altar in Genesis 8?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. The altar and God&apos;s response to it happen in Genesis 8, right after Noah
          leaves the ark. The rainbow and the covenant that goes with it are given later, in
          Genesis 9:8 to 17, as the sign of that same promise.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why did Noah bring extra clean animals onto the ark?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          God told Noah in Genesis 7:2 to bring clean animals on by sevens instead of by
          twos. Those extra animals are exactly what made Noah&apos;s offering in Genesis 8
          possible. The provision for worship was made before Noah even needed it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Did the flood remove sin from the human heart?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. Genesis 8:21 says plainly that the imagination of man&apos;s heart is evil from
          his youth, spoken right after the flood. The flood judged a wicked generation. It
          did not change the nature of the people who survived it. That is precisely why
          Scripture keeps pointing forward to a deeper remedy than water ever could provide.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What does seedtime and harvest mean in Genesis 8:22?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is God&apos;s promise that the ordinary cycle of planting, growing, and
          gathering crops, along with the seasons and day and night, would keep going for as
          long as the earth remains. It is a promise of stability after total upheaval.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          How long was Noah on the ark before he left it?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Genesis 8:13 to 14 places it in the six hundred and first year of Noah&apos;s life,
          by the second month, which works out to a little over a year from when the flood
          began. Even once the ground was dry, Noah waited for God to tell him to go.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What can Christians learn from Noah building an altar first?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          That worship belongs at the start of a new season, not as an afterthought once
          everything else is settled. Noah had every reason to focus on shelter and food
          first. He put God first instead, and that order is the real lesson of the passage.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Has Noah&apos;s ark ever actually been found?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No discovery has ever been confirmed by serious archaeology, despite many
          announced searches over the years. Genesis itself only says the ark came to rest
          on the mountains of Ararat, a range, not a single named peak, which is part of why
          it has been so hard to pin down. The question of finding the ark is covered more
          fully in{" "}
          <ArticleLink href="/blog/have-they-found-noahs-ark">
            have they found Noah&apos;s ark
          </ArticleLink>
          .
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>So what was the first thing Noah did after the flood?</p>
          <p>He built an altar. He worshipped. He gave thanks before he did anything else.</p>
          <p>
            📌 <strong>Not a house. Not a field. An altar.</strong>
          </p>
          <p>
            That single choice tells you what kind of man stepped off that ark, and what kind
            of world God meant to build with him.
          </p>
          <p>
            📌 <strong>God is patient with an unchanged heart, and He still promises
            ordinary life will keep turning.</strong>
          </p>
          <p>Seedtime and harvest. Cold and heat. Summer and winter. Day and night.</p>
          <p>The world after the flood was still a broken world. But it was not left without mercy.</p>
          <p>
            You will have your own moments when the water finally goes down. A hard season
            ends. A door finally opens.
          </p>
          <p>When it does, remember Noah.</p>
          <p>
            He had a whole new world waiting for him and a lifetime of work ahead. None of
            it came before the altar.
          </p>
          <p>Build the altar first. Let everything else come after.</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
