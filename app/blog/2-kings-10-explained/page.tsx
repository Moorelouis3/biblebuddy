import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-kings-10-explained", {
  title: "2 Kings 10 Explained: Jehu's Purge of Ahab's House and the Fall of Baal",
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

export default function TwoKingsTenExplainedPage() {
  return (
    <BlogPostShell
      slug="2-kings-10-explained"
      title={<>📖 2 Kings 10 Explained: Jehu&apos;s Purge of Ahab&apos;s House and the Fall of Baal</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Two baskets sit at a city gate by morning light, holding exactly what one letter demanded.</p>
            <p>
              <strong>2 Kings 10 explained</strong> is the chapter where the judgment that fell on Jezebel in the
              previous chapter widens out to touch an entire royal family, an entire religion, and finally
              Jehu himself. Seventy sons of Ahab die without ever picking up a weapon against him. A whole
              nation of Baal worshippers walks into a trap built out of a fake religious festival. And by the
              end, the same man God used to carry out a decades old sentence gets told, in the same breath as
              his reward, that his own obedience fell short.
            </p>
            <p>Maybe you have carried out something right and still walked away unsure how to feel about how you did it.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Jehu demand the heads of seventy sons who never lifted a hand against him?</li>
            <li>❓ Is Jehu lying when he tells the crowd he only conspired against his own master?</li>
            <li>❓ Was it right to trick Baal&apos;s worshippers into a building and lock the doors?</li>
            <li>❓ Why does God reward Jehu with a dynasty and rebuke him in the very next verse?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Nothing in this chapter happens by accident. Jehu tests loyalty with a letter before
              he ever asks for a death, and the text keeps score of exactly how far he goes and exactly where
              he stops short.</strong>
            </p>
            <p>
              This chapter will not let you read it as a simple victory lap. It keeps interrupting Jehu&apos;s
              zeal with the same question you probably have about him: how much of this was obedience, and how
              much was something else wearing obedience&apos;s clothes.
            </p>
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
            <ArticleLink href="/blog/2-kings-9-explained">2 Kings 9</ArticleLink> ended with Jehu newly crowned,
            two kings already dead by his own hand, and Jezebel thrown from a window on his order, her body left
            to the dogs exactly as{" "}
            <ArticleLink href="/blog/1-kings-21-explained">Elijah had told Ahab it would be</ArticleLink> years
            earlier, after Ahab had Naboth killed for his vineyard. The command behind all of it traces back to{" "}
            <ArticleLink href="/blog/1-kings-19-explained">Horeb</ArticleLink>, where God first told Elijah to
            anoint Jehu as the man who would end Ahab&apos;s dynasty.
          </p>
          <p>
            Jezebel is gone, but Ahab left seventy sons behind him, scattered across two cities, and a
            kingdom still full of the Baal worship Jezebel had spent her life building up. 2 Kings 10 is Jehu
            finishing the assignment he started the day before: not one more death, but the end of an entire
            royal house and the religion that family had planted across Israel.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Kings 10 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Letter That Tests Loyalty Before It Demands Anything (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Jehu does not march on Samaria. He writes a letter, and the letter is not what you might expect
            from a man who just killed two kings in one afternoon.
          </p>
        </div>
        <VerseQuote
          text="And Ahab had seventy sons in Samaria. And Jehu wrote letters, and sent to Samaria, unto the rulers of Jezreel, to the elders, and to them that brought up Ahab's children, saying,"
          reference="2 Kings 10:1"
        />
        <VerseQuote
          text="Look even out the best and meetest of your master's sons, and set him on his father's throne, and fight for your master's house."
          reference="2 Kings 10:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 On the surface this letter dares Samaria&apos;s leaders to crown one of Ahab&apos;s seventy sons
            and go to war against Jehu. Nothing in the wording forces their hand either way. The men raising
            Ahab&apos;s children, the rulers of the city, and the elders are simply handed a real choice:
            fight, or do not.
          </p>
          <p>
            📌 <strong>Jehu never names the outcome he wants. He only names the option, and lets the men
            holding real power decide what they are actually willing to risk for a dead king&apos;s family.</strong>
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. &quot;How Then Shall We Stand?&quot; (verses 4 to 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The answer to that letter arrives fast, and it is not defiance.</p>
        </div>
        <VerseQuote
          text="But they were exceedingly afraid, and said, Behold, two kings stood not before him: how then shall we stand?"
          reference="2 Kings 10:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Joram and Ahaziah were sitting kings with armies behind them, and neither one survived meeting
            Jehu on the road. Samaria&apos;s leaders do the math out loud and conclude, correctly, that raising
            an untested son of Ahab against a man who has already killed two reigning monarchs is not a fight,
            it is a funeral. Their surrender is total.
          </p>
        </div>
        <VerseQuote
          text="And he that was over the house, and he that was over the city, the elders also, and the bringers up of the children, sent to Jehu, saying, We are thy servants, and will do all that thou shalt bid us; we will not make any king: do thou that which is good in thine eyes."
          reference="2 Kings 10:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Jehu&apos;s second letter raises the stakes from a test of loyalty to a direct order, and it names a
            deadline.
          </p>
        </div>
        <VerseQuote
          text="Then he wrote a letter the second time to them, saying, If ye be mine, and if ye will hearken unto my voice, take ye the heads of the men your master's sons, and come to me to Jezreel by to morrow this time."
          reference="2 Kings 10:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ There is no ambiguity left in this letter. Jehu is not asking Samaria to abandon a cause. He is
            asking them to kill seventy young men, some of them likely still children, as proof that the
            city belongs to him now rather than to the family that raised them.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Two Baskets at the Gate (verses 7 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Samaria&apos;s leaders do exactly what the letter asked, without a recorded word of protest.</p>
        </div>
        <VerseQuote
          text="And it came to pass, when the letter came to them, that they took the king's sons, and slew seventy persons, and put their heads in baskets, and sent him them to Jezreel."
          reference="2 Kings 10:7"
        />
        <VerseQuote
          text="And there came a messenger, and told him, saying, They have brought the heads of the king's sons. And he said, Lay ye them in two heaps at the entering in of the gate until the morning."
          reference="2 Kings 10:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Jehu could have had the baskets taken away quietly. He orders them displayed instead, stacked at
            the gate where every person entering the city has to see them before the next morning. This is not
            a private execution. It is a public announcement of exactly how complete Ahab&apos;s fall is going
            to be.
          </p>
          <p>At dawn, Jehu walks out to the crowd gathered at that gate and gives a speech that is careful about what it admits.</p>
        </div>
        <VerseQuote
          text="And it came to pass in the morning, that he went out, and stood, and said to all the people, Ye be righteous: behold, I conspired against my master, and slew him: but who slew all these?"
          reference="2 Kings 10:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Notice exactly what Jehu confesses and what he does not. He admits, in front of everyone, that
            he personally conspired against Joram and killed him. The seventy heads in front of the crowd, he
            points at, then asks who is responsible for those. He never answers his own question. The people
            of Samaria did the actual killing, acting on his written order, and Jehu lets the crowd sit with
            that fact rather than claiming it outright for himself.
          </p>
        </div>
        <VerseQuote
          text="Know now that there shall fall unto the earth nothing of the word of the LORD, which the LORD spake concerning the house of Ahab: for the LORD hath done that which he spake by his servant Elijah."
          reference="2 Kings 10:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Jehu frames seventy deaths as proof of God&apos;s faithfulness to His own word, spoken
            through Elijah long before any of these men were born into a family marked for judgment.</strong>{" "}
            Whether every detail of how it happened was commanded is a separate question from whether the
            judgment itself was real. The text lets both sit side by side without resolving the tension for you.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Wiping Out Every Trace of Ahab&apos;s House (verses 11 to 14)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The seventy sons were only the start. Verse 11 widens the circle of who dies next.</p>
        </div>
        <VerseQuote
          text="So Jehu slew all that remained of the house of Ahab in Jezreel, and all his great men, and his kinsfolks, and his priests, until he left him none remaining."
          reference="2 Kings 10:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;Great men,&quot; &quot;kinsfolks,&quot; and &quot;priests&quot; describe a whole governing
            and religious structure built around Ahab&apos;s family, not just the family itself. Jehu does not
            stop at the royal line. He removes everyone whose position depended on that line staying in power.
          </p>
          <p>
            Then, on the road between Jezreel and Samaria, Jehu runs into a group nobody told him to expect.
          </p>
        </div>
        <VerseQuote
          text="Jehu met with the brethren of Ahaziah king of Judah, and said, Who are ye? And they answered, We are the brethren of Ahaziah; and we go down to salute the children of the king and the children of the queen."
          reference="2 Kings 10:13"
        />
        <VerseQuote
          text="And he said, Take them alive. And they took them alive, and slew them at the pit of the shearing house, even two and forty men; neither left he any of them."
          reference="2 Kings 10:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ These forty two men are relatives of Ahaziah, the king of Judah Jehu already killed while he
            fled in{" "}
            <ArticleLink href="/blog/2-kings-9-explained">the previous chapter</ArticleLink>. They were simply
            traveling to pay a social visit, with no part in the fighting or in Ahab&apos;s idolatry at all.
            The original charge God gave Jehu named the house of Ahab in Israel specifically. These men belong
            to Judah&apos;s royal family by marriage, not to Ahab&apos;s household by blood, and the text
            records their deaths without quoting a divine command naming them.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. A Handshake That Means Something (verses 15 to 17)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Right after that killing, Jehu meets a very different kind of man on the same road.</p>
        </div>
        <VerseQuote
          text="And when he was departed thence, he lighted on Jehonadab the son of Rechab coming to meet him: and he saluted him, and said to him, Is thine heart right, as my heart is with thy heart? And Jehonadab answered, It is. If it be, give me thine hand. And he gave him his hand; and he took him up to him into the chariot."
          reference="2 Kings 10:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Jehonadab and his family, the Rechabites, were known for a strict, deliberate devotion to the
            LORD, refusing wine and settled city life to keep their own household set apart. Jehu does not
            test him with a letter the way he tested Samaria. He asks a direct question about the man&apos;s
            heart and, satisfied with the answer, pulls him up into his own chariot.
          </p>
        </div>
        <VerseQuote
          text="And he said, Come with me, and see my zeal for the LORD. So they made him ride in his chariot."
          reference="2 Kings 10:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Jehu wants a witness for what comes next, and he specifically wants a witness known for
            genuine devotion, not political convenience.</strong> Whatever mixture of real zeal and personal
            ambition is driving Jehu, he clearly wants it to look, and perhaps even wants it to be, something
            Jehonadab would recognize as faithfulness.
          </p>
          <p>Samaria receives the same treatment Jezreel already did.</p>
        </div>
        <VerseQuote
          text="And when he came to Samaria, he slew all that remained unto Ahab in Samaria, till he had destroyed him, according to the saying of the LORD, which he spake to Elijah."
          reference="2 Kings 10:17"
        />

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The Trap Built Out of a Festival (verses 18 to 28)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            With Ahab&apos;s family gone, Jehu turns to the religion that family had spent a generation building
            across Israel, and he does it through deception from the very first sentence.
          </p>
        </div>
        <VerseQuote
          text="And Jehu gathered all the people together, and said unto them, Ahab served Baal a little; but Jehu shall serve him much."
          reference="2 Kings 10:18"
        />
        <VerseQuote
          text="Now therefore call unto me all the prophets of Baal, all his servants, and all his priests; let none be wanting: for I have a great sacrifice to do to Baal; whosoever shall be wanting, he shall not live. But Jehu did it in subtilty, to the intent that he might destroy the worshippers of Baal."
          reference="2 Kings 10:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ The text does not leave you to guess at Jehu&apos;s motive here. It states outright, in the same
            verse, that his announcement was a lie told on purpose. He claims a devotion to Baal he does not
            have, threatens death to anyone who skips the gathering, and the narrator calls it &quot;subtilty&quot;
            before the trap even closes.
          </p>
        </div>
        <VerseQuote
          text="And Jehu sent through all Israel: and all the worshippers of Baal came, so that there was not a man left that came not. And they came into the house of Baal; and the house of Baal was full from one end to another."
          reference="2 Kings 10:21"
        />
        <VerseQuote
          text="And Jehu went, and Jehonadab the son of Rechab, into the house of Baal, and said unto the worshippers of Baal, Search, and look that there be here with you none of the servants of the LORD, but the worshippers of Baal only."
          reference="2 Kings 10:23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Jehu even checks the room himself before the killing starts, making sure no bystander who
            actually serves the LORD gets caught in what is about to happen. The trap is aimed with precision
            at one specific group, not thrown blindly at a crowd.
          </p>
        </div>
        <VerseQuote
          text="And it came to pass, as soon as he had made an end of offering the burnt offering, that Jehu said to the guard and to the captains, Go in, and slay them; let none come forth. And they smote them with the edge of the sword."
          reference="2 Kings 10:25"
        />
        <VerseQuote
          text="And they brake down the image of Baal, and brake down the house of Baal, and made it a draught house unto this day."
          reference="2 Kings 10:27"
        />
        <VerseQuote
          text="Thus Jehu destroyed Baal out of Israel."
          reference="2 Kings 10:28"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Turning Baal&apos;s own temple into a latrine is not an accident of war. It is a
            deliberate insult, stripping the building of every ounce of the honor it once held.</strong> After
            generations of Baal worship planted by Ahab and defended by Jezebel, one chapter ends it across the
            whole northern kingdom.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. Zeal That Still Fell Short, and a Reign That Ends (verses 29 to 36)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Right after recording Baal&apos;s destruction, the chapter immediately names what Jehu did not
            destroy.
          </p>
        </div>
        <VerseQuote
          text="Howbeit from the sins of Jeroboam the son of Nebat, who made Israel to sin, Jehu departed not from after them, to wit, the golden calves that were in Bethel, and that were in Dan."
          reference="2 Kings 10:29"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The golden calves were a different, older sin than Baal worship, set up generations earlier when
            Israel first split from Judah, and Jehu leaves them standing even while he levels Baal&apos;s
            temple to the ground. Clearing out one false religion did not mean clearing out every false
            religion.
          </p>
          <p>God&apos;s own verdict on Jehu arrives in the very next verse, and it holds two things together at once.</p>
        </div>
        <VerseQuote
          text="And the LORD said unto Jehu, Because thou hast done well in executing that which is right in mine eyes, and hast done unto the house of Ahab according to all that was in mine heart, thy children of the fourth generation shall sit on the throne of Israel."
          reference="2 Kings 10:30"
        />
        <VerseQuote
          text="But Jehu took no heed to walk in the law of the LORD God of Israel with all his heart: for he departed not from the sins of Jeroboam, which made Israel to sin."
          reference="2 Kings 10:31"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>A real reward and a real rebuke sit back to back, about the same man, concerning the
            same stretch of his life.</strong> God does not cancel the promise because Jehu&apos;s obedience was
            incomplete, and He does not pretend the obedience was complete just because the reward is real.
          </p>
          <p>
            The consequence of that incomplete obedience begins before Jehu&apos;s own reign is even finished.
          </p>
        </div>
        <VerseQuote
          text="In those days the LORD began to cut Israel short: and Hazael smote them in all the coasts of Israel; From Jordan eastward, all the land of Gilead, the Gadites, and the Reubenites, and the Manassites, from Aroer, which is by the river Arnon, even Gilead and Bashan."
          reference="2 Kings 10:32 and 33"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ This is the same{" "}
            <ArticleLink href="/blog/2-kings-8-explained">Hazael Elisha wept over before he ever held the throne</ArticleLink>,
            now using that throne exactly the way Elisha foresaw, stripping away large stretches of Israel&apos;s
            own territory east of the Jordan while Jehu is still alive to watch it happen.
          </p>
        </div>
        <VerseQuote
          text="And Jehu slept with his fathers: and they buried him in Samaria. And Jehoahaz his son reigned in his stead. And the time that Jehu reigned over Israel in Samaria was twenty and eight years."
          reference="2 Kings 10:35 and 36"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Twenty eight years on the throne, a dynasty promised to four generations of his own children, and
            a kingdom already smaller by the time he dies than it was the day he took it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Kings 10 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Did God actually command the killing of Ahab&apos;s seventy sons, or did Jehu go beyond his
            orders?</strong> What the text says: verse 10 has Jehu himself connect the seventy deaths to
            &quot;the word of the LORD... which he spake by his servant Elijah,&quot; and that word, recorded
            back in{" "}
            <ArticleLink href="/blog/1-kings-21-explained">1 Kings 21</ArticleLink>, specifically named the
            total destruction of Ahab&apos;s male line. How this is read: the broad judgment on the house of
            Ahab was genuinely spoken by God in advance. Whether the particular method, a letter demanding
            heads delivered to a gate, was itself commanded or was Jehu&apos;s own choice of how to carry out a
            real judgment is a distinction the text lets stand without settling for you.
          </p>
          <p>
            <strong>Was it right for Jehu to lie about serving Baal in order to trap his worshippers?</strong>{" "}
            What the text says: verse 19 states plainly that Jehu&apos;s announcement was deception, done
            &quot;in subtilty,&quot; aimed specifically at destroying Baal&apos;s worshippers. How this is read:
            Scripture never condemns the deception itself here, and treats the result, Baal&apos;s worship
            ended across Israel, as a genuinely good outcome. That is different from the text handing out a
            general rule that lying is acceptable whenever the cause is good. It records what Jehu did and
            calls the destruction of Baal worship righteous, without turning this one act into a universal
            principle about honesty.
          </p>
          <p>
            <strong>Why does God reward Jehu with a four generation dynasty and rebuke him for incomplete
            obedience in the very next verse?</strong> What the text says: verse 30 promises Jehu&apos;s
            descendants the throne because he did right concerning Ahab&apos;s house, and verse 31 immediately
            adds that he did not walk in the LORD&apos;s law with all his heart, because he kept Jeroboam&apos;s
            golden calves standing. How this is read: God&apos;s reward answers what Jehu actually did right,
            not an inflated picture of his whole character. A real reward for real obedience in one area does
            not require, or receive, a pass on failure in another.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Kings 10
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Kings 10:10</h3>
        <VerseQuote
          text="Know now that there shall fall unto the earth nothing of the word of the LORD, which the LORD spake concerning the house of Ahab: for the LORD hath done that which he spake by his servant Elijah."
          reference="2 Kings 10:10"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A sentence spoken years earlier through one prophet lands, exactly, through the hand of a different
          man entirely. Distance in time never emptied the word of its power.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Kings 10:16</h3>
        <VerseQuote text="And he said, Come with me, and see my zeal for the LORD. So they made him ride in his chariot." reference="2 Kings 10:16" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A man wants a genuinely devoted witness riding beside him for what comes next. What Jehu calls zeal,
          the rest of the chapter asks you to weigh for yourself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Kings 10:19</h3>
        <VerseQuote
          text="Whosoever shall be wanting, he shall not live. But Jehu did it in subtilty, to the intent that he might destroy the worshippers of Baal."
          reference="2 Kings 10:19"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The narrator names the deception outright, before the trap even closes. Scripture does not need to
          hide what it is showing you.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Kings 10:28</h3>
        <VerseQuote text="Thus Jehu destroyed Baal out of Israel." reference="2 Kings 10:28" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          One sentence closes out a religion that took a royal family a generation to build. The temple built
          for a false god becomes a latrine in the next verse.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Kings 10:31</h3>
        <VerseQuote
          text="But Jehu took no heed to walk in the law of the LORD God of Israel with all his heart: for he departed not from the sins of Jeroboam, which made Israel to sin."
          reference="2 Kings 10:31"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Real obedience in one fight does not automatically mean a whole heart in every fight. Scripture keeps
          those two measures separate on purpose.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Kings 10
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 2 Kings 10?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jehu writes letters daring Samaria&apos;s leaders to defend one of Ahab&apos;s seventy sons, and they
          respond by killing all seventy and sending their heads to him. Jehu then kills everyone connected to
          Ahab&apos;s household in Jezreel and Samaria, along with forty two unrelated relatives of King
          Ahaziah of Judah, before tricking all of Baal&apos;s prophets, priests, and worshippers into one
          building under the pretense of a sacrifice and killing them there. The chapter ends with God
          rewarding Jehu with a four generation dynasty while also noting that he never fully abandoned
          Jeroboam&apos;s golden calf worship, and Israel&apos;s territory begins shrinking under Hazael&apos;s
          attacks before Jehu&apos;s own twenty eight year reign ends.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Jehu want Ahab&apos;s seventy sons killed?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 10 connects their deaths to the LORD&apos;s own word against the house of Ahab, spoken earlier
          through Elijah, which named the total end of Ahab&apos;s male line. Jehu also removes any possible
          rival claimant to the throne he had just taken, so the judgment and his own political security point
          in the same direction.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Jehonadab the son of Rechab?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He led the Rechabites, a family known for a strict, deliberate devotion to the LORD that rejected
          wine and settled city life to keep themselves set apart. Jehu asks him directly whether his heart is
          right before inviting him into his own chariot, wanting a witness known for real faithfulness rather
          than political convenience.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Jehu kill Ahaziah&apos;s forty two relatives?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 13 and 14 say Jehu met them traveling to visit the royal family in Jezreel and had them taken
          alive and killed at a pit near a shearing house. They belonged to Judah&apos;s royal line through
          marriage into Ahab&apos;s family, not to Ahab&apos;s own household by blood, and the text records
          their deaths without quoting a specific command naming them.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Jehu lying when he gathered Baal&apos;s worshippers?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. Verse 19 states plainly that Jehu&apos;s claim to serve Baal was deception, done &quot;in
          subtilty,&quot; specifically to gather and destroy Baal&apos;s prophets, priests, and worshippers in
          one place. The narrator does not leave this ambiguous.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happened to the temple of Baal?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          After the worshippers inside were killed, verse 27 says the people broke down Baal&apos;s image and
          his temple and turned the site into a draught house, meaning a latrine. Verse 28 summarizes the
          whole event in one sentence: Jehu destroyed Baal out of Israel.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What were the golden calves Jehu did not destroy?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          They were idols set up at Bethel and Dan generations earlier by Jeroboam, Israel&apos;s first king
          after the kingdom split from Judah, meant to give the northern tribes a place to worship without
          traveling to Jerusalem. Verse 29 says Jehu left them standing even after wiping out Baal worship
          entirely, which is why God&apos;s approval of him in the next verse comes with a limit attached.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did God still reward Jehu with a dynasty?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 30 says the reward, four generations of Jehu&apos;s own descendants on Israel&apos;s throne,
          answers specifically what Jehu did right concerning the house of Ahab. The very next verse adds that
          he did not walk in the LORD&apos;s law with all his heart, showing the reward was tied to one real,
          specific obedience rather than to an overall verdict on his whole character.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Israel start losing territory in this chapter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 32 and 33 say the LORD began to cut Israel short in Jehu&apos;s own days, and Hazael, the king
          of Syria who had already been foretold to bring violence against Israel, took large stretches of
          land east of the Jordan. The timing places this loss directly after the account of Jehu&apos;s
          incomplete obedience in the verse before it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How long did Jehu reign, and who followed him?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 35 and 36 say Jehu reigned twenty eight years in Samaria before he died and was buried there,
          and his son Jehoahaz took the throne after him, the first of the four generations promised back in
          verse 30.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Kings 10 will not let you file Jehu neatly into either a hero or a villain.</p>
          <p>
            📌 <strong>God&apos;s word against Ahab&apos;s house landed exactly as spoken, even through the
            hands of a man carrying out more than that word strictly required.</strong> A true judgment and a
            man&apos;s own choices about how to execute it are not automatically the same thing.
          </p>
          <p>
            📌 <strong>Zeal against one sin is not the same as a whole heart toward God.</strong> Jehu leveled
            Baal&apos;s temple and left Jeroboam&apos;s golden calves standing in the same stretch of his life.
          </p>
          <p>
            📌 <strong>A real reward and a real rebuke can sit back to back in the same verdict.</strong> God
            named exactly what Jehu did right and exactly where he stopped short, without blending the two into
            one vague grade.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Ask where your own obedience looks like Jehu&apos;s: loud and decisive in the fight you chose, and
            quietly unfinished in the one you did not.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
