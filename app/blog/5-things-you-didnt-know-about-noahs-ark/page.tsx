import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("5-things-you-didnt-know-about-noahs-ark", {
  title: "5 Things You Didn't Know About Noah's Ark",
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

export default function FiveThingsYouDidntKnowAboutNoahsArkPage() {
  return (
    <BlogPostShell
      slug="5-things-you-didnt-know-about-noahs-ark"
      title={<>🚢 5 Things You Didn&apos;t Know About Noah&apos;s Ark</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>You know the Noah&apos;s ark facts from a felt board in Sunday school.</p>
            <p>Two by two. A big boat. A rainbow at the end.</p>
            <p>It is a sweet picture. It is also missing most of the story.</p>
            <p>
              📌 <strong>The real account in Genesis 6 through 9 is stranger, longer, and more
              specific than the children&apos;s version ever lets on.</strong>
            </p>
            <p>Most of us stopped reading the flood story around age seven and never went back.</p>
            <p>So we carry a cartoon in our head instead of the text God actually wrote.</p>
            <p>
              Maybe you have taught this story to your own kids using the same felt board pieces
              someone once used on you.
            </p>
            <p>
              Maybe you have sat in a sermon on Noah and realized halfway through that you could not
              actually remember the order the events happened in.
            </p>
            <p>That is not a knock on you. It is just what happens when a story gets retold more than it gets read.</p>
            <p>
              Here are five things you likely did not know about Noah&apos;s ark, straight from the
              King James text, with the verse for each one so you can check it yourself.
            </p>
            <p>None of this is new information God hid from you.</p>
            <p>It was always sitting right there in Genesis. Most of us just never slowed down enough to see it.</p>
            <p>
              📖 Grab a Bible, or open one on your phone, and keep it nearby. You are going to want to
              check some of these for yourself, and you should.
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
          <p>You might think this is trivia. It is not.</p>
          <p>
            <strong>How you read Genesis 6 through 9 says something about how you read the whole Bible.</strong>
          </p>
          <p>If you only know the felt board version, you are not reading Scripture. You are reading a summary of a summary.</p>
          <p>And a summary can never hold the weight that the actual words hold.</p>
          <p>
            ⚠️ <strong>Skimming is not the same as knowing.</strong>
          </p>
          <p>
            Every detail these five facts are built on is sitting inside the account of{" "}
            <ArticleLink href="/blog/why-did-god-choose-noah">why God chose Noah</ArticleLink> in the
            first place, and it matters because it is not decoration. It is how God chose to tell
            you what He did and why.
          </p>
          <p>The flood was not a nice bedtime story. It was the most serious act of judgment and mercy in the early Bible.</p>
          <p>A man obeyed in exact detail, for over a year, through things that made no sense while he was doing them.</p>
          <p>
            📌 <strong>That kind of obedience deserves more than a glance at a picture book.</strong>
          </p>
          <p>
            And here is the part that touches your life directly, not just Noah&apos;s. The same God
            who gave exact, specific instructions to one man about wood, animals, and a door is the
            same God who speaks into your life today.
          </p>
          <p>
            If you trust Him with the small print in Genesis, you can trust Him with the small print
            of what He is asking of you right now.
          </p>
          <p>So slow down with me. Open to Genesis 6, 7, and 8. Let&apos;s actually look at what is there.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 What the Bible Actually Says About Noah&apos;s Ark
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. It Was Not Just Two of Every Animal
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Say the words &quot;Noah&apos;s ark&quot; and almost everyone pictures animals filing in two by two.</p>
          <p>That picture is only half right.</p>
        </div>
        <VerseQuote
          text="And of every living thing of all flesh, two of every sort shalt thou bring into the ark, to keep them alive with thee; they shall be male and female."
          reference="Genesis 6:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Two of every sort. That is the verse everybody remembers.</p>
          <p>But keep reading into the next chapter, because God gives Noah a second, more specific instruction.</p>
        </div>
        <VerseQuote
          text="Of every clean beast thou shalt take to thee by sevens, the male and his female: and of beasts that are not clean by two, the male and his female. Of fowls also of the air by sevens, the male and the female; to keep seed alive upon the face of all the earth."
          reference="Genesis 7:2-3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Seven pairs of every clean animal and of birds. Only one pair of the animals that were not clean.</p>
          <p>❓ Why the difference?</p>
          <p>
            📌 <strong>Genesis 8:20 answers the question, and it is easy to miss because it comes two
            chapters later.</strong>
          </p>
        </div>
        <VerseQuote
          text="And Noah builded an altar unto the LORD; and took of every clean beast, and of every clean fowl, and offered burnt offerings on the altar."
          reference="Genesis 8:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Noah sacrificed from the clean animals the moment he stepped off the ark.</p>
          <p>If he had only brought one pair of each, that offering would have wiped out the only breeding pair left on earth.</p>
          <p>The extra pairs were not random. They were provision for worship that had not happened yet.</p>
          <p>
            💡 God was planning Noah&apos;s altar back in Genesis 7, before the rain had even started
            to fall.
          </p>
          <p>
            Notice something else here too. The distinction between clean and unclean animals shows
            up long before the dietary laws of Leviticus. It was already a working category in
            Noah&apos;s world, generations before Moses.
          </p>
          <p>
            Scripture does not pause to explain what clean and unclean meant to Noah. It simply
            assumes he already understood the categories and trusts the reader to keep reading
            rather than demand an explanation on the spot.
          </p>
          <p>
            📌 <strong>That is worth sitting with. God had already been teaching His people how to
            approach Him long before there was a written law telling them how.</strong>
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The Flood Was Not Over After Forty Days
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Everybody knows the number forty.</p>
          <p>Forty days and forty nights of rain. That part is true.</p>
        </div>
        <VerseQuote text="And the rain was upon the earth forty days and forty nights." reference="Genesis 7:12" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>But forty days is only when the rain stopped falling. It is not when the flood ended.</p>
          <p>Read the next piece of the timeline.</p>
        </div>
        <VerseQuote text="And the waters prevailed upon the earth an hundred and fifty days." reference="Genesis 7:24" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>One hundred and fifty days. That is five months of water still covering the earth after the rain had already stopped.</p>
          <p>Then comes another marker, months later still.</p>
        </div>
        <VerseQuote
          text="And the ark rested in the seventh month, on the seventeenth day of the month, upon the mountains of Ararat."
          reference="Genesis 8:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The ark touches ground in month seven. But touching a mountain is not the same as the ground being dry.</p>
          <p>Look how much longer Noah actually waited.</p>
        </div>
        <VerseQuote
          text="And it came to pass in the six hundredth and first year, in the first month, the first day of the month, the waters were dried up from off the earth: and Noah removed the covering of the ark, and looked, and, behold, the face of the ground was dry. And in the second month, on the seven and twentieth day of the month, was the earth dried."
          reference="Genesis 8:13-14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Noah went into the ark when he was six hundred years old.</p>
          <p>The earth was not fully dry until he was six hundred and one.</p>
          <p>
            📌 <strong>Line up every date Genesis gives, and Noah and his family were inside that ark
            for about a year.</strong>
          </p>
          <p>Not forty days. A year. Living on a boat, with no window to the outside world for most of it, trusting a promise they could not verify.</p>
          <p>
            That timeline is laid out in full in{" "}
            <ArticleLink href="/blog/genesis-8-explained">Genesis 8 explained</ArticleLink>, and it is
            worth reading slowly, because patience is the quiet theme of the whole chapter.
          </p>
          <p>
            Think about what that means for eight people and every animal with them, cooped up
            together for the better part of a year, long after the rain had stopped and the sky had
            cleared.
          </p>
          <p>
            There would have been weeks where nothing visibly changed from one day to the next.
            Water, as far as the eye could see, for month after month.
          </p>
          <p>
            ⚠️ Imagine how easy it would have been to assume God had forgotten them, or that the
            instructions had run out somewhere along the way.
          </p>
          <p>
            Noah did not get a countdown. He got obedience one day at a time, the same way most of us
            actually have to live out our own waiting.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. The Raven Came Before the Dove
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Everybody remembers the dove and the olive leaf.</p>
          <p>Almost nobody remembers that the dove was not the first bird Noah sent out.</p>
        </div>
        <VerseQuote
          text="And it came to pass at the end of forty days, that Noah opened the window of the ark which he had made: And he sent forth a raven, which went forth to and fro, until the waters were dried up from off the earth."
          reference="Genesis 8:6-7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>A raven first. A scavenger bird that could land on floating debris and survive without finding dry ground.</p>
          <p>It kept going back and forth, and Scripture does not say it ever returned to the ark.</p>
          <p>Only after that does Noah try a different bird.</p>
        </div>
        <VerseQuote
          text="Also he sent forth a dove from him, to see if the waters were abated from off the face of the ground; But the dove found no rest for the sole of her foot, and she returned unto him into the ark, for the waters were on the face of the whole earth: then he put forth his hand, and took her, and pulled her in unto him into the ark."
          reference="Genesis 8:8-9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The dove needs dry ground to rest on. It found none, so it came straight back.</p>
          <p>Notice that Noah did not just open the door and check. He waited seven more days.</p>
        </div>
        <VerseQuote
          text="And he stayed yet other seven days; and again he sent forth the dove out of the ark; And the dove came in to him in the evening; and, lo, in her mouth was an olive leaf pluckt off: so Noah knew that the waters were abated from off the earth."
          reference="Genesis 8:10-11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>A fresh olive leaf, plucked off, not just found floating. That meant a living tree was now above the waterline somewhere.</p>
          <p>Noah still did not rush. He waited another seven days and sent the dove out one last time.</p>
        </div>
        <VerseQuote
          text="And he stayed yet other seven days; and sent forth the dove; which returned not again unto him any more."
          reference="Genesis 8:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>No return this time. The dove had found enough dry land to stay.</p>
          <p>
            📌 <strong>A raven, then a dove three separate times, over weeks of waiting. That is a
            careful process, not a single hopeful toss into the sky.</strong>
          </p>
          <p>Noah was testing the evidence patiently instead of guessing. That is a habit worth learning from.</p>
          <p>
            Think about the gap between each attempt. Seven days of waiting, every single time,
            before trying again.
          </p>
          <p>
            That is not the behavior of a man in a hurry to declare victory. It is the behavior of a
            man who would rather wait for real confirmation than act on a hopeful guess.
          </p>
          <p>
            💡 Faith and patience are not opposites in this story. They work together, one testing
            the ground while the other keeps waiting for the answer.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. God Shut the Door, Not Noah
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Picture the scene for a second. The animals are loaded. The family is inside. The rain is about to start.</p>
          <p>Who closes the door?</p>
        </div>
        <VerseQuote
          text="And they that went in, went in male and female of all flesh, as God had commanded him: and the LORD shut him in."
          reference="Genesis 7:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Not Noah. The LORD.</p>
          <p>
            💡 <strong>The same God who told Noah to build the ark is the one who sealed him inside
            it.</strong>
          </p>
          <p>Once that door shut, there was nothing left for Noah to control. No last minute decision to make. No door to reopen if he had second thoughts about a neighbor outside.</p>
          <p>The full account of that moment, and the faith it took to walk into it, is in <ArticleLink href="/blog/genesis-7-explained">Genesis 7 explained</ArticleLink>.</p>
          <p>Noah&apos;s part was to obey and build. The shutting of the door was God&apos;s part, and God&apos;s part alone.</p>
          <p>
            ❓ Is there something in your life right now where you are still gripping the door handle,
            trying to control a decision that was never yours to finish?
          </p>
          <p>
            Picture how final that sound would have been. A heavy wooden door, sealed shut, while the
            sky was still clear outside.
          </p>
          <p>
            From that point forward, Noah could not open it, check on it, or change his mind about
            it. The decision had already passed out of his hands and into God&apos;s.
          </p>
          <p>
            📌 <strong>Sometimes obedience means doing the building. Sometimes it means letting go of
            the door once you have.</strong>
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Water Was Not Just Rain
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>We call it the flood, and we picture rain. Lots and lots of rain.</p>
          <p>But rain was only part of what happened.</p>
        </div>
        <VerseQuote
          text="In the six hundredth year of Noah's life, in the second month, the seventeenth day of the month, the same day were all the fountains of the great deep broken up, and the windows of heaven were opened."
          reference="Genesis 7:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Two separate sources, named in the same breath.</p>
          <p>The windows of heaven opened. That is the rain.</p>
          <p>The fountains of the great deep broken up. That is water rising up from below, not just falling from above.</p>
          <p>
            📌 <strong>This was not a heavy storm. It was water coming at the earth from two
            directions at once.</strong>
          </p>
          <p>That single verse, read closely, explains why a flood on that scale could happen at all, and why the chapter treats it as something far beyond ordinary weather.</p>
          <p>Scripture names the source so you know this was not nature running wild. It was the God who made the deep and the sky, both, acting on His own word.</p>
          <p>
            Think about what that detail means for the scale of what Noah had agreed to build an ark
            for, long before a single drop had fallen.
          </p>
          <p>
            He was not preparing for a bad storm season. He was preparing for the ground underneath
            his own feet to give way at the same moment the sky opened above him.
          </p>
          <p>
            📖 That is exactly the kind of instruction that only makes sense if you actually believe
            the One giving it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ✅ Practical Tips: How to Read Bible Stories You Think You Already Know
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>If five details from one story caught you off guard, the problem is not your Bible. It is the pace.</p>
          <p>Here are six ways to actually see what you keep reading past.</p>
        </div>
        <ol className="mt-4 list-decimal space-y-4 pl-6 text-lg leading-8 text-slate-700">
          <li>
            <strong>Read the whole account before you read about it.</strong> Open Genesis 6 through 9
            yourself before you watch a video or read another article, this one included. Let the
            text speak first.
          </li>
          <li>
            <strong>Track the numbers.</strong> Ages, days, months. Writing them down in order is how
            you catch the real length of time Noah spent on that ark instead of assuming forty days.
          </li>
          <li>
            <strong>Ask why twice.</strong> When a detail seems odd, like seven pairs instead of two,
            ask why, and then ask why again. Genesis usually answers its own questions a chapter or two later.
          </li>
          <li>
            <strong>Notice who does the action.</strong> Who builds, who commands, who shuts the door.
            Subjects and verbs carry more theology than most readers ever stop to notice.
          </li>
          <li>
            <strong>Read it in one sitting at least once.</strong> Stories broken into weekly chunks
            lose their shape. Read Genesis 6 through 9 start to finish in one sitting and watch how
            differently it lands.
          </li>
          <li>
            <strong>Build the habit, not just the moment.</strong> One careful reading will not change
            how you read the whole Bible.{" "}
            <ArticleLink href="/blog/how-to-read-the-bible">
              Building a real reading habit
            </ArticleLink>{" "}
            is what turns slow reading into a way of life.
          </li>
        </ol>
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>None of this takes special training.</p>
          <p>It takes slowing down, which is the one thing our phones have trained out of most of us.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top 5 Bible Verses About Noah&apos;s Ark
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>If you only remember five verses from the whole flood account, let them be these.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Genesis 6:14</h3>
        <VerseQuote
          text="Make thee an ark of gopher wood; rooms shalt thou make in the ark, and shalt pitch it within and without with pitch."
          reference="Genesis 6:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The very first instruction God gives Noah about the ark.</p>
          <p>Specific wood. Specific rooms. Specific sealing, inside and out.</p>
          <p>God does not hand Noah a vague idea. He hands him a blueprint, and Noah&apos;s only job is to follow it exactly.</p>
          <p>
            Notice how practical the instruction is. Rooms, meaning compartments, for the animals and
            the family to actually live in for the long stretch ahead. Pitch, inside and out, to keep
            a wooden hull from taking on water for months at a time.
          </p>
          <p>
            📌 <strong>God&apos;s instructions were not just spiritual. They were engineering, and
            Noah needed both to survive.</strong>
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Genesis 6:22</h3>
        <VerseQuote
          text="Thus did Noah; according to all that God commanded him, so did he."
          reference="Genesis 6:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>One sentence. No complaint recorded. No negotiation recorded.</p>
          <p>
            Scripture never states the exact number of years Noah spent building the ark, only that
            he had sons after God first spoke to him and that those sons were grown men with wives by
            the time the flood came, so it was years, not weeks.
          </p>
          <p>
            And this is the verse Scripture uses to sum up all of that time: according to all that
            God commanded him, so did he.
          </p>
          <p>
            📌 <strong>All of it.</strong> Not most of it. Not the parts that made sense to his
            neighbors watching a boat go up on dry land.
          </p>
          <p>
            Imagine building something for years with no evidence it would ever be needed, while
            people around you questioned your sanity the entire time.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Genesis 7:16</h3>
        <VerseQuote
          text="And they that went in, went in male and female of all flesh, as God had commanded him: and the LORD shut him in."
          reference="Genesis 7:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The verse that holds fact number four from this list.</p>
          <p>Noah obeyed right up to the door. God handled what came after.</p>
          <p>
            Read the order of the verse again. Noah and his family and the animals went in, as God
            had commanded. Then, separately, the LORD shut him in.
          </p>
          <p>
            💡 Two different actors, two different actions. Human obedience first, divine sealing
            second. The verse will not let you collapse the two into one.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Genesis 8:1</h3>
        <VerseQuote
          text="And God remembered Noah, and every living thing, and all the cattle that was with him in the ark: and God made a wind to pass over the earth, and the waters asswaged;"
          reference="Genesis 8:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>God remembered Noah. Not because God had forgotten, but because this is the turning point of the whole story.</p>
          <p>After months of rising water, the first move toward relief begins with that word. Remembered.</p>
          <p>The same God who shut the door is the God who starts the water going back down.</p>
          <p>
            Notice it says God remembered every living thing with Noah too, not Noah alone. The
            animals crammed into that ark for months were not an afterthought to God either.
          </p>
          <p>
            📌 <strong>The wind that dries the earth in this verse is the same kind of simple,
            direct action as the word that first called light into being.</strong> God does not need
            elaborate means to accomplish exactly what He intends.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Genesis 8:20</h3>
        <VerseQuote
          text="And Noah builded an altar unto the LORD; and took of every clean beast, and of every clean fowl, and offered burnt offerings on the altar."
          reference="Genesis 8:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The verse that solves fact number one.</p>
          <p>The first thing Noah builds on dry ground is not a house. It is an altar.</p>
          <p>Before shelter, before food, before anything else, worship.</p>
          <p>
            ❓ After everything Noah had just survived, what would you have built first? For most of
            us, it would not be an altar.
          </p>
          <p>
            📌 <strong>What a person turns to first, the moment the pressure lifts, says plainly where their heart actually lives.</strong>
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Noah&apos;s Ark
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How long was Noah on the ark?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Roughly a year. Noah was six hundred years old when he entered the ark, and Genesis 8:13-14
          says the earth was not fully dry until he was six hundred and one. The rain itself lasted
          only forty days, but the water, and Noah&apos;s time inside the ark, lasted far longer than that.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How many animals were on Noah&apos;s ark?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Two of every unclean animal and seven pairs of every clean animal and bird, according to
          Genesis 6:19 and Genesis 7:2-3. Scripture never gives a total count, since the point of the
          account is obedience and preservation, not a census.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Noah send out a raven first?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          A raven can survive without finding dry land, since it can land on floating debris and feed
          on carrion. Genesis 8:7 says it went to and fro rather than returning, which told Noah less
          than he needed. The dove, which needs solid ground to rest on, gave him a clearer answer a
          little later.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did God shut the door of the ark Himself?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Genesis 7:16 says plainly that the LORD shut Noah in, after Noah and the animals had already
          gone in as God commanded. Scripture does not explain the reason in so many words, but it
          marks a clear line: Noah&apos;s part was obedience, and the final, decisive act belonged to God alone.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did it rain for forty days during the flood?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes, Genesis 7:12 says the rain fell forty days and forty nights. But the flood itself lasted
          much longer. Genesis 7:24 says the waters prevailed a hundred and fifty days, and the earth
          was not fully dry for months after that.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Where did all the flood water come from?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Genesis 7:11 names two sources, broken up on the same day: the fountains of the great deep
          and the windows of heaven. That is water rising from below the earth and falling from above
          it at the same time, which is part of why the flood covered the whole earth rather than
          behaving like an ordinary storm.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Noah build an altar as soon as he left the ark?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Genesis 8:20 records it as the first recorded act Noah took on dry ground. He had carried
          extra clean animals onto the ark specifically for this moment, which shows the offering was
          planned by God long before the flood ever ended.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is there any evidence Noah&apos;s ark has been found?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Several sites, mostly around Mount Ararat, have been claimed over the years, and none have
          held up to scrutiny.{" "}
          <ArticleLink href="/blog/have-they-found-noahs-ark">
            Have They Found Noah&apos;s Ark?
          </ArticleLink>{" "}
          walks through the claims and the evidence honestly, rather than promising a discovery the facts do not support.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Noah&apos;s ark a real event or a legend?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Genesis presents it as real history, with real dates, a real man&apos;s age, and a real
          timeline. Jesus Himself referred to the days of Noah as a historical reference point in
          Matthew 24, treating it the same way He treated other Old Testament events.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is the lesson of Noah&apos;s ark?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          At the center of it is a man who obeyed God in exact detail, for a long time, with no
          visible proof that he was right to do so, until the day the proof arrived. It is a story
          about trusting God&apos;s word over your own eyes.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How old was Noah when the flood happened?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Six hundred years old, according to Genesis 7:11. He had already spent decades building the
          ark before that, following a command God gave him long before the rain ever started.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Five details. All of them sitting in plain sight in Genesis 6 through 8.</p>
          <p>Seven pairs of clean animals, waiting for an altar nobody had built yet.</p>
          <p>A year on the water, not forty days.</p>
          <p>A raven first, then a careful dove, sent out three separate times.</p>
          <p>A door that Noah did not get to close himself.</p>
          <p>Water rising from below the earth at the same moment it was falling from above it.</p>
          <p>
            📌 <strong>Look how much we miss when we do not slow down and read it for
            ourselves.</strong>
          </p>
          <p>None of these details change who God is. They were always true, whether anyone noticed them or not.</p>
          <p>What changes is what you see, and what you carry out of the text, when you actually read it instead of recalling a childhood version of it.</p>
          <p>So here is the one next step.</p>
          <p>Open Genesis 6 tonight. Read straight through to the end of chapter 8.</p>
          <p>Go slow. Let the numbers register. Let the details stand out the way they were always meant to.</p>
          <p>The Bible is not thin on substance. We are often just moving too fast across the top of it.</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
