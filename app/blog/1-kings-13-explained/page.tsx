import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-kings-13-explained", {
  title: "1 Kings 13 Explained: The Man of God and the Lying Prophet",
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

export default function OneKingsThirteenExplainedPage() {
  return (
    <BlogPostShell
      slug="1-kings-13-explained"
      title={<>📖 1 Kings 13 Explained: The Man of God and the Lying Prophet</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>An unnamed man walks into a hostile court, says exactly what God told him to say, and backs it with a miracle on the spot.</p>
            <p>
              Then, a few hours later, the very same man is dead on the road, killed by a lion for
              doing the one thing he was told never to do. <strong>1 Kings 13 explained</strong> is
              a strange, uncomfortable chapter. It opens with a prophecy so specific it names a
              king who will not be born for three hundred years, and it closes with the prophet
              who delivered that word lying in a grave he never expected to need so soon.
            </p>
            <p>Maybe you have done almost everything right, except for the one part that mattered most.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Who was Josiah, and why is he named here so far ahead of time?</li>
            <li>❓ Why did an old prophet lie to a man he had never met?</li>
            <li>❓ Why did a lion kill the man of God, then refuse to eat him?</li>
            <li>❓ And why does Jeroboam watch all of this and change nothing?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter is not about whether God&apos;s word comes true. It always
              does. It is about what it costs to carry that word and then stop obeying it.</strong>
            </p>
            <p>
              This walkthrough moves through the whole chapter in order: the confrontation at
              Bethel, the sign that proves it, the single command the man of God is given, the lie
              that undoes him, the judgment pronounced over a shared meal, and the lion that acts
              less like a predator and more like an executioner carrying out a sentence.
            </p>
            <p>Read it slowly. Obedience in this chapter is not measured by how much you got right.</p>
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
            <ArticleLink href="/blog/1-kings-12-explained">1 Kings 12</ArticleLink> ended with
            Jeroboam, newly made king over ten tribes, building two golden calves out of fear
            rather than conviction, setting one at Bethel and one at Dan, and installing priests
            who were never Levites to run a worship system he had invented for himself. The last
            line of that chapter called it what it was in plain words: a feast devised of his own
            heart.
          </p>
          <p>
            1 Kings 13 opens on the very altar that chapter just finished describing, with
            Jeroboam himself standing beside it, about to burn incense. God does not wait long to
            answer what Jeroboam built.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Kings 13 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Prophecy Against the Altar at Bethel (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens mid ceremony, with the king himself at the altar.</p>
        </div>
        <VerseQuote
          text="And, behold, there came a man of God out of Judah by the word of the LORD unto Bethel: and Jeroboam stood by the altar to burn incense."
          reference="1 Kings 13:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Scripture never gives this man a name. He is simply &quot;a man of God,&quot; sent from
            Judah into enemy territory to confront the king in the middle of a public act of
            worship, with no bodyguard and no backup plan.
          </p>
        </div>
        <VerseQuote
          text="And he cried against the altar in the word of the LORD, and said, O altar, altar, thus saith the LORD; Behold, a child shall be born unto the house of David, Josiah by name; and upon thee shall he offer the priests of the high places that burn incense upon thee, and men's bones shall be burnt upon thee."
          reference="1 Kings 13:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Josiah would not be born for roughly three hundred years.</strong> This is
            one of the most specific long range prophecies in the entire Old Testament, naming a
            future king by name, naming his father&apos;s house, and describing exactly what he
            would do to this exact altar. Long after this chapter closes, 2 Kings 23 records
            Josiah doing precisely that: tearing down the high places and burning the bones of
            dead priests on the altars that housed them.
          </p>
          <p>Because a claim that large needs proof the hearer can check immediately, a second sign is given for the present moment.</p>
        </div>
        <VerseQuote
          text="And he gave a sign the same day, saying, This is the sign which the LORD hath spoken; Behold, the altar shall be rent, and the ashes that are upon it shall be poured out."
          reference="1 Kings 13:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The far off sign about Josiah could not be checked that day. The near sign about the
            altar could be checked within seconds. God backs a three hundred year promise with
            something that happens before anyone in the crowd can walk away.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Jeroboam&apos;s Hand Withers and Is Restored (verses 4 to 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jeroboam does not argue with the man of God. He orders his arrest.</p>
        </div>
        <VerseQuote
          text="And it came to pass, when king Jeroboam heard the saying of the man of God, which had cried against the altar in Bethel, that he put forth his hand from the altar, saying, Lay hold on him. And his hand, which he put forth against him, dried up, so that he could not pull it in again to him."
          reference="1 Kings 13:4"
        />
        <VerseQuote
          text="The altar also was rent, and the ashes poured out from the altar, according to the sign which the man of God had given by the word of the LORD."
          reference="1 Kings 13:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Both signs land in the same breath. The hand that reaches out to silence God&apos;s
            messenger freezes in place, and the altar itself splits apart exactly as promised.
            Jeroboam built this altar to secure his throne. God answers by making the king
            physically unable to defend it.
          </p>
          <p>For the first time in two chapters, Jeroboam asks for help instead of giving an order.</p>
        </div>
        <VerseQuote
          text="And the king answered and said unto the man of God, Intreat now the face of the LORD thy God, and pray for me, that my hand may be restored me again. And the man of God besought the LORD, and the king's hand was restored him again, and became as it was before."
          reference="1 Kings 13:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;Intreat&quot; means to beg or plead. Jeroboam calls the LORD &quot;thy
            God,&quot; not his own, even while asking for mercy from Him. The healing comes, but
            nothing in the text suggests Jeroboam&apos;s heart changes along with his hand. A
            withered hand restored is not the same thing as repentance.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. One Command With No Exceptions (verses 7 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Grateful, or at least wanting to look grateful, Jeroboam makes an offer.</p>
        </div>
        <VerseQuote
          text="And the king said unto the man of God, Come home with me, and refresh thyself, and I will give thee a reward."
          reference="1 Kings 13:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The man of God turns down both the meal and the payment, and tells Jeroboam exactly why.</p>
        </div>
        <VerseQuote
          text="And the man of God said unto the king, If thou wilt give me half thine house, I will not go in with thee, neither will I eat bread nor drink water in this place: For so was it charged me by the word of the LORD, saying, Eat no bread, nor drink water, nor turn again by the same way that thou camest."
          reference="1 Kings 13:8 and 9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Three specific instructions, and every one of them matters later: no
            bread, no water, and no returning by the road he came on.</strong> This was not a
            general rule about godly living. It was one command, given for this one trip, with no
            room written into it for a good reason to make an exception.
          </p>
        </div>
        <VerseQuote text="So he went another way, and returned not by the way that he came to Bethel." reference="1 Kings 13:10" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            He gets it right. He refuses the king&apos;s table, refuses the reward, and leaves by a
            different road. If the chapter ended here, it would be a short, tidy story about a
            prophet who obeyed completely.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Old Prophet&apos;s Lie (verses 11 to 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>A second prophet enters the story, and the text is careful about how he learns anything at all.</p>
        </div>
        <VerseQuote
          text="Now there dwelt an old prophet in Bethel; and his sons came and told him all the works that the man of God had done that day in Bethel: the words which he had spoken unto the king, them they told also to their father."
          reference="1 Kings 13:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Everything the old prophet knows, he knows secondhand, from his own sons. He was not
            at the altar. He did not see the hand wither or hear the command for himself. He
            saddles a donkey, follows, and finds the man of God resting under a tree.
          </p>
        </div>
        <VerseQuote
          text="And went after the man of God, and found him sitting under an oak: and he said unto him, Art thou the man of God that camest from Judah? And he said, I am."
          reference="1 Kings 13:14"
        />
        <VerseQuote text="Then he said unto him, Come home with me, and eat bread." reference="1 Kings 13:15" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The man of God gives the same answer he gave the king, word for word in substance.</p>
        </div>
        <VerseQuote
          text="And he said, I may not return with thee, nor go in with thee: neither will I eat bread nor drink water with thee in this place: For it was said to me by the word of the LORD, Thou shalt eat no bread nor drink water there, nor turn again to go by the way that thou camest."
          reference="1 Kings 13:16 and 17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Then the old prophet says the one sentence that changes everything that follows.
          </p>
        </div>
        <VerseQuote
          text="He said unto him, I am a prophet also as thou art; and an angel spake unto me by the word of the LORD, saying, Bring him back with thee into thine house, that he may eat bread and drink water. But he lied unto him."
          reference="1 Kings 13:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>The text does not leave this ambiguous.</strong> It states directly, in its
            own voice, that the old prophet lied. He claims the same credential the man of God
            has, &quot;a prophet also as thou art,&quot; and then stacks an angel on top of his own
            word to make the claim harder to refuse. There is no vision in the text, no angel
            anywhere else in the chapter. Just an old man&apos;s claim, made up on the spot.
          </p>
          <p>
            It works. Like <ArticleLink href="/blog/who-was-elijah">the prophet Elijah</ArticleLink>{" "}
            who would later stand against this same northern kingdom&apos;s idolatry, this man of
            God had already faced down a king without flinching. A quiet lie from a fellow
            believer gets further than Jeroboam&apos;s whole court ever did.
          </p>
        </div>
        <VerseQuote text="So he went back with him, and did eat bread in his house, and drank water." reference="1 Kings 13:19" />

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Judgment Pronounced at the Table (verses 20 to 22)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The most unsettling detail in the chapter arrives while the meal is still happening.</p>
        </div>
        <VerseQuote
          text="And it came to pass, as they sat at the table, that the word of the LORD came unto the prophet that brought him back: And he cried unto the man of God that came from Judah, saying, Thus saith the LORD, Forasmuch as thou hast disobeyed the mouth of the LORD, and hast not kept the commandment which the LORD thy God commanded thee,"
          reference="1 Kings 13:20 and 21"
        />
        <VerseQuote
          text="But camest back, and hast eaten bread and drunk water in the place, of the which the Lord did say to thee, Eat no bread, and drink no water; thy carcase shall not come unto the sepulchre of thy fathers."
          reference="1 Kings 13:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The true word of judgment comes through the same mouth that just told the
            lie.</strong> God does not send a third messenger to correct the record. He speaks
            through the old prophet himself, at his own table, in front of the man he has just
            deceived. Being deceived by someone claiming to carry God&apos;s word did not cancel
            the command the man of God had already heard directly. He is held to what he was told,
            not to what he was later persuaded to believe.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The Lion on the Road (verses 23 to 32)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The man of God leaves, and the sentence falls almost immediately.</p>
        </div>
        <VerseQuote
          text="And it came to pass, after he had eaten bread, and after he had drunk, that he saddled for him the ass, to wit, for the prophet whom he had brought back. And when he was gone, a lion met him by the way, and slew him: and his carcase was cast in the way, and the ass stood by it, the lion also stood by the carcase."
          reference="1 Kings 13:23 and 24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 A lion that kills a man and then simply stands beside the body, next to a donkey it
            never touches, is not behaving like a hungry predator. Everything about the scene
            reads as a judgment carried out with precision rather than an animal attack gone
            wrong.
          </p>
          <p>Word reaches the old prophet, and his response is immediate recognition, not confusion.</p>
        </div>
        <VerseQuote
          text="And when the prophet that brought him back from the way heard thereof, he said, It is the man of God, who was disobedient unto the word of the LORD: therefore the LORD hath delivered him unto the lion, which hath torn him, and slain him, according to the word of the LORD, which he spake unto him."
          reference="1 Kings 13:26"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ He names exactly what he did, though not in those words. The man carrying the guilt
            of the lie is the first one to confirm the judgment was real and deserved.
          </p>
        </div>
        <VerseQuote
          text="And he went and found his carcase cast in the way, and the ass and the lion standing by the carcase: the lion had not eaten the carcase, nor torn the ass."
          reference="1 Kings 13:28"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Even in judgment, there is restraint.</strong> The lion kills exactly what it
            was sent to kill and leaves everything else untouched, including an animal standing
            right beside it. The old prophet takes up the body, brings it back to Bethel, and the
            chapter&apos;s coldest line turns suddenly personal.
          </p>
        </div>
        <VerseQuote text="And he laid his carcase in his own grave; and they mourned over him, saying, Alas, my brother!" reference="1 Kings 13:30" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            &quot;My brother&quot; is the first warm word in the whole account, spoken by the man
            whose lie led to the death he is now grieving. Then he gives his own sons an unusual
            instruction for his own future burial.
          </p>
        </div>
        <VerseQuote
          text="And it came to pass, after he had buried him, that he spake to his sons, saying, When I am dead, then bury me in the sepulchre wherein the man of God is buried; lay my bones beside his bones: For the saying which he cried by the word of the LORD against the altar in Bethel, and against all the houses of the high places which are in the cities of Samaria, shall surely come to pass."
          reference="1 Kings 13:31 and 32"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The old prophet wants his own bones resting next to a true prophet&apos;s bones,
            trusting that proximity to a genuine word of God offers some kind of safety. He also
            repeats the prophecy about Bethel&apos;s altar as settled fact, confirming he believes
            every bit of what the man he deceived had originally said.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. Jeroboam Watches, and Changes Nothing (verses 33 and 34)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            A withered hand, a rent altar, and a man dead at a lion&apos;s mouth all happen in
            front of the king, and the chapter&apos;s final verdict on him is brutal in its
            simplicity.
          </p>
        </div>
        <VerseQuote
          text="After this thing Jeroboam returned not from his evil way, but made again of the lowest of the people priests of the high places: whosoever would, he consecrated him, and he became one of the priests of the high places."
          reference="1 Kings 13:33"
        />
        <VerseQuote
          text="And this thing became sin unto the house of Jeroboam, even to cut it off, and to destroy it from off the face of the earth."
          reference="1 Kings 13:34"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Jeroboam sees every sign God sends in this chapter and keeps building the
            exact system that caused it.</strong> He even expands the unauthorized priesthood,
            opening it to whoever is willing rather than narrowing it after what he just
            witnessed. Verse 34 names the cost plainly: this would eventually cut off his entire
            house, a judgment{" "}
            <ArticleLink href="/blog/1-kings-11-explained">the prophet Ahijah first warned Jeroboam about</ArticleLink>{" "}
            back when the ten tribes were still only a promise.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Kings 13 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Was the punishment too severe for eating one meal?</strong> What the text
            says: the command in verses 9 and 17 was specific and absolute, with no condition
            attached for a good reason to break it. How this is read: most readers note that the
            man of God had just performed a public miracle confirming he spoke for God, which
            makes his willingness to abandon that same God&apos;s direct word for a claimed
            vision from a stranger a serious failure of trust, not a small slip. The severity is
            less about the bread itself and more about what trusting an unverified claim over a
            direct command reveals.
          </p>
          <p>
            <strong>Why didn&apos;t God warn the man of God that the old prophet was lying?</strong>{" "}
            What the text says: Scripture gives no indication the man of God received any further
            word after leaving Bethel. How this is read: the command he had already been given
            was complete and unambiguous. The chapter does not treat the absence of a second
            warning as unfair, since the first instruction never needed updating or
            reconfirming. The test was whether he would hold to what he already knew.
          </p>
          <p>
            <strong>Why does the text call the region &quot;the cities of Samaria&quot; when the
            city of Samaria was not built yet?</strong> What the text says: verse 32 uses that
            name while the events of this chapter happen generations before King Omri builds the
            city of Samaria itself, much further along in the book of 1 Kings.
            How this is read: most scholars read this as the author writing from his own later
            vantage point, using the name his readers would recognize for the region, the same
            way a modern writer might describe an ancient people as living in an area by its
            present day name.
          </p>
          <p>
            <strong>Was the old prophet a true prophet or a false one?</strong> What the text
            says: he lies outright in verse 18, yet the LORD genuinely speaks through him in verse
            20, and his final words about Bethel in verse 32 come true exactly as spoken. How this
            is read: the chapter does not resolve him into a simple label. A real prophet lied on
            his own initiative, and God still used his mouth to deliver a true and binding word
            immediately after.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Kings 13
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Kings 13:2</h3>
        <VerseQuote
          text="And he cried against the altar in the word of the LORD, and said, O altar, altar, thus saith the LORD; Behold, a child shall be born unto the house of David, Josiah by name; and upon thee shall he offer the priests of the high places that burn incense upon thee, and men's bones shall be burnt upon thee."
          reference="1 Kings 13:2"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king named three hundred years before his birth, and a prophecy 2 Kings 23 later
          records being fulfilled in exact detail.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Kings 13:9</h3>
        <VerseQuote
          text="For so was it charged me by the word of the LORD, saying, Eat no bread, nor drink water, nor turn again by the same way that thou camest."
          reference="1 Kings 13:9"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The one command that defines the rest of the chapter, simple enough to remember and
          specific enough to leave no excuse for breaking it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Kings 13:18</h3>
        <VerseQuote
          text="He said unto him, I am a prophet also as thou art; and an angel spake unto me by the word of the LORD, saying, Bring him back with thee into thine house, that he may eat bread and drink water. But he lied unto him."
          reference="1 Kings 13:18"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that names the lie directly, stripping away any chance of reading the old
          prophet&apos;s claim as an honest mistake.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Kings 13:22</h3>
        <VerseQuote
          text="But camest back, and hast eaten bread and drunk water in the place, of the which the Lord did say to thee, Eat no bread, and drink no water; thy carcase shall not come unto the sepulchre of thy fathers."
          reference="1 Kings 13:22"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Judgment delivered through the very mouth that caused the fall, making plain that being
          deceived did not erase the original command.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Kings 13:34</h3>
        <VerseQuote
          text="And this thing became sin unto the house of Jeroboam, even to cut it off, and to destroy it from off the face of the earth."
          reference="1 Kings 13:34"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The chapter&apos;s closing verdict on the king who watched three miracles and changed
          nothing about the altar he built.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Kings 13
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 1 Kings 13?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          An unnamed man of God confronts Jeroboam at the altar in Bethel, prophesying that a
          future king named Josiah will destroy it, and proves the word with a sign. An old
          prophet later lies to him, convincing him to break a direct command from God, and a lion
          kills him on the road afterward as the judgment for that disobedience.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was the man of God in 1 Kings 13?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Scripture never names him. He is called only &quot;a man of God out of Judah,&quot; sent
          to confront Jeroboam directly at Bethel. His anonymity contrasts sharply with how
          specifically he names Josiah, a king three centuries away.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Josiah, and why is he mentioned in 1 Kings 13?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Josiah was a future king of Judah who would tear down the high places and pagan altars
          across the land, including the one at Bethel. 2 Kings 23 records him doing exactly what
          this chapter predicted, generations after the man of God who spoke the prophecy was
          dead.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did the old prophet lie to the man of God?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text never states his motive. He claims an angel told him to bring the man of God
          back to eat, a claim Scripture flatly calls a lie in verse 18, with no other reason
          given for why he said it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was eating bread such a serious sin?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The bread itself was not the issue. God had given the man of God one specific, absolute
          command for that trip, and he set it aside because a fellow believer claimed a newer
          revelation. The failure was trusting an unverified claim over a word he already knew for
          certain.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did the lion kill him but not eat him or touch the donkey?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text presents the lion as carrying out a specific judgment rather than hunting for
          food. Its restraint, leaving the donkey untouched and the body uneaten, is part of what
          marks this as an act of God&apos;s justice rather than an ordinary animal attack.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did the old prophet want to be buried next to the man of God?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He wanted his own bones to rest beside a true prophet&apos;s bones, likely trusting that
          the nearness of someone genuinely faithful to God would matter for his own burial, even
          though he was the one who had caused that man&apos;s death.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Jeroboam repent after everything in this chapter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. Verse 33 says he returned not from his evil way and instead kept appointing
          unauthorized priests, even after watching his own hand wither and a man die for
          disobeying God on the very road outside his city.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does 1 Kings 13 connect to the rest of the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Its prophecy about Josiah links directly forward to 2 Kings 23, where that same altar is
          finally destroyed exactly as foretold. Its warning about trusting a claimed revelation
          over God&apos;s already spoken word echoes through passages like{" "}
          <ArticleLink href="/blog/armor-of-god-explained">Paul&apos;s warning that even deception can wear the appearance of light</ArticleLink>.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Kings 13 is not a chapter about who is righteous and who is wicked. Nearly everyone in it is somewhere in between.</p>
          <p>
            📌 <strong>A command you already have does not need a second opinion.</strong> The man
            of God had heard God&apos;s word directly. He still let a stranger&apos;s claim talk
            him out of it, and the chapter treats that as the real failure, not an understandable
            mistake.
          </p>
          <p>
            📌 <strong>Watching a miracle does not guarantee a changed heart.</strong> Jeroboam saw
            his own hand wither and get restored, watched the altar split apart, and heard about a
            man killed for disobedience, all in one chapter, and kept building the same system
            anyway.
          </p>
          <p>
            📌 <strong>God&apos;s word still lands true, even through a flawed messenger.</strong>{" "}
            The old prophet lied once and told the truth twice in the same chapter, and both the
            lie and the truth came from his own mouth.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Think of the last clear instruction you already had from God, and ask whether you held
            to it, or let someone else&apos;s confident claim talk you out of it.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
