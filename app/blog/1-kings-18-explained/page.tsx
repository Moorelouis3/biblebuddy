import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-kings-18-explained", {
  title: "1 Kings 18 Explained: Elijah's Showdown on Mount Carmel",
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

export default function OneKingsEighteenExplainedPage() {
  return (
    <BlogPostShell
      slug="1-kings-18-explained"
      title={<>📖 1 Kings 18 Explained: Elijah&apos;s Showdown on Mount Carmel</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>One man stands on a mountain against four hundred and fifty prophets, and does not blink.</p>
            <p>
              <strong>1 Kings 18 explained</strong> is the chapter the whole Elijah story has been
              building toward since the drought was first announced two chapters ago. Three dry
              years later, Elijah finally comes out of hiding, meets a frightened court official
              named Obadiah, confronts Ahab face to face, and calls all of Israel to Mount Carmel
              for a contest that will settle, in one afternoon, which God is actually God.
            </p>
            <p>Maybe you have stood in a room where everyone around you believed something you knew was not true.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Elijah wait three years before showing himself again?</li>
            <li>❓ Who was Obadiah, and why was he so afraid of Elijah?</li>
            <li>❓ What actually happens during the contest on Mount Carmel?</li>
            <li>❓ And why does Elijah have the prophets of Baal killed?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter has one question underneath all the drama: how long can you
              keep worshiping two gods at once before you have to pick one?</strong>
            </p>
            <p>
              What follows goes straight through the chapter in order: Elijah sent back to Ahab,
              the secret believer hiding inside Jezebel&apos;s own palace, the public challenge on
              Carmel, the hours of silence from Baal, the fire that falls from heaven, and the small
              cloud that finally ends a three year drought.
            </p>
            <p>Nothing about this chapter happens quietly.</p>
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
            <ArticleLink href="/blog/1-kings-17-explained">1 Kings 17</ArticleLink> introduced{" "}
            <ArticleLink href="/blog/who-was-elijah">Elijah</ArticleLink> with no backstory at all.
            He told Ahab a drought was coming, then survived it himself at the brook Cherith, fed
            twice a day by ravens, before being sent even further out to a widow in Zarephath. Her
            jar of oil never ran dry, and when her son stopped breathing, Elijah&apos;s prayer
            became the first resurrection recorded in the Bible.
          </p>
          <p>
            None of that happened in Israel, and none of it happened in public. 1 Kings 18 opens
            three years into the drought Elijah announced, and sends him straight back into the one
            place he has been missing from since the start: in front of the king.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Kings 18 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Sent Back to Ahab, in the Middle of a Famine (verses 1 and 2)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with no transition from the quiet life at Zarephath. God simply sends Elijah back out.</p>
        </div>
        <VerseQuote
          text="And it came to pass after many days, that the word of the LORD came to Elijah in the third year, saying, Go, shew thyself unto Ahab; and I will send rain upon the earth."
          reference="1 Kings 18:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The next verse makes clear what three years without rain has actually done to the land.</p>
        </div>
        <VerseQuote text="And Elijah went to shew himself unto Ahab. And there was a sore famine in Samaria." reference="1 Kings 18:2" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The rain is promised in the very same verse that sends Elijah back into
            danger.</strong> God does not wait for the drought to end before telling Elijah it
            will. He tells him to go first, with the promise still unfulfilled.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Obadiah, the Believer Hiding Inside Jezebel&apos;s Own Household (verses 3 to 15)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Before Elijah and Ahab ever meet again, the chapter introduces a man neither of them expected to matter this much.</p>
        </div>
        <VerseQuote
          text="And Ahab called Obadiah, which was the governor of his house. (Now Obadiah feared the LORD greatly:"
          reference="1 Kings 18:3"
        />
        <VerseQuote
          text="For it was so, when Jezebel cut off the prophets of the LORD, that Obadiah took an hundred prophets, and hid them by fifty in a cave, and fed them with bread and water.)"
          reference="1 Kings 18:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Obadiah runs Ahab&apos;s own household while secretly keeping a hundred of
            the LORD&apos;s prophets alive, inside the reach of the same{" "}
            <ArticleLink href="/blog/who-is-jezebel">Jezebel</ArticleLink> who had been killing
            them.</strong> He never gets the public confrontation Elijah gets. His faithfulness is
            the kind nobody sees, risked every day he keeps his job.
          </p>
          <p>Ahab sends Obadiah out searching for grass to keep the royal horses alive, and on that errand he runs straight into the one man all of Israel has been hunting.</p>
        </div>
        <VerseQuote
          text="And as Obadiah was in the way, behold, Elijah met him: and he knew him, and fell on his face, and said, Art thou that my lord Elijah?"
          reference="1 Kings 18:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Obadiah&apos;s response is not joy. It is panic.</p>
        </div>
        <VerseQuote
          text="As the LORD thy God liveth, there is no nation or kingdom, whither my lord hath not sent to seek thee: and when they said, He is not there; he took an oath of the kingdom and nation, that they found thee not."
          reference="1 Kings 18:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Ahab has searched every neighboring kingdom for Elijah, under oath. Obadiah knows
            exactly how badly his king wants this man found, and now he is the one being asked to
            deliver him.
          </p>
          <p>Elijah answers Obadiah&apos;s fear with a plain promise, not a rebuke.</p>
        </div>
        <VerseQuote
          text="And Elijah said, As the LORD of hosts liveth, before whom I stand, I will surely shew myself unto him to day."
          reference="1 Kings 18:15"
        />

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. &quot;Art Thou He That Troubleth Israel?&quot; (verses 16 to 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Ahab finally meets the man he has spent three years hunting, and opens with an accusation.</p>
        </div>
        <VerseQuote
          text="And it came to pass, when Ahab saw Elijah, that Ahab said unto him, Art thou he that troubleth Israel?"
          reference="1 Kings 18:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah does not defend himself. He turns the accusation straight back around.</p>
        </div>
        <VerseQuote
          text="And he answered, I have not troubled Israel; but thou, and thy father's house, in that ye have forsaken the commandments of the LORD, and thou hast followed Baalim."
          reference="1 Kings 18:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Ahab blames the drought on the man who announced it. Elijah blames it on the
            king who caused it.</strong> &quot;Baalim&quot; is simply the plural of Baal, the god
            whose grove and altar Ahab&apos;s own household had built back in{" "}
            <ArticleLink href="/blog/1-kings-16-explained">1 Kings 16</ArticleLink>. Elijah does not
            back down from the king who has been hunting him. He issues a challenge instead.
          </p>
        </div>
        <VerseQuote
          text="Now therefore send, and gather to me all Israel unto mount Carmel, and the prophets of Baal four hundred and fifty, and the prophets of the groves four hundred, which eat at Jezebel's table."
          reference="1 Kings 18:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Eight hundred and fifty prophets, fed daily at the palace, against one man who has spent
            the last three years at a brook and in a widow&apos;s loft. Ahab agrees to the terms.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. &quot;How Long Will You Limp Between Two Gods?&quot; (verses 20 to 24)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Everyone gathers at Carmel, and Elijah speaks first, not to the prophets, but to the crowd watching them.</p>
        </div>
        <VerseQuote
          text="And Elijah came unto all the people, and said, How long halt ye between two opinions? if the LORD be God, follow him: but if Baal, then follow him. And the people answered him not a word."
          reference="1 Kings 18:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>Halt</strong> here does not mean stop. It means limp, the same word used
            elsewhere for someone hobbling between two directions, never fully committing to
            either leg. Israel has not rejected the LORD outright. They have simply been trying to
            keep both, and the crowd&apos;s total silence shows how uncomfortable that question
            actually is.
          </p>
          <p>Elijah proposes a test simple enough for everyone watching to judge for themselves.</p>
        </div>
        <VerseQuote
          text="Let them therefore give us two bullocks; and let them choose one bullock for themselves, and cut it in pieces, and lay it on wood, and put no fire under: and I will dress the other bullock, and lay it on wood, and put no fire under:"
          reference="1 Kings 18:23"
        />
        <VerseQuote
          text="And call ye on the name of your gods, and I will call on the name of the LORD: and the God that answereth by fire, let him be God. And all the people answered and said, It is well spoken."
          reference="1 Kings 18:24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Elijah does not ask the crowd to simply take his word for it. He builds a
            test anyone standing on that mountain can watch for themselves.</strong> Whatever
            happens next will not depend on his own claim alone.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Baal&apos;s Prophets Cry All Day, and Nothing Answers (verses 25 to 29)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah gives the four hundred and fifty prophets of Baal the first turn, and the longer start.</p>
        </div>
        <VerseQuote
          text="And they took the bullock which was given them, and they dressed it, and called on the name of Baal from morning even until noon, saying, O Baal, hear us. But there was no voice, nor any that answered. And they leaped upon the altar which was made."
          reference="1 Kings 18:26"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>At noon, Elijah does something the text does not soften.</p>
        </div>
        <VerseQuote
          text="And it came to pass at noon, that Elijah mocked them, and said, Cry aloud: for he is a god; either he is talking, or he is pursuing, or he is in a journey, or peradventure he sleepeth, and must be awaked."
          reference="1 Kings 18:27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Elijah is openly mocking a god he knows cannot hear anything at all.</strong>{" "}
            The prophets respond by escalating, not by stopping.
          </p>
        </div>
        <VerseQuote
          text="And they cried aloud, and cut themselves after their manner with knives and lancets, till the blood gushed out upon them."
          reference="1 Kings 18:28"
        />
        <VerseQuote
          text="And it came to pass, when midday was past, and they prophesied until the time of the offering of the evening sacrifice, that there was neither voice, nor any to answer, nor any that regarded."
          reference="1 Kings 18:29"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            From morning until the evening sacrifice, hours of shouting, cutting, and leaping, and
            the verse&apos;s own summary is blunt: no voice, no answer, nobody paying any
            attention at all. The same silence shows up when people reach for{" "}
            <ArticleLink href="/blog/why-god-doesnt-answer-prayers">
              a god that was never there to answer in the first place
            </ArticleLink>
            , stated three different ways in one verse so no reader can miss it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Elijah Rebuilds the Altar and Soaks It in Water (verses 30 to 35)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>When it is finally his turn, Elijah does not rush. He starts with repair, not performance.</p>
        </div>
        <VerseQuote
          text="And Elijah said unto all the people, Come near unto me. And all the people came near unto him. And he repaired the altar of the LORD that was broken down."
          reference="1 Kings 18:30"
        />
        <VerseQuote
          text="And Elijah took twelve stones, according to the number of the tribes of the sons of Jacob, unto whom the word of the LORD came, saying, Israel shall be thy name:"
          reference="1 Kings 18:31"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Twelve stones for twelve tribes, even though ten of those tribes belong to a
            kingdom that split away from the other two generations earlier.</strong> Elijah is not
            rebuilding an altar for half a nation. He rebuilds it for all of Israel, the way God
            named it, before the kingdom ever divided.
          </p>
          <p>Then Elijah makes the test harder for himself, not easier.</p>
        </div>
        <VerseQuote
          text="And he put the wood in order, and cut the bullock in pieces, and laid him on the wood, and said, Fill four barrels with water, and pour it on the burnt sacrifice, and on the wood."
          reference="1 Kings 18:33"
        />
        <VerseQuote
          text="And he said, Do it the second time. And they did it the second time. And he said, Do it the third time. And they did it the third time."
          reference="1 Kings 18:34"
        />
        <VerseQuote text="And the water ran round about the altar; and he filled the trench also with water." reference="1 Kings 18:35" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Twelve barrels of water, poured over the wood and the sacrifice and into a trench dug
            around the whole altar, in the middle of a three year drought where water is the one
            thing nobody can spare. Baal&apos;s prophets never once made their own test harder.
            Elijah makes his nearly impossible, on purpose.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. Fire Falls, and Rain Finally Comes (verses 36 to 46)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah&apos;s own prayer is short, and asks for something specific.</p>
        </div>
        <VerseQuote
          text="And it came to pass at the time of the offering of the evening sacrifice, that Elijah the prophet came near, and said, LORD God of Abraham, Isaac, and of Israel, let it be known this day that thou art God in Israel, and that I am thy servant, and that I have done all these things at thy word."
          reference="1 Kings 18:36"
        />
        <VerseQuote
          text="Hear me, O LORD, hear me, that this people may know that thou art the LORD God, and that thou hast turned their heart back again."
          reference="1 Kings 18:37"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah is not praying for his own vindication. He is praying for the crowd&apos;s heart to turn back. The answer comes immediately, and completely.</p>
        </div>
        <VerseQuote
          text="Then the fire of the LORD fell, and consumed the burnt sacrifice, and the wood, and the stones, and the dust, and licked up the water that was in the trench."
          reference="1 Kings 18:38"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The fire does not just burn the sacrifice. It burns the wood, the stones, the
            dust, and even the water in the trench.</strong> Nothing Elijah soaked to make the test
            harder survives. The crowd&apos;s response matches exactly what they just watched.
          </p>
        </div>
        <VerseQuote
          text="And when all the people saw it, they fell on their faces: and they said, The LORD, he is the God; the LORD, he is the God."
          reference="1 Kings 18:39"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The same crowd that answered Elijah&apos;s first question with total silence now says, twice, exactly what he asked them to decide. What happens to the prophets next is the hardest part of the chapter.</p>
        </div>
        <VerseQuote
          text="And Elijah said unto them, Take the prophets of Baal; let not one of them escape. And they took them: and Elijah brought them down to the brook Kishon, and slew them there."
          reference="1 Kings 18:40"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Scripture elsewhere commanded death for anyone who led Israel into worshiping other
            gods, treating it as a crime against the nation&apos;s covenant with God, not a private
            religious disagreement. That law, carried out at the exact place and moment the nation
            had just named the LORD as God, is what this verse describes.
          </p>
          <p>Only then does the promise from the first verse of the chapter actually arrive.</p>
        </div>
        <VerseQuote
          text="And Elijah said unto Ahab, Get thee up, eat and drink; for there is a sound of abundance of rain."
          reference="1 Kings 18:41"
        />
        <VerseQuote
          text="And said to his servant, Go up now, look toward the sea. And he went up, and looked, and said, There is nothing. And he said, Go again seven times."
          reference="1 Kings 18:43"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Elijah announces rain before a single cloud is visible, then sends his servant back
            to look six separate times at nothing at all. Confidence in God&apos;s word and the
            total absence of any evidence for it sit together for six straight trips up the
            mountain.
          </p>
        </div>
        <VerseQuote
          text="And it came to pass at the seventh time, that he said, Behold, there ariseth a little cloud out of the sea, like a man's hand."
          reference="1 Kings 18:44"
        />
        <VerseQuote
          text="And it came to pass in the mean while, that the heaven was black with clouds and wind, and there was a great rain."
          reference="1 Kings 18:45"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>A three year drought ends with a cloud small enough to fit in one
            hand.</strong> James 5 looks back on this exact moment and credits it to prayer, not
            just to a prophecy already spoken.
          </p>
        </div>
        <VerseQuote
          text="Elias was a man subject to like passions as we are, and he prayed earnestly that it might not rain: and it rained not on the earth by the space of three years and six months."
          reference="James 5:17"
        />
        <VerseQuote text="And he prayed again, and the heaven gave rain, and the earth brought forth her fruit." reference="James 5:18" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            1 Kings 18 never records Elijah&apos;s exact words on top of Carmel before the rain
            starts, only his posture, bowed down with his face between his knees. James fills that
            silence in, naming it what it was: prayer, from a man James insists was no different
            from anyone reading this.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Kings 18 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Was Elijah right to have the prophets of Baal killed?</strong> What the text
            says: verse 40 has Elijah order the four hundred and fifty prophets taken and slain at
            the brook Kishon, with no trial described beyond the contest itself. How this is read:
            Israel&apos;s covenant law treated leading the nation into worship of other gods as a
            crime against the whole community, not a personal grudge, and the prophets had just
            lost a public test naming the true God in front of all Israel. Most readers see this as
            a national act of judgment carried out under that law, in the exact place the people
            had just agreed the LORD was God, rather than as Elijah acting on his own authority.
          </p>
          <p>
            <strong>Why does the famine seem to continue even after Elijah is told rain is
            coming?</strong> What the text says: verse 1 promises rain in the same breath that sends
            Elijah back to Ahab, but verse 2 adds that the famine in Samaria was already severe, and
            the contest itself does not happen until much later in the same chapter. How this is
            read: the promise and its fulfillment are separated by the entire confrontation on
            Carmel, showing the drought&apos;s end was tied to Israel actually turning back to God,
            not to a set number of days simply running out.
          </p>
          <p>
            <strong>What does &quot;how long halt ye between two opinions&quot; actually
            mean?</strong> What the text says: verse 21 uses a word that elsewhere in the Old
            Testament describes someone limping or hobbling, not simply pausing to think. How this
            is read: Elijah is not asking Israel to stop for a moment. He is naming an unstable way
            of living, trying to balance on two different gods at once, and the crowd&apos;s total
            silence in the same verse shows how exposed that question left them.
          </p>
          <p>
            <strong>Does 1 Kings 18 itself ever say Elijah prayed for rain, the way James 5
            describes?</strong> What the text says: verse 42 only says Elijah went up to the top of
            Carmel, cast himself down, and put his face between his knees, without recording any
            words he spoke. How this is read: James 5:17 and 18 explicitly call this prayer,
            written from a New Testament vantage point looking back on this same event, naming what
            posture alone leaves unstated in 1 Kings 18 itself.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Kings 18
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Kings 18:21</h3>
        <VerseQuote
          text="How long halt ye between two opinions? if the LORD be God, follow him: but if Baal, then follow him."
          reference="1 Kings 18:21"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The question underneath the whole chapter, asked to a crowd that answers it with
          complete silence.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Kings 18:24</h3>
        <VerseQuote
          text="And call ye on the name of your gods, and I will call on the name of the LORD: and the God that answereth by fire, let him be God."
          reference="1 Kings 18:24"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A test built so plainly that it needs no interpreter, only two altars and an open sky to
          watch.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Kings 18:38</h3>
        <VerseQuote
          text="Then the fire of the LORD fell, and consumed the burnt sacrifice, and the wood, and the stones, and the dust, and licked up the water that was in the trench."
          reference="1 Kings 18:38"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          An answer thorough enough to erase every excuse. Even the water Elijah poured to make
          the test harder disappears with everything else.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Kings 18:39</h3>
        <VerseQuote text="And when all the people saw it, they fell on their faces: and they said, The LORD, he is the God; the LORD, he is the God." reference="1 Kings 18:39" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The same people who said nothing when first asked to choose now say the same line twice,
          on their faces.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Kings 18:44</h3>
        <VerseQuote
          text="And it came to pass at the seventh time, that he said, Behold, there ariseth a little cloud out of the sea, like a man's hand."
          reference="1 Kings 18:44"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Three years of drought end with something small enough to miss if you were not already
          watching for it.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Kings 18
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 1 Kings 18?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          After three years of drought, Elijah meets Ahab&apos;s official Obadiah, confronts Ahab
          directly, and calls all Israel to Mount Carmel. There he challenges the prophets of Baal
          to a contest: whichever god sends fire to a sacrifice is the real God. Baal&apos;s
          prophets get no answer all day. Elijah&apos;s sacrifice, soaked in water, is consumed by
          fire from the LORD, and rain finally returns.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Obadiah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Obadiah was the governor of Ahab&apos;s household, a man the text says feared the LORD
          greatly. Verse 4 says he secretly hid a hundred of the LORD&apos;s prophets in groups of
          fifty to keep them alive during Jezebel&apos;s campaign against them, all while working
          inside the very palace that campaign came from.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Elijah mock the prophets of Baal?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 27 has Elijah tell them to cry louder, suggesting Baal might be busy, traveling, or
          asleep. He was exposing, in front of a watching crowd, that hours of shouting and
          self-cutting had produced no voice and no answer at all.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;how long halt ye between two opinions&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          &quot;Halt&quot; means to limp or hobble, not simply to pause. Elijah was describing a
          crippled way of living, trying to serve both the LORD and Baal at once, rather than
          giving Israel a moment to think it over calmly.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Elijah use twelve stones to rebuild the altar?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 31 ties the twelve stones directly to the twelve tribes descended from Jacob, whom
          God renamed Israel. Even though the kingdom had split into two nations, Elijah rebuilt the
          altar for the whole, undivided people God had named.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Elijah pour water on the sacrifice before asking for fire?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Twelve barrels of water, poured over the wood and into a trench around the altar, made
          any natural explanation for fire impossible, especially in the middle of a drought when
          water itself was scarce. It removed every excuse before the test even began.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was it right for Elijah to have the prophets of Baal killed?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text presents it as judgment carried out under Israel&apos;s covenant law against
          those who led the nation into worshiping other gods, not personal revenge. It happens
          immediately after the prophets lost a public test naming the true God in front of the
          whole nation they had been misleading.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Elijah send his servant to look for rain seven times?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 43 and 44 show the servant finding nothing on six separate trips before a small
          cloud finally appears on the seventh. The repetition shows Elijah acting on God&apos;s
          promise well before there was any visible sign it was coming true.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does 1 Kings 18 connect to the rest of the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          James 5:17 and 18 look back on this exact drought and its ending, naming Elijah&apos;s
          part in both as prayer rather than only prophecy, and using him as proof that an ordinary
          person&apos;s prayer carries real weight. The conflict with Jezebel that boils over here
          also sets up the next chapter, where Elijah flees for his life.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Kings 18 is loud, public, and impossible to walk away from without picking a side.</p>
          <p>
            📌 <strong>Trying to keep two gods eventually gets exposed for what it is.</strong>{" "}
            Israel&apos;s silence when first asked to choose was not neutrality. It was a crippled
            way of living that Elijah forced into the open.
          </p>
          <p>
            📌 <strong>God&apos;s answer here leaves nothing to argue with.</strong> Fire that
            consumes stone, dust, and water besides the sacrifice does not need a second opinion.
          </p>
          <p>
            📌 <strong>The promise came first. The confrontation still had to happen before it
            arrived.</strong> Rain was spoken in verse 1, but it took a whole day on Carmel before a
            single cloud showed up.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Name the one place you have been trying to serve two things at once, and let today be
            the day you stop limping between them.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
