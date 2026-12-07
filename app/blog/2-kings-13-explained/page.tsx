import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-kings-13-explained", {
  title: "2 Kings 13 Explained: Elisha's Death and the Arrow of Deliverance",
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

export default function TwoKingsThirteenExplainedPage() {
  return (
    <BlogPostShell
      slug="2-kings-13-explained"
      title={<>📖 2 Kings 13 Explained: Elisha&apos;s Death and the Arrow of Deliverance</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A king weeps over a dying prophet, calling him the very words that prophet once used for his own master.</p>
            <p>Then the prophet, with almost no strength left, hands that king a bow, makes him shoot an arrow out a window, and tells him to strike the ground with the rest of the arrows.</p>
            <p>
              <strong>2 Kings 13 explained</strong> is the last chapter in Elisha&apos;s own story, and Elisha does not go quietly. He spends his final strength on one more prophecy, and his bones do not stop working even after he is in the ground.
            </p>
            <p>Maybe you have wondered whether a half effort still counts, as long as you showed up at all.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Israel keep getting crushed by Syria for two kings in a row?</li>
            <li>❓ Who is the mysterious &quot;saviour&quot; God raises up in verse 5?</li>
            <li>❓ Why does Elisha get angry at a king for only hitting the ground three times?</li>
            <li>❓ How does a dead man come back to life just by touching Elisha&apos;s bones?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Twice in this chapter, God is gracious to a nation that never stops sinning against Him, and twice the text tells you exactly why: not because Israel earned it, but because of a covenant made with men who had been dead for centuries.</strong>
            </p>
            <p>
              This walkthrough covers the chapter start to finish: two kings who both repeat Jeroboam&apos;s sin, an army reduced to almost nothing, an unnamed deliverer, Elisha&apos;s final prophecy from his deathbed, and the strange miracle that happens at his tomb after he is already gone.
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
            <ArticleLink href="/blog/2-kings-12-explained">2 Kings 12</ArticleLink> closed out the reign of Jehoash of Judah: a king raised carefully by the priest Jehoiada, who repaired the temple, then emptied its treasury to pay off Hazael of Syria, and was finally murdered by his own servants. That chapter also introduced the man Jehoash paid off. Hazael is the same king{" "}
            <ArticleLink href="/blog/2-kings-8-explained">Elisha wept over before Hazael ever held a throne</ArticleLink>, weeping specifically because he could already see the harm Hazael would do to Israel. 2 Kings 13 is where that weeping turns out to have been exactly right, and where Elisha himself, now a very old man, finally reaches the end of a ministry that began back when Elijah was carried up into heaven.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Kings 13 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A King Who Repeats the Same Old Sin (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens in Israel, not Judah, with a new king whose record is summed up before he does anything else.</p>
        </div>
        <VerseQuote
          text="In the three and twentieth year of Joash the son of Ahaziah king of Judah Jehoahaz the son of Jehu began to reign over Israel in Samaria, and reigned seventeen years."
          reference="2 Kings 13:1"
        />
        <VerseQuote
          text="And he did that which was evil in the sight of the LORD, and followed the sins of Jeroboam the son of Nebat, which made Israel to sin; he departed not therefrom."
          reference="2 Kings 13:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Jehoahaz is Jehu&apos;s son, the next link in the dynasty God promised Jehu for tearing down Baal
            worship. &quot;The sins of Jeroboam&quot; means the golden calves set up generations earlier at Bethel
            and Dan, a shortcut around traveling to Jerusalem to worship that became Israel&apos;s standing sin
            for every king this book names after him. Jehoahaz does not invent new idolatry. He simply never
            leaves the old kind.
          </p>
          <p>The consequence lands immediately, and it comes from the exact direction the previous chapter already warned about.</p>
        </div>
        <VerseQuote
          text="And the anger of the LORD was kindled against Israel, and he delivered them into the hand of Hazael king of Syria, and into the hand of Benhadad the son of Hazael, all their days."
          reference="2 Kings 13:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ &quot;All their days&quot; is not a phrase this chapter uses loosely. Hazael, and then his son
            Ben-hadad, oppress Israel for the entire length of Jehoahaz&apos;s seventeen years on the throne. The
            same king Jehoash of Judah tried to buy off with the temple&apos;s gold is the exact threat God
            uses to discipline Israel for a sin that never gets abandoned.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. A Cry God Answers, and a Loyalty Israel Does Not Change (verses 4 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Under that crushing pressure, Jehoahaz does the one thing none of this chapter&apos;s kings are praised for doing anywhere else.</p>
        </div>
        <VerseQuote
          text="And Jehoahaz besought the LORD, and the LORD hearkened unto him: for he saw the oppression of Israel, because the king of Syria oppressed them."
          reference="2 Kings 13:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>A king the text has already called evil still turns to the LORD in his crisis, and the
            LORD still listens.</strong> Scripture does not soften Jehoahaz&apos;s record to make this moment
            fit better. It simply places the two facts side by side: evil in the sight of the LORD, and a
            prayer the LORD actually answers.
          </p>
        </div>
        <VerseQuote
          text="(And the LORD gave Israel a saviour, so that they went out from under the hand of the Syrians: and the children of Israel dwelt in their tents, as beforetime."
          reference="2 Kings 13:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The text calls this deliverer a &quot;saviour&quot; without ever naming him, and the relief lets
            Israel go back to ordinary life, &quot;as beforetime,&quot; instead of living under siege. Whatever
            answered Jehoahaz&apos;s prayer, it was real enough to change how an entire nation lived day to day.
          </p>
          <p>The very next verse, still inside the same parenthesis, makes clear the prayer changed Israel&apos;s circumstances without changing Israel&apos;s heart.</p>
        </div>
        <VerseQuote
          text="Nevertheless they departed not from the sins of the house of Jeroboam, who made Israel sin, but walked therein: and there remained the grove also in Samaria.)"
          reference="2 Kings 13:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ &quot;The grove&quot; was an Asherah pole, a wooden object tied to Canaanite fertility worship, and
            it is still standing in Samaria, the capital, after a national rescue that should have been a wake up
            call. Relief from oppression and repentance from idolatry turn out to be two separate things in this
            chapter, and Israel only takes the first one.
          </p>
          <p>What was left of Jehoahaz&apos;s army by the time this relief finally came shows exactly how bad things had gotten.</p>
        </div>
        <VerseQuote
          text="Neither did he leave of the people to Jehoahaz but fifty horsemen, and ten chariots, and ten thousand footmen; for the king of Syria had destroyed them, and had made them like the dust by threshing."
          reference="2 Kings 13:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Fifty horsemen and ten chariots is not an army for a kingdom. It is what is left over after one.
            &quot;Like the dust by threshing&quot; pictures grain beaten and scattered until almost nothing solid
            remains, which is exactly what years under Hazael had done to Israel&apos;s military. Whatever the
            saviour of verse 5 accomplished, it came after the nation had already been ground down close to
            nothing.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Two Kings Named Jehoash (verses 8 to 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jehoahaz dies with nothing more said about him than the standard closing formula, and his son takes the throne.</p>
        </div>
        <VerseQuote
          text="And Jehoahaz slept with his fathers; and they buried him in Samaria: and Joash his son reigned in his stead."
          reference="2 Kings 13:9"
        />
        <VerseQuote
          text="In the thirty and seventh year of Joash king of Judah began Jehoash the son of Jehoahaz to reign over Israel in Samaria, and reigned sixteen years."
          reference="2 Kings 13:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Read that verse slowly, because this is the exact point where this chapter gets genuinely
            confusing. The king of Judah named in verse 10 is Joash, the same man{" "}
            <ArticleLink href="/blog/2-kings-11-explained">crowned as a seven year old</ArticleLink> and the
            subject of the previous chapter. The new king of Israel named in that same verse is Jehoash, son of
            Jehoahaz. Jehoash and Joash are simply two spellings of one Hebrew name, so the Bible now has two
            completely different kings, in two different kingdoms, both carrying it at the same time. This
            chapter will call its own king of Israel &quot;Joash&quot; a few verses later and &quot;Jehoash&quot;
            a few verses after that, and it is still the one man.
          </p>
          <p>His religious record repeats his father&apos;s, word for word in substance.</p>
        </div>
        <VerseQuote
          text="And he did that which was evil in the sight of the LORD; he departed not from all the sins of Jeroboam the son of Nebat, who made Israel sin: but he walked therein."
          reference="2 Kings 13:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Three kings in a row now, Jehu, Jehoahaz, and this Jehoash, get the identical verdict: evil, and
            Jeroboam&apos;s sin never abandoned. The text does not vary its language because the problem does
            not vary either.
          </p>
          <p>One detail in his closing formula points ahead to the very next chapter.</p>
        </div>
        <VerseQuote
          text="And the rest of the acts of Joash, and all that he did, and his might wherewith he fought against Amaziah king of Judah, are they not written in the book of the chronicles of the kings of Israel?"
          reference="2 Kings 13:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Amaziah is the son Jehoash of Judah left behind when his own servants killed him at the
            end of the last chapter.</strong> A fight between these two kings is already named here, before it
            is ever described, which is this book&apos;s usual way of flagging that more is coming.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Elisha&apos;s Final Prophecy: The Bow, the Window, and the Ground (verses 14 to 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter turns away from kings and back to the prophet whose ministry has run underneath this whole book, now at the very end of his life.</p>
        </div>
        <VerseQuote
          text="Now Elisha was fallen sick of his sickness whereof he died. And Joash the king of Israel came down unto him, and wept over his face, and said, O my father, my father, the chariot of Israel, and the horsemen thereof."
          reference="2 Kings 13:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 This is almost exactly what{" "}
            <ArticleLink href="/blog/2-kings-2-explained">Elisha himself cried out</ArticleLink> when Elijah was
            carried away: &quot;My father, my father, the chariot of Israel, and the horsemen thereof.&quot; A
            king of Israel now says the same words over Elisha that Elisha once said over his own master. The
            title passes from teacher to student and from student to the nation he spent his whole ministry
            serving.
          </p>
          <p>Elisha&apos;s answer is not a blessing or a final word of comfort. It is an action.</p>
        </div>
        <VerseQuote
          text="And Elisha said unto him, Take bow and arrows. And he took unto him bow and arrows."
          reference="2 Kings 13:15"
        />
        <VerseQuote
          text="And he said to the king of Israel, Put thine hand upon the bow. And he put his hand upon it: and Elisha put his hands upon the king's hands."
          reference="2 Kings 13:16"
        />
        <VerseQuote
          text="And he said, Open the window eastward. And he opened it. Then Elisha said, Shoot. And he shot. And he said, The arrow of the LORD's deliverance, and the arrow of deliverance from Syria: for thou shalt smite the Syrians in Aphek, till thou have consumed them."
          reference="2 Kings 13:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Eastward is the direction Syria lay from Samaria. Elisha physically puts his own hands over the
            king&apos;s hands on the bow, so the shot belongs to both of them, and names the single arrow a
            promise of victory at Aphek before the king has done anything to earn it. Then comes a second action, stranger than the first.
          </p>
        </div>
        <VerseQuote
          text="And he said, Take the arrows. And he took them. And he said unto the king of Israel, Smite upon the ground. And he smote thrice, and stayed."
          reference="2 Kings 13:18"
        />
        <VerseQuote
          text="And the man of God was wroth with him, and said, Thou shouldest have smitten five or six times; then hadst thou smitten Syria till thou hadst consumed it: whereas now thou shalt smite Syria but thrice."
          reference="2 Kings 13:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Elisha never tells the king a number before he starts striking.</strong> Joash hits the
            ground three times and simply stops on his own, and that stopping point becomes the measure of how
            far his victory will reach. Elisha&apos;s anger is not about a technicality the king could not have
            guessed. It is about a king who, handed a dying prophet&apos;s last prophetic act, treats it like a
            task to finish quickly rather than a moment to pour everything into.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Elisha&apos;s Last Miracle: Bones That Still Carry Life (verses 20 and 21)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elisha dies not long after this, and the chapter does not let his story end with burial.</p>
        </div>
        <VerseQuote
          text="And Elisha died, and they buried him. And the bands of the Moabites invaded the land at the coming in of the year."
          reference="2 Kings 13:20"
        />
        <VerseQuote
          text="And it came to pass, as they were burying a man, that, behold, they spied a band of men; and they cast the man into the sepulchre of Elisha: and when the man was let down, and touched the bones of Elisha, he revived, and stood up on his feet."
          reference="2 Kings 13:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>A funeral is interrupted by a raiding party, and the fastest place to hide the body is
            Elisha&apos;s own tomb.</strong> Nobody plans this miracle. It happens because men in a hurry needed
            somewhere to put a corpse, and the nearest somewhere turned out to still carry God&apos;s power in
            it. Elisha had already raised two other people from death during his lifetime,{" "}
            <ArticleLink href="/blog/2-kings-4-explained">
              the Shunammite woman&apos;s son among them
            </ArticleLink>
            . This is the one resurrection in his whole ministry that happens after he himself is dead, and it
            is not his own power doing it. It is the same God who worked through him while he lived, still at
            work through what is left of him in the ground.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Mercy for a Nation That Never Changed (verses 22 to 25)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter returns one last time to the oppression it opened with, and to the reason behind the relief that finally came.</p>
        </div>
        <VerseQuote
          text="But Hazael king of Syria oppressed Israel all the days of Jehoahaz."
          reference="2 Kings 13:22"
        />
        <VerseQuote
          text="And the LORD was gracious unto them, and had compassion on them, and had respect unto them, because of his covenant with Abraham, Isaac, and Jacob, and would not destroy them, neither cast he them from his presence as yet."
          reference="2 Kings 13:23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 This verse answers a question the whole chapter has been raising without saying it out loud. Why
            does a nation that keeps Jeroboam&apos;s sins, keeps the grove in Samaria, and gives only a partial
            effort at the window of its own deliverance still get saved, still get mercy, still get a resurrection
            at a dead prophet&apos;s tomb? Not because Israel earned any of it. Because God made a covenant with
            Abraham, Isaac, and Jacob centuries earlier, and that covenant is still the thing holding Israel up.
          </p>
          <p>Hazael&apos;s threat finally ends the way every threat in this book eventually does.</p>
        </div>
        <VerseQuote
          text="So Hazael king of Syria died; and Benhadad his son reigned in his stead."
          reference="2 Kings 13:24"
        />
        <VerseQuote
          text="And Jehoash the son of Jehoahaz took again out of the hand of Benhadad the son of Hazael the cities, which he had taken out of the hand of Jehoahaz his father by war. Three times did Joash beat him, and recovered the cities of Israel."
          reference="2 Kings 13:25"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Three times. The exact number Elisha&apos;s anger already measured out at the window.</strong>{" "}
            Jehoash does recover real ground, the cities his father lost, and the arrow&apos;s promise of
            deliverance from Syria does come true. It simply comes true at the size the king&apos;s own half
            effort set, not at the full size God had actually offered him.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Kings 13 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Who was the &quot;saviour&quot; God gave Israel in verse 5?</strong> What the text says:
            verse 5 states only that the LORD gave Israel a saviour who delivered them from Syria&apos;s hand,
            without naming him, right after verse 4 says God answered Jehoahaz&apos;s prayer because He saw
            Israel&apos;s oppression. How this is read: Scripture itself leaves the identity open, so views
            differ honestly here. Some read it as pointing ahead to the military recoveries this same chapter
            later credits to Jehoash in verse 25, or to the still fuller victories his son Jeroboam the second
            later won against the same enemy. Others
            point to the wider history of this period, where Assyria&apos;s own rising pressure on Syria weakened
            Hazael&apos;s kingdom and gave Israel breathing room it could not have won for itself. The text does
            not force a single answer, and both readings agree on the main point it does make plainly: Israel&apos;s
            relief came from the LORD answering a prayer, not from anything Israel accomplished on its own.
          </p>
          <p>
            <strong>Was Elisha fair to be angry that Joash only struck the ground three times, when no number was
            ever given beforehand?</strong> What the text says: verse 18 records Elisha&apos;s instruction as
            simply &quot;smite upon the ground,&quot; with no count attached, and the king stops after three
            strikes on his own initiative. How this is read: most readers take the missing number as the whole
            point rather than an unfair trap. A command with no stated limit is an invitation to give everything,
            the same way the earlier shot through the window required the king&apos;s hand under Elisha&apos;s
            hand, fully committed. Stopping at three reveals how much the king was actually willing to pour into
            an act he had no way of grading for himself, and Elisha&apos;s anger responds to that revealed
            half-heartedness, not to a rule the king broke that he was never told.
          </p>
          <p>
            <strong>Why does God keep being gracious to a nation that keeps worshipping idols?</strong> What the
            text says: verse 6 names Israel&apos;s continued sin directly, and verse 23 just as directly names
            the reason for God&apos;s mercy: &quot;because of his covenant with Abraham, Isaac, and Jacob,&quot;
            adding that God would not cast Israel out &quot;as yet.&quot; How this is read: the text does not
            present this as God overlooking sin or pretending it is not there. It presents a covenant made
            centuries earlier as still legally and relationally binding, holding Israel&apos;s judgment back even
            while that judgment is fully deserved. &quot;As yet&quot; also signals this patience has a limit, one
            that later chapters of Kings eventually reach when the northern kingdom finally falls.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Kings 13
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Kings 13:4</h3>
        <VerseQuote
          text="And Jehoahaz besought the LORD, and the LORD hearkened unto him: for he saw the oppression of Israel, because the king of Syria oppressed them."
          reference="2 Kings 13:4"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king the Bible has just called evil still gets heard the moment he actually prays. God&apos;s
          willingness to answer is not waiting on a clean record first.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Kings 13:14</h3>
        <VerseQuote
          text="Now Elisha was fallen sick of his sickness whereof he died. And Joash the king of Israel came down unto him, and wept over his face, and said, O my father, my father, the chariot of Israel, and the horsemen thereof."
          reference="2 Kings 13:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The exact words Elisha once cried over Elijah are now cried over Elisha himself, by a king, at the
          deathbed of the last great prophet of this part of Israel&apos;s story.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Kings 13:19</h3>
        <VerseQuote
          text="And the man of God was wroth with him, and said, Thou shouldest have smitten five or six times; then hadst thou smitten Syria till thou hadst consumed it: whereas now thou shalt smite Syria but thrice."
          reference="2 Kings 13:19"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king&apos;s own stopping point becomes the exact size of the victory he gets. Full offers do not
          force full effort out of the person receiving them.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Kings 13:21</h3>
        <VerseQuote
          text="And it came to pass, as they were burying a man, that, behold, they spied a band of men; and they cast the man into the sepulchre of Elisha: and when the man was let down, and touched the bones of Elisha, he revived, and stood up on his feet."
          reference="2 Kings 13:21"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          An unplanned burial becomes Elisha&apos;s final miracle. The power that worked through him while he
          lived did not stop working the moment he was gone.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Kings 13:23</h3>
        <VerseQuote
          text="And the LORD was gracious unto them, and had compassion on them, and had respect unto them, because of his covenant with Abraham, Isaac, and Jacob, and would not destroy them, neither cast he them from his presence as yet."
          reference="2 Kings 13:23"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Mercy here is not traced to Israel&apos;s behavior at all. It is traced to a promise made to three men
          who had been in their graves for centuries.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Kings 13
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 2 Kings 13?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jehoahaz of Israel does evil and spends his whole reign oppressed by Hazael of Syria, until he prays
          and God sends an unnamed saviour. His son Jehoash, also called Joash, repeats the same sin. Elisha,
          now dying, has Jehoash shoot an arrow symbolizing victory over Syria, then grows angry when the king
          only strikes the ground three times with his remaining arrows, limiting his future victories to three.
          Elisha dies, and later a dead man revives after his body touches Elisha&apos;s bones. The chapter closes
          with God&apos;s mercy explained through His covenant with Abraham, Isaac, and Jacob, and Jehoash
          recovering cities from Syria exactly three times, as Elisha said he would.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Jehoahaz, king of Israel?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He was the son of Jehu who reigned seventeen years in Samaria, did evil by continuing Jeroboam&apos;s
          golden calf worship, and spent his whole reign oppressed by Hazael and Ben-hadad of Syria until he
          prayed and God sent relief. He is one of several kings in this chapter whose sin is described in nearly
          identical language.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does the Bible have two kings both named Jehoash, or Joash?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          One is Jehoash of Judah, raised by the priest Jehoiada and covered in 2 Kings 11 and 2 Kings 12. The
          other is Jehoash of Israel,
          son of Jehoahaz and grandson of Jehu, introduced in this chapter. Jehoash and Joash are simply two
          forms of the same Hebrew name, and this chapter uses both forms for its own king of Israel, which is
          why it is worth tracking which kingdom each man rules.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was the &quot;saviour&quot; God gave Israel in verse 5?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text never names him. Some connect him to the victories Jehoash and later his son Jeroboam the
          second actually won over Syria. Others point to Assyria&apos;s own growing pressure on Syria during
          this period, which weakened Hazael&apos;s kingdom from the outside. Scripture leaves the identity open
          while stating plainly that the relief itself was God&apos;s answer to Jehoahaz&apos;s prayer.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was Elisha angry about the arrows and the ground?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 18 says Joash struck the ground three times and stopped on his own, with no number given to him
          beforehand. Verse 19 shows Elisha&apos;s anger was not about a broken rule but about what the king&apos;s
          own stopping point revealed: a real but limited willingness to pursue the full victory God was
          offering through His prophet.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;the chariot of Israel, and the horsemen thereof&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is a title for someone whose presence is worth more to a nation&apos;s defense than its actual
          chariots and horsemen. Elisha first used this exact phrase over Elijah when he was carried up into
          heaven, and now King Joash uses it over Elisha at his deathbed,
          passing the same honor from one generation&apos;s prophet to the next.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How did a dead man come back to life by touching Elisha&apos;s bones?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 21 says men fleeing a Moabite raiding party cast a corpse into Elisha&apos;s tomb, and the man
          revived when his body touched Elisha&apos;s bones. The miracle was not an unplanned event Elisha arranged
          for himself. It shows the same God who worked through Elisha while he lived still acting, even at the
          prophet&apos;s own grave, after his life had ended.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did God keep showing mercy to a nation still worshipping idols?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 23 states the reason directly: God&apos;s compassion came &quot;because of his covenant with
          Abraham, Isaac, and Jacob,&quot; not because of anything Israel had done to deserve it. The phrase
          &quot;as yet&quot; in the same verse also signals this patience was not unlimited forever.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was &quot;the grove&quot; left standing in Samaria?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 6 names it as a wooden object tied to Canaanite worship, commonly understood as an Asherah pole,
          left standing in Israel&apos;s own capital even after the nation had just been delivered from Syrian
          oppression. Its presence shows the relief of verse 5 never turned into repentance.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does 2 Kings 13 connect to the rest of Scripture?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It closes the earthly story of Elisha, whose ministry began when he received Elijah&apos;s mantle and
          who had already raised the dead during his lifetime, including the Shunammite woman&apos;s son
          described in 2 Kings 4. The covenant with Abraham, Isaac, and Jacob named in verse 23 reaches all the
          way back to{" "}
          <ArticleLink href="/blog/2-samuel-7-explained">God&apos;s promises to the patriarchs and to David&apos;s line</ArticleLink>,
          showing the same covenant faithfulness holding up both the northern and southern kingdoms, however
          differently each one is behaving.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Kings 13 is a chapter about limits, the ones God refuses to enforce and the ones people set for themselves without even noticing.</p>
          <p>
            📌 <strong>God&apos;s mercy ran on His own covenant, not on Israel&apos;s behavior.</strong> A nation
            that kept Jeroboam&apos;s sins, kept the grove in Samaria, and prayed only when crushed still received
            real deliverance, because of a promise made to Abraham, Isaac, and Jacob long before this generation
            existed.
          </p>
          <p>
            📌 <strong>A victory without a set limit still gets measured by the limit you choose for yourself.</strong>{" "}
            Nobody told Joash to stop at three strikes. His own effort, not a hidden rule, is what capped his
            future victories at exactly three.
          </p>
          <p>
            📌 <strong>What God worked through a faithful life does not end when that life does.</strong>
            Elisha&apos;s ministry produced one more resurrection from inside his own tomb, proof that the power
            at work in him was never his to begin with.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Think of the last time God handed you an open ended opportunity, with no number attached telling you
            exactly how far to go. Ask honestly whether you stopped at three strikes when five or six were just
            as available to you.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
