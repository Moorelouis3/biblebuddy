import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-26-explained", {
  title: "2 Chronicles 26 Explained: The King Who Grew Too Strong",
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

export default function TwoChroniclesTwentySixExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-26-explained"
      title={<>📖 2 Chronicles 26 Explained: The King Who Grew Too Strong</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A sixteen year old takes the throne, and for most of a fifty two year reign he gets almost everything right.</p>
            <p>Then, near the very end, the king who built towers and beat armies walks into a building he was never allowed to enter.</p>
            <p>
              <strong>2 Chronicles 26 explained</strong> is the reign of Uzziah, one of the longest and most successful kings
              Judah ever had, told in a shape you will recognize by now if you have followed this part of Chronicles: real
              obedience for a long stretch, real strength that God Himself builds up, and then one choice near the finish line
              that undoes what decades could not touch.
            </p>
            <p>Maybe you only know this king as the leper from the back of your Bible&apos;s maps section.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ How does a boy of sixteen end up ruling Judah for fifty two years?</li>
            <li>❓ What was Uzziah actually doing inside the temple that was so wrong?</li>
            <li>❓ Why does the leprosy appear the instant he loses his temper, not before?</li>
            <li>❓ And why does this same king show up again, four words long, at the start of the book of Isaiah?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter is really two different stories about the same man, cut cleanly by one sentence in the
              middle of it: when he was strong, his heart was lifted up.</strong>
            </p>
            <p>
              Here is the chapter in order: a reign that starts under a careful comparison to his father, decades of real
              success God credits to Himself, the engines and towers and wells that made this king famous, the moment his own
              strength turned on him, the eighty priests who stood in his way, the leprosy that broke out while he was still
              angry, and the years he spent shut out of his own temple before his son quietly took over.
            </p>
            <p>Read it as a chapter about what success does to a heart that was never tested by failure.</p>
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
            <ArticleLink href="/blog/2-chronicles-25-explained">2 Chronicles 25</ArticleLink> closed with Amaziah dead in a
            conspiracy at Lachish, a king whose own chapter had already told you his heart was never whole: real obedience on
            one question, real idolatry on another, and a battlefield defeat Chronicles traced straight back to the gods he
            brought home from Edom.
          </p>
          <p>
            📌 <strong>Amaziah&apos;s chapter asked whether a divided heart can still do right. Uzziah&apos;s chapter asks a
            harder question: can a heart that has done right for decades still go wrong once it has nothing left to prove?</strong>
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 26 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A King at Sixteen, Measured Against His Father (verses 1 to 5)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Judah does not wait for a natural handover. The people themselves install the next king.</p>
        </div>
        <VerseQuote
          text="Then all the people of Judah took Uzziah, who was sixteen years old, and made him king in the room of his father Amaziah."
          reference="2 Chronicles 26:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Uzziah is also called Azariah elsewhere in Scripture, most notably in{" "}
            <ArticleLink href="/blog/2-kings-15-explained">2 Kings 15</ArticleLink>. Kings in this era often carried two names,
            and Chronicles simply uses the one Judah remembered him by.
          </p>
        </div>
        <VerseQuote
          text="Sixteen years old was Uzziah when he began to reign, and he reigned fifty and two years in Jerusalem. His mother's name also was Jecoliah of Jerusalem."
          reference="2 Chronicles 26:3 and 4"
        />
        <VerseQuote
          text="And he did that which was right in the sight of the LORD, according to all that his father Amaziah did."
          reference="2 Chronicles 26:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Read that comparison carefully after what you already know about Amaziah.</strong> &quot;According to
            all that his father did&quot; sounds like a compliment until you remember the chapter right before this one spent
            twenty eight verses showing exactly how far short Amaziah&apos;s obedience fell. Chronicles is not promising you a
            perfect king. It is promising you a king who starts out matching an imperfect one.
          </p>
        </div>
        <VerseQuote
          text="And he sought God in the days of Zechariah, who had understanding in the visions of God: and as long as he sought the LORD, God made him to prosper."
          reference="2 Chronicles 26:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 This Zechariah is not the priest&apos;s son stoned in{" "}
            <ArticleLink href="/blog/2-chronicles-24-explained">the temple courtyard a few chapters earlier</ArticleLink>.
            That man died under Joash. This is a different adviser, given no father&apos;s name, whose only description is
            that he understood the visions of God. The verse does the same work &quot;all the days of Jehoiada&quot; did for
            Joash: it ties Uzziah&apos;s good years to a godly voice standing near him, and quietly sets up what happens once
            that condition changes.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Marvellously Helped, Till He Was Strong (verses 6 to 15)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Ten verses record one long run of success, and Chronicles keeps naming who is actually behind it.</p>
        </div>
        <VerseQuote
          text="And he went forth and warred against the Philistines, and brake down the wall of Gath, and the wall of Jabneh, and the wall of Ashdod, and built cities about Ashdod, and among the Philistines."
          reference="2 Chronicles 26:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Tearing down the walls of three Philistine cities and then building Judean cities on that same ground is not a
            raid. It is a long term change of who controls that stretch of coast, the kind of project that takes years, not a
            single campaign season.
          </p>
        </div>
        <VerseQuote
          text="And the Ammonites gave gifts to Uzziah: and his name spread abroad even to the entering in of Egypt; for he strengthened himself exceedingly."
          reference="2 Chronicles 26:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 Verses 7 and 8 have already credited God directly for the military success, then this verse adds that Uzziah
            &quot;strengthened himself exceedingly.&quot; Both things are true in the same breath: God is the reason Uzziah
            grows strong, and Uzziah is the one doing the growing. Watch which half of that sentence Uzziah ends up
            remembering.
          </p>
          <p>
            The rest of the section reads almost like an inventory. Towers at the city gates. Wells dug in the desert for his
            cattle. Farmland worked in the mountains, because, verse 10 says plainly, he loved the soil. An army of three
            hundred and seven thousand five hundred men, armed with shields, spears, helmets, and the newest thing in the
            whole list.
          </p>
        </div>
        <VerseQuote
          text="And he made in Jerusalem engines, invented by cunning men, to be on the towers and upon the bulwarks, to shoot arrows and great stones withal. And his name spread far abroad; for he was marvellously helped, till he was strong."
          reference="2 Chronicles 26:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Siege engines on the city walls, designed by engineers rather than inherited from an earlier generation, put
            Uzziah ahead of most of his neighbors militarily. Notice the order of the last sentence again:{" "}
            <strong>marvellously helped, till he was strong.</strong> The help came first. The strength is the result of it,
            not the source of it. The next verse is about to test whether Uzziah still remembers which is which.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. The Turn, in a Single Verse (verse 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Fifteen verses of building lead to one sentence that undoes the direction of the whole chapter.</p>
        </div>
        <VerseQuote
          text="But when he was strong, his heart was lifted up to his destruction: for he transgressed against the LORD his God, and went into the temple of the LORD to burn incense upon the altar of incense."
          reference="2 Chronicles 26:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;When he was strong&quot; is not an excuse Chronicles offers for Uzziah. It is the diagnosis.</strong>{" "}
            Every success in the section before this one, the walls torn down, the towers raised, the engines invented, was
            real and was credited to God. This verse says the very thing that was supposed to keep Uzziah dependent on God
            became the thing that convinced him he no longer needed anyone&apos;s permission, including God&apos;s own law.
          </p>
          <p>
            ⚠️ Burning incense was not a small ritual detail to get slightly wrong. It was a job the LORD had reserved,
            centuries earlier, for one family alone. Uzziah did not stumble into this. He walked into the temple to do it
            himself.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Eighty Priests Stand in the Way of a King (verses 17 and 18)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>No one in Jerusalem simply lets this happen. A named priest leads a group straight toward the one man who could have them executed for stopping him.</p>
        </div>
        <VerseQuote
          text="And Azariah the priest went in after him, and with him fourscore priests of the LORD, that were valiant men:"
          reference="2 Chronicles 26:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Chronicles calls this second Azariah, this one a priest rather than the king himself, and his eighty companions
            &quot;valiant men.&quot; That word is usually reserved for soldiers in Chronicles. Walking into a sanctuary to
            correct a reigning king takes a kind of courage the writer wants you to notice.
          </p>
        </div>
        <VerseQuote
          text="And they withstood Uzziah the king, and said unto him, It appertaineth not unto thee, Uzziah, to burn incense unto the LORD, but to the priests the sons of Aaron, that are consecrated to burn incense: go out of the sanctuary; for thou hast trespassed; neither shall it be for thine honour from the LORD God."
          reference="2 Chronicles 26:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The priests do not argue that Uzziah is unworthy as a man. They argue that he is the wrong family.</strong>{" "}
            Burning incense belonged only to the sons of Aaron, a line laid down back in{" "}
            <ArticleLink href="/blog/leviticus-10-explained">the warning after Nadab and Abihu offered fire the LORD never asked for</ArticleLink>{" "}
            and defended again when{" "}
            <ArticleLink href="/blog/numbers-16-explained">Korah tried to claim the priesthood for men outside that family</ArticleLink>.
            A crown did not make Uzziah a priest, no matter how many walls he had built or how large his army had grown.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Leprosy in the House of the LORD (verses 19 and 20)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Uzziah does not repent on the spot. He gets angry, and the judgment arrives before he can finish being angry.</p>
        </div>
        <VerseQuote
          text="Then Uzziah was wroth, and had a censer in his hand to burn incense: and while he was wroth with the priests, the leprosy even rose up in his forehead before the priests in the house of the LORD, from beside the incense altar."
          reference="2 Chronicles 26:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>The censer never leaves his hand. The rebuke never gets answered. The leprosy simply appears, in the
            exact place the sin was happening.</strong> Nothing is delayed here. No prophet is sent first with a separate
            warning, the way one was sent to Amaziah before his own downfall one chapter earlier. The eighty
            priests standing in front of him were already the warning, delivered in person, and Uzziah&apos;s answer to it was
            anger, not retreat.
          </p>
        </div>
        <VerseQuote
          text="And Azariah the chief priest, and all the priests, looked upon him, and, behold, he was leprous in his forehead, and they thrust him out from thence; yea, himself hasted also to go out, because the LORD had smitten him."
          reference="2 Chronicles 26:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Once the priests see it, Uzziah does not need to be dragged anywhere. He hurries out on his own, because he now
            understands exactly what everyone else in the room has just seen. The man who walked in to prove he could stand
            where only a priest may stand leaves faster than anyone pushes him.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. A King Living Outside His Own Palace (verse 21)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>One verse covers what has to be years of Uzziah&apos;s life, and it is almost entirely about what he is kept away from.</p>
        </div>
        <VerseQuote
          text="And Uzziah the king was a leper unto the day of his death, and dwelt in a several house, being a leper; for he was cut off from the house of the LORD: and Jotham his son was over the king's house, judging the people of the land."
          reference="2 Chronicles 26:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;Cut off from the house of the LORD&quot; is the exact opposite of everything verse 5 described.</strong>{" "}
            Uzziah&apos;s best years were defined by seeking God. His last years are defined by being physically barred from
            the one building where he tried to force his way further in than he was allowed. Jotham runs the kingdom in the
            meantime, a quiet handover that reads almost like an afterthought next to everything that caused it.
          </p>
          <p>
            👀 The law that separated lepers from ordinary life had been on the books for centuries by this point, the same
            law that later governed{" "}
            <ArticleLink href="/blog/2-kings-5-explained">Naaman&apos;s healing from leprosy in 2 Kings 5</ArticleLink>. Uzziah
            is not treated as a special case because he is king. The same rule that would apply to anyone else applies to him.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. A Reign Isaiah Wrote Down, A Burial That Remembers the Leprosy (verses 22 and 23)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes the way most of these reigns do, but with one detail that points far outside Chronicles itself.</p>
        </div>
        <VerseQuote
          text="Now the rest of the acts of Uzziah, first and last, did Isaiah the prophet, the son of Amoz, write."
          reference="2 Chronicles 26:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 This is the same Isaiah whose own book opens by naming Uzziah among the kings he served under, and whose famous
            temple vision is dated to the exact year Uzziah died. A king who spent his final years barred from the temple is
            succeeded, in the history of Judah, by a prophet whose ministry is marked by the year that same king&apos;s reign
            finally ended.
          </p>
        </div>
        <VerseQuote
          text="So Uzziah slept with his fathers, and they buried him with his fathers in the field of the burial which belonged to the kings; for they said, He is a leper: and Jotham his son reigned in his stead."
          reference="2 Chronicles 26:23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice exactly where he is buried, and exactly why.</strong> Not inside the royal tombs themselves, but
            in a field attached to them, because, the text says plainly, he is a leper. Fifty two years of real building and
            real victories end with a burial note that is really about one afternoon in the temple, not about everything else
            he accomplished.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 26 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why would a king who had followed God for decades suddenly try to take over a priest&apos;s job near the
            end of his reign?</strong> What the text says: verse 16 names the cause directly, that his heart was lifted up
            once he was strong, immediately after ten verses listing one success after another. How this is read: Chronicles
            is not describing a sudden personality change. It is describing what a long run of unbroken success can quietly do
            to a man who has never had his limits tested by failure. The same pattern Moses warned Israel about generations
            earlier, that plenty can make a people forget who gave it to them, is exactly what Deuteronomy 8 describes,
            centuries before Uzziah was ever born.
          </p>
          <p>
            <strong>Is the Zechariah in verse 5 the same man as the priest&apos;s son stoned to death in 2 Chronicles
            24?</strong> What the text says: verse 5 gives this Zechariah no father&apos;s name and only one description,
            that he understood the visions of God, while Jehoiada&apos;s son Zechariah was already
            stoned in the temple courtyard under King Joash, a full generation before Uzziah took the throne. How this is
            read: the timeline alone rules out any connection. Chronicles simply reuses a common name for an otherwise
            unknown adviser, and readers who assume it is the same man end up confusing two very different stories.
          </p>
          <p>
            <strong>Why does 2 Kings 15 tell Uzziah&apos;s whole reign in about five verses, with no temple scene at
            all?</strong> What the text says: 2 Kings 15 gives his age, his length of reign, a
            general statement that he did right, a note that the high places were never removed, and then simply says the
            LORD struck him with leprosy, with no mention of incense, priests, or anger. How this is read: both accounts
            agree completely that he became a leper and that Jotham ran the kingdom afterward. Kings, tracking the political
            record of both thrones in a single sweeping survey, states the result. Chronicles, written to show a nation why
            its kings succeeded or failed, keeps the scene that explains it: a mighty priesthood standing its ground against
            a king who had grown too strong to think the law still applied to him.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 26
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 26:5</h3>
        <VerseQuote
          text="And he sought God in the days of Zechariah, who had understanding in the visions of God: and as long as he sought the LORD, God made him to prosper."
          reference="2 Chronicles 26:5"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that explains every success in the first half of the chapter, and quietly warns you that it comes with a
          condition attached.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 26:15</h3>
        <VerseQuote
          text="And he made in Jerusalem engines, invented by cunning men, to be on the towers and upon the bulwarks, to shoot arrows and great stones withal. And his name spread far abroad; for he was marvellously helped, till he was strong."
          reference="2 Chronicles 26:15"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Strength credited to God&apos;s own help, in the very last sentence before that strength becomes the problem.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 26:16</h3>
        <VerseQuote
          text="But when he was strong, his heart was lifted up to his destruction: for he transgressed against the LORD his God, and went into the temple of the LORD to burn incense upon the altar of incense."
          reference="2 Chronicles 26:16"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The hinge of the whole chapter, naming strength itself as the opening that pride walked through.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 26:18</h3>
        <VerseQuote
          text="And they withstood Uzziah the king, and said unto him, It appertaineth not unto thee, Uzziah, to burn incense unto the LORD, but to the priests the sons of Aaron, that are consecrated to burn incense: go out of the sanctuary; for thou hast trespassed; neither shall it be for thine honour from the LORD God."
          reference="2 Chronicles 26:18"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Eighty priests telling a king to his face that his crown does not override what God already decided about who may
          stand where.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 26:21</h3>
        <VerseQuote
          text="And Uzziah the king was a leper unto the day of his death, and dwelt in a several house, being a leper; for he was cut off from the house of the LORD: and Jotham his son was over the king's house, judging the people of the land."
          reference="2 Chronicles 26:21"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The exact reversal of verse 5, a king who once sought the LORD now permanently cut off from the house where he is
          sought.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 26
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 26 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Uzziah becomes king of Judah at sixteen, reigns fifty two years with real military and economic success, then tries
          to burn incense in the temple, a job reserved for priests alone. He becomes a leper on the spot and spends the rest
          of his life cut off from the temple while his son Jotham governs in his place.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Uzziah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Uzziah was king of Judah for fifty two years, one of the longest reigns of any king in the Bible. He succeeded his
          father Amaziah, rebuilt Judah&apos;s military and farmland, and is remembered both for that long success and for the
          leprosy that ended it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why is Uzziah also called Azariah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Kings of this era sometimes carried two names. 2 Chronicles calls him Uzziah throughout, while 2 Kings 15 calls him
          Azariah. Both names refer to the same king and the same reign.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Uzziah go into the temple to burn incense?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text never explains his exact reasoning, only that verse 16 ties the act directly to his heart being lifted up
          once he had grown strong. After decades of success in nearly everything else, he appears to have decided the law
          restricting incense to priests no longer applied to him.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why could only priests burn incense?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 18 says the job belonged only to the sons of Aaron, consecrated for that purpose. The restriction went back
          centuries, enforced earlier in Israel&apos;s history after Nadab and Abihu offered fire God never commanded and
          again when Korah tried to claim priestly duties for men outside that family.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How did Uzziah get leprosy?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 19 says it rose up on his forehead while he was still angry at the priests who had just confronted him,
          censer still in his hand, in the exact spot beside the incense altar where he was committing the offense. The text
          presents it as immediate divine judgment, not a natural illness he happened to catch.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was the Zechariah in verse 5 the priest&apos;s son killed in 2 Chronicles 24?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. That Zechariah, Jehoiada&apos;s son, was stoned a full generation earlier under King Joash. The Zechariah in
          verse 5 is a different, otherwise unknown adviser who shares the same common name.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does Isaiah mention Uzziah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 22 says Isaiah the prophet recorded the rest of Uzziah&apos;s acts. Isaiah&apos;s own book opens by naming
          Uzziah among the kings he served under, and dates his famous temple vision to the year Uzziah died.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was Uzziah not buried in the royal tombs?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 23 says he was buried in a field belonging to the kings rather than inside the tombs themselves, because he
          was a leper. Even in death, the same law that separated lepers from ordinary life among the people kept him apart
          from where the other kings were laid.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happened to Judah after Uzziah&apos;s leprosy?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 21 says his son Jotham took charge over the king&apos;s house and governed the people while Uzziah lived out
          his remaining years isolated as a leper. Jotham formally became king once Uzziah died, continuing the same line of
          David&apos;s descendants.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 26 is not a story about a bad king. It may be a harder story than that, about a genuinely good one.</p>
          <p>
            📌 <strong>Strength that comes from God can still be mistaken for strength that belongs to you.</strong> Uzziah&apos;s
            towers, wells, and army were all credited to the LORD&apos;s help, right up until he forgot who had been helping
            him.
          </p>
          <p>
            📌 <strong>A boundary does not stop applying just because you have grown powerful enough to walk past it.</strong>{" "}
            Eighty priests risked a king&apos;s anger to say so to his face, and the leprosy backed up every word of it before
            he even left the room.
          </p>
          <p>
            📌 <strong>What you are cut off from can outlast what you built.</strong> Fifty two years of real
            accomplishment end with one verse about a building Uzziah was no longer allowed inside.
          </p>
          <p>You probably are not about to walk into a sanctuary to do a job that was never given to you.</p>
          <p>So here is your one next step.</p>
          <p>
            Take an honest look at whatever season of your life has gone the longest without a real setback, and ask whether
            you still remember, as clearly as you did at the start, where that strength actually came from.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
