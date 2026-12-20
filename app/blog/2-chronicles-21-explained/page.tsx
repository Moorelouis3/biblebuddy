import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-21-explained", {
  title: "2 Chronicles 21 Explained: The King Who Killed His Own Brothers",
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

export default function TwoChroniclesTwentyOneExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-21-explained"
      title={<>📖 2 Chronicles 21 Explained: The King Who Killed His Own Brothers</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A new king buries his father, and before anyone outside the palace walls even adjusts to the news, his brothers are already dead.</p>
            <p>Not in battle. Not by accident. By his own order, with the sword, because his father had been generous enough to give them cities of their own.</p>
            <p>
              <strong>2 Chronicles 21 explained</strong> is the reign of Jehoram, Jehoshaphat&apos;s son, and it is the
              darkest chapter in Judah&apos;s royal line so far. A massacre to secure a throne, a marriage into the
              worst family in Israel, two nations breaking free of Judah&apos;s control, a written letter of judgment
              from a prophet who should not have been available to send it, and a death so unmourned that Chronicles
              says the people would not even light the customary funeral fire for him.
            </p>
            <p>Maybe the only thing you remember hearing about this chapter is that Jehoram married badly.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why did Jehoram kill every one of his own brothers the moment he took the throne?</li>
            <li>❓ How could Elijah send a letter when 2 Kings says he was already taken up into heaven?</li>
            <li>❓ Why does God keep David&apos;s throne standing under the worst king yet?</li>
            <li>❓ And why does this chapter end with a funeral no one wanted to attend?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter is not really about how bad one king could get. It is about how long a promise
              made generations earlier can keep holding, even when the man standing on top of it gives God every
              reason to let it fall.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order. The brothers killed for their cities, the marriage
              that finally brings Ahab&apos;s household directly into David&apos;s line, the two revolts on Judah&apos;s
              borders, the letter from Elijah that names the sin and the sickness in the same breath, the invasion that
              makes good on it, and the burial that strips away every honor a king usually gets.
            </p>
            <p>Read it as a question about what still holds when almost everything else about a king has already broken.</p>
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
            <ArticleLink href="/blog/2-chronicles-20-explained">2 Chronicles 20</ArticleLink> ended on two notes that
            did not match each other. Jehoshaphat had just watched three invading nations wipe themselves out without
            Judah lifting a weapon, and the whole country came home singing. But the same chapter closed with him
            partnering again with Ahaziah king of Israel to build trading ships, a partnership a prophet condemned and
            God broke apart before the ships ever reached water. A king who prayed &quot;we have no might against this
            great company&quot; one year was still reaching for the wrong alliances by the end of his reign.
          </p>
          <p>
            📌 <strong>Chapter 21 opens with Jehoshaphat gone, and the question his whole reign raised gets answered
            immediately, and badly.</strong> Everything he built, the judges in every city, the fast that saved the
            nation, the trust he rebuilt after Ramothgilead, now passes to a son who inherited the alliances without
            inheriting any of the faith that made them survivable.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 21 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Generous Father, a Murderous Son (verses 1 to 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with a death and a will, and the will is what gets everyone killed.</p>
        </div>
        <VerseQuote
          text="Now Jehoshaphat slept with his fathers, and was buried with his fathers in the city of David. And Jehoram his son reigned in his stead."
          reference="2 Chronicles 21:1"
        />
        <VerseQuote
          text="And their father gave them great gifts of silver, and of gold, and of precious things, with fenced cities in Judah: but the kingdom gave he to Jehoram; because he was the firstborn."
          reference="2 Chronicles 21:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Jehoshaphat tried to do the responsible thing.</strong> He gave Jehoram the throne because he
            was the firstborn, and he gave the other six sons real wealth and fortified cities of their own, likely
            meaning to protect the kingdom from exactly the kind of succession fight that tore apart other royal
            families nearby.
          </p>
          <p>It did not work the way he hoped.</p>
        </div>
        <VerseQuote
          text="Now when Jehoram was risen up to the kingdom of his father, he strengthened himself, and slew all his brethren with the sword, and divers also of the princes of Israel."
          reference="2 Chronicles 21:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;Strengthened himself&quot; is the chapter&apos;s own explanation for the murders.</strong>{" "}
            Jehoram did not kill his brothers out of a sudden fit of rage. He read their cities and their wealth as a
            threat to his own grip on the throne, and he removed the threat systematically, brother by brother,
            along with unnamed princes who stood close enough to Judah&apos;s court to matter. Fenced cities full of
            royal brothers look less like a safety net and more like six rival capitals once a man decides he cannot
            share power.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Marrying Into the House of Ahab (verses 5 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Chronicles gives Jehoram the same brief summary formula every king gets, and here the formula turns dark fast.</p>
        </div>
        <VerseQuote
          text="And he walked in the way of the kings of Israel, like as did the house of Ahab: for he had the daughter of Ahab to wife: and he wrought that which was evil in the eyes of the LORD."
          reference="2 Chronicles 21:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>This marriage was not a new mistake. It was the final cost of an old one.</strong> It was{" "}
            <ArticleLink href="/blog/2-chronicles-18-explained">Jehoshaphat himself</ArticleLink> who first tied his
            family to Ahab&apos;s, walking into a war council and a battlefield alliance with a king everyone around
            him, Micaiah included, warned him not to trust. The war ended with Ahab dead and Jehoshaphat barely
            escaping. The marriage alliance behind it outlived the battle, and it is Jehoram, not Jehoshaphat, who
            pays the full bill for it. This chapter never actually names the wife, but the next chapter identifies her
            as Athaliah, Ahab and Jezebel&apos;s daughter, and the damage she does to David&apos;s line is nowhere
            near finished with this chapter.
          </p>
          <p>Then comes a verse that does not fit the pattern of judgment this chapter is building.</p>
        </div>
        <VerseQuote
          text="Howbeit the LORD would not destroy the house of David, because of the covenant that he had made with David, and as he promised to give a light to him and to his sons for ever."
          reference="2 Chronicles 21:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Nothing in Jehoram earns this verse. That is the entire point of it.</strong> The promise being
            protected here is the one God made generations earlier, that David would always have a descendant on the
            throne. Jehoram is the first king in Chronicles to put that promise under real strain, and the text is
            careful to say the throne survives him for David&apos;s sake, not for his own.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Two Revolts, Two Different Reasons (verses 8 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The consequences start arriving before the chapter even gets to the prophet&apos;s letter.</p>
        </div>
        <VerseQuote
          text="In his days the Edomites revolted from under the dominion of Judah, and made themselves a king."
          reference="2 Chronicles 21:8"
        />
        <VerseQuote
          text="Then Jehoram went forth with his princes, and all his chariots with him: and he rose up by night, and smote the Edomites which compassed him in, and the captains of the chariots."
          reference="2 Chronicles 21:9"
        />
        <VerseQuote
          text="So the Edomites revolted from under the hand of Judah unto this day. The same time also did Libnah revolt from under his hand; because he had forsaken the LORD God of his fathers."
          reference="2 Chronicles 21:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Edom had been under Judah&apos;s control since David&apos;s reign, a subject nation rather than an
            independent one. Jehoram fights his way out of a night ambush and survives it, but the chapter still calls
            the revolt a success for Edom, a loss of territory that Chronicles notes was still true &quot;unto this
            day&quot; when it was written. Generations earlier, Isaac had told Esau, Edom&apos;s ancestor, that a day
            would come when his descendants would{" "}
            <ArticleLink href="/blog/genesis-27-explained">break the yoke from off his neck</ArticleLink>. This is
            that day arriving.
          </p>
          <p>
            💡 <strong>Notice the chapter does not explain Edom&apos;s revolt spiritually, but it does explain
            Libnah&apos;s.</strong> Edom simply breaks free by force. Libnah&apos;s revolt gets a reason attached:
            &quot;because he had forsaken the LORD God of his fathers.&quot; One loss is political. The other is the
            direct fruit of what Jehoram has become.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. High Places, and a Letter From a Prophet Who Should Not Have Been Available (verses 11 to 15)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jehoram does not stop at tolerating idolatry. He builds it into the landscape and forces the nation into it.</p>
        </div>
        <VerseQuote
          text="Moreover he made high places in the mountains of Judah, and caused the inhabitants of Jerusalem to commit fornication, and compelled Judah thereto."
          reference="2 Chronicles 21:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            &quot;Fornication&quot; here is spiritual, the Bible&apos;s regular picture of a nation chasing after
            other gods the way an unfaithful spouse chases after someone else. &quot;Compelled&quot; is the detail
            worth sitting with. This is not a king who quietly permits idol worship. This is a king who makes it
            policy.
          </p>
          <p>Then something happens that does not happen anywhere else for any other king in Chronicles.</p>
        </div>
        <VerseQuote
          text="And there came a writing to him from Elijah the prophet, saying, Thus saith the LORD God of David thy father, Because thou hast not walked in the ways of Jehoshaphat thy father, nor in the ways of Asa king of Judah,"
          reference="2 Chronicles 21:12"
        />
        <VerseQuote
          text="But hast walked in the way of the kings of Israel, and hast made Judah and the inhabitants of Jerusalem to go a whoring, like to the whoredoms of the house of Ahab, and also hast slain thy brethren of thy father's house, which were better than thyself:"
          reference="2 Chronicles 21:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This is the only writing attributed to Elijah anywhere in Scripture.</strong> Every other time
            Elijah appears, he is speaking, standing on a mountain, calling down fire, running from Jezebel, being
            swept up in a whirlwind. Here, for one chapter, Judah&apos;s history preserves a letter instead of a
            scene, and the letter does something most prophets do not bother doing: it names three specific men,
            Jehoshaphat, Asa, and Ahab, as the standard Jehoram failed to meet and the standard he chose instead.
          </p>
        </div>
        <VerseQuote
          text="Behold, with a great plague will the LORD smite thy people, and thy children, and thy wives, and all thy goods:"
          reference="2 Chronicles 21:14"
        />
        <VerseQuote
          text="And thou shalt have great sickness by disease of thy bowels, until thy bowels fall out by reason of the sickness day by day."
          reference="2 Chronicles 21:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ The letter does not threaten something vague. It names a specific disease, in advance, as the
            consequence for a specific sin. The rest of the chapter exists to show that letter arriving exactly as
            written.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Invasion That Makes Good on the Letter (verses 16 and 17)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The plague on Jehoram&apos;s people and goods arrives first, and it arrives from outside Judah&apos;s borders.</p>
        </div>
        <VerseQuote
          text="Moreover the LORD stirred up against Jehoram the spirit of the Philistines, and of the Arabians, that were near the Ethiopians:"
          reference="2 Chronicles 21:16"
        />
        <VerseQuote
          text="And they came up into Judah, and brake into it, and carried away all the substance that was found in the king's house, and his sons also, and his wives; so that there was never a son left him, save Jehoahaz, the youngest of his sons."
          reference="2 Chronicles 21:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Jehoram killed every brother who could have challenged his throne, and this verse takes nearly
            every son he had instead.</strong> The same ruthlessness that cleared his own generation of rivals does
            not protect the next one. Only Jehoahaz, his youngest son, survives, and that one surviving son is the
            same man the next chapter calls Ahaziah, the only thread keeping David&apos;s promised line from snapping
            entirely.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The Death No One Mourned (verses 18 to 20)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The second half of Elijah&apos;s letter arrives next, in Jehoram&apos;s own body.</p>
        </div>
        <VerseQuote
          text="And after all this the LORD smote him in his bowels with an incurable disease."
          reference="2 Chronicles 21:18"
        />
        <VerseQuote
          text="And it came to pass, that in process of time, after the end of two years, his bowels fell out by reason of his sickness: so he died of sore diseases. And his people made no burning for him, like the burning of his fathers."
          reference="2 Chronicles 21:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Two full years of the exact disease Elijah named, not a sudden death but a slow one, naming its own
            cause the entire time. The &quot;burning&quot; the verse withholds was a customary funeral honor for a
            king, spices and incense burned at the burial. His own father, Jehoshaphat&apos;s father{" "}
            <ArticleLink href="/blog/2-chronicles-16-explained">Asa</ArticleLink>, had received &quot;a very great
            burning&quot; at his death. Jehoram gets none. The nation that would not fight a battle for Jehoshaphat
            would not even burn spices for his son.
          </p>
        </div>
        <VerseQuote
          text="Thirty and two years old was he when he began to reign, and he reigned in Jerusalem eight years, and departed without being desired. Howbeit they buried him in the city of David, but not in the sepulchres of the kings."
          reference="2 Chronicles 21:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;Departed without being desired&quot; is one of the plainest verdicts in Chronicles.</strong>{" "}
            No one grieved him. He is still buried in the city of David, inside the family tomb, because the covenant
            in verse 7 has not been revoked. But he is kept out of the sepulchres reserved specifically for the kings,
            a small, deliberate distinction between being David&apos;s descendant and being honored as one of
            David&apos;s kings.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 21 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>How could Elijah send Jehoram a letter when 2 Kings 2 describes him being taken up to heaven in a
            whirlwind?</strong> What the text says: verse 12 states plainly that a writing came from Elijah, with no
            comment on exactly when, during Jehoram&apos;s eight year reign, it arrived. How this is read: Jehoram of
            Judah&apos;s reign overlapped the reign of a different king also named Jehoram, Ahab&apos;s son, ruling
            Israel at the same time, and Elijah&apos;s ministry under that northern king is not described as ending
            until the events recorded in 2 Kings 2. Most readers place Elijah&apos;s ascension within that overlap
            rather than before it, which would make this letter something Elijah sent, by his own hand or through a
            messenger, while he was still alive and still active in the north. Scripture never states the exact order
            of the two events, so the timing stays an honest open question, but nothing in the text requires Elijah to
            already be gone.
          </p>
          <p>
            <strong>Why does 2 Chronicles 21 include the murdered brothers and Elijah&apos;s letter when{" "}
            <ArticleLink href="/blog/2-kings-8-explained">2 Kings 8</ArticleLink> covers this same reign in only nine
            verses and mentions neither?</strong> What the text says: 2 Kings 8:16 to 24 records Jehoram&apos;s
            marriage, Edom&apos;s revolt, his death, and his son&apos;s succession, with no mention of his brothers or
            any prophetic letter. How this is read: Kings and Chronicles are not fighting over what happened. They are
            different histories written for different purposes, Kings tracking the fast-moving politics of two
            thrones, Chronicles slowing down on exactly the details, a king&apos;s faithfulness or failure, a
            prophet&apos;s exact words, that mattered most to a nation rebuilding its relationship with God after the
            exile. One account leaving out a detail the other includes is a difference in purpose, not a
            disagreement about facts.
          </p>
          <p>
            <strong>Why would God protect David&apos;s throne through a king this openly wicked?</strong> What the
            text says: verse 7 ties the throne&apos;s survival directly to &quot;the covenant that he had made with
            David,&quot; not to anything about Jehoram himself. How this is read: this is the same unconditional
            promise{" "}
            <ArticleLink href="/blog/2-samuel-7-explained">God made to David</ArticleLink> generations earlier, that
            David&apos;s house would stand even when a descendant failed badly enough to earn personal discipline.
            Jehoram still suffers everything the letter promises him. What survives is not Jehoram&apos;s reputation
            but the line itself, kept alive down to a single surviving son in verse 17.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 21
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 21:4</h3>
        <VerseQuote
          text="Now when Jehoram was risen up to the kingdom of his father, he strengthened himself, and slew all his brethren with the sword, and divers also of the princes of Israel."
          reference="2 Chronicles 21:4"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that sets the tone for the whole reign, a king who treats his own family as the first threat to
          remove rather than the first people to trust.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 21:7</h3>
        <VerseQuote
          text="Howbeit the LORD would not destroy the house of David, because of the covenant that he had made with David, and as he promised to give a light to him and to his sons for ever."
          reference="2 Chronicles 21:7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A promise that holds up a throne the man sitting on it does nothing to deserve, kept alive purely because of
          who made it and not who inherited it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 21:13</h3>
        <VerseQuote
          text="But hast walked in the way of the kings of Israel, and hast made Judah and the inhabitants of Jerusalem to go a whoring, like to the whoredoms of the house of Ahab, and also hast slain thy brethren of thy father's house, which were better than thyself."
          reference="2 Chronicles 21:13"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The only surviving letter attributed to Elijah in all of Scripture, naming both the idolatry and the murders
          in a single sentence.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 21:19</h3>
        <VerseQuote
          text="His bowels fell out by reason of his sickness: so he died of sore diseases. And his people made no burning for him, like the burning of his fathers."
          reference="2 Chronicles 21:19"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A death that fulfills a prophecy word for word, closed out by a funeral honor the people simply refused to
          give him.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 21:20</h3>
        <VerseQuote
          text="...and departed without being desired. Howbeit they buried him in the city of David, but not in the sepulchres of the kings."
          reference="2 Chronicles 21:20"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Four words carrying the whole reign&apos;s verdict, and a burial that keeps the family promise alive while
          still withholding a king&apos;s full honor.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 21
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 21 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jehoram becomes king of Judah after his father Jehoshaphat dies, immediately kills his own brothers to
          secure the throne, and leads the nation into open idolatry through his marriage into Ahab&apos;s family.
          Elijah sends him a written warning naming his sins, and the chapter follows the plague, invasion, and
          incurable disease that fulfill it, ending with his unmourned death.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Jehoram kill his brothers?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 4 says he did it to strengthen his own hold on the throne after their father had given each of them
          fortified cities and great wealth. Chronicles presents it as a calculated move to remove rivals, not a
          sudden outburst.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was the daughter of Ahab that Jehoram married?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          This chapter never names her, only calling her &quot;the daughter of Ahab&quot; in verse 6. The next
          chapter identifies her as Athaliah, and her influence on Judah&apos;s throne does not end with this chapter.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How could Elijah write to Jehoram if he had already been taken up to heaven?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jehoram of Judah&apos;s reign overlapped with Elijah&apos;s active ministry under a different king, also
          named Jehoram, ruling Israel at the same time. Most readers place Elijah&apos;s ascension in 2 Kings 2
          within or after that overlap, which fits this letter being sent while he was still alive rather than after.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Edom and Libnah revolt against Judah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 8 through 10 record both revolts without giving Edom a stated spiritual reason, though it fulfills
          an old prophecy to Esau in Genesis 27:40. Libnah&apos;s revolt gets a direct reason attached: Jehoram had
          forsaken the LORD.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What disease did Jehoram die from?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 15, 18, and 19 describe an incurable disease of the bowels that lasted two years, ending with his
          bowels falling out from the sickness. Elijah&apos;s letter names this exact disease before it happens.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;departed without being desired&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 20 uses this phrase to say that no one mourned Jehoram&apos;s death. It is one of the most direct
          verdicts Chronicles gives on any king, matched by the people refusing him the customary funeral burning.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was Jehoram not buried in the sepulchres of the kings?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 20 says he was buried in the city of David, keeping the covenant promise to David&apos;s line intact,
          but specifically not among the sepulchres set aside for the kings themselves. It marks the difference
          between remaining in David&apos;s family and being honored as one of its kings.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did God still protect David&apos;s throne under a king this wicked?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 7 credits the throne&apos;s survival to the covenant God made with David, not to anything in Jehoram.
          The same promise behind 2 Samuel 7:15 held the line together even while Jehoram himself faced every
          consequence the letter from Elijah warned him about.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does this chapter connect to what happens next?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jehoram&apos;s massacre of his brothers and the invasion that killed most of his sons leave only one heir,
          Jehoahaz, also called Ahaziah, who takes the throne next under the influence of the same mother this
          chapter leaves unnamed, continuing the damage Ahab&apos;s house does to Judah.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 21 is the chapter where almost everything Jehoshaphat built gets undone in a single reign.</p>
          <p>
            📌 <strong>A throne secured by murder is not the same thing as a throne secured.</strong> Jehoram killed
            every brother who might have challenged him and still lost nearly every son he had.
          </p>
          <p>
            📌 <strong>Judgment in this chapter arrives exactly as written, not as a vague threat.</strong> Elijah
            named a plague and a disease in advance, and the rest of the chapter is that letter being kept, verse by
            verse.
          </p>
          <p>
            📌 <strong>The one thing in this chapter that does not depend on Jehoram is the one thing that survives
            him.</strong> The covenant with David holds the line together down to a single remaining son, for reasons
            that have nothing to do with the king himself.
          </p>
          <p>You are probably not weighing whether to secure anything by removing people who stand in your way.</p>
          <p>So here is your one next step.</p>
          <p>
            Name one promise of God you are currently resting on that has nothing to do with how well you have kept
            your own end of things, and thank Him for it today.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
