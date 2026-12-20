import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-24-explained", {
  title: "2 Chronicles 24 Explained: The King Who Forgot Who Saved Him",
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

export default function TwoChroniclesTwentyFourExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-24-explained"
      title={<>📖 2 Chronicles 24 Explained: The King Who Forgot Who Saved Him</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>The boy who was hidden in the temple grows up to rebuild it with his own hands.</p>
            <p>Then the man who saved his life dies, and everything this king spent decades building comes apart in a single year.</p>
            <p>
              <strong>2 Chronicles 24 explained</strong> is Joash&apos;s whole reign in one chapter: forty years long,
              split almost exactly in half by the death of one priest. While Jehoiada lives, Joash restores the house
              of the LORD. The moment Jehoiada is gone, Joash listens to new voices, lets the temple fall back into
              neglect, and ends the chapter by ordering the death of the very man&apos;s son who once hid him from a
              murderous grandmother.
            </p>
            <p>Maybe you have only ever heard the first half of this story, the temple repair with the famous chest by the gate.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why did it take a direct order from the king to get the Levites moving on the temple repair?</li>
            <li>❓ What changed in Joash the moment Jehoiada died?</li>
            <li>❓ Why would a king kill the son of the man who crowned him and saved his life?</li>
            <li>❓ And why does a small Syrian raiding party suddenly defeat all of Judah&apos;s army?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter is not really about a building getting repaired. It is about what happens to a
              man&apos;s faith once the person who carried it for him is no longer standing beside him.</strong>
            </p>
            <p>
              Here is the chapter in order: the repair Joash demands when the Levites drag their feet, the chest at
              the gate that finally gets the money moving, Jehoiada&apos;s honored death at a hundred and thirty, the
              turn toward idols the moment he is in the ground, the prophecy and stoning of Zechariah in the temple
              courtyard, and the invasion and assassination that close out Joash&apos;s own life within the year.
            </p>
            <p>Read it slowly. It is one of the clearest warnings in the Old Testament about borrowed faith.</p>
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
            <ArticleLink href="/blog/2-chronicles-23-explained">2 Chronicles 23</ArticleLink> ended with the city
            quiet after six dangerous years. Jehoiada the priest had secretly raised Joash, the one surviving heir of
            David&apos;s line, crowned him at seven years old, had Athaliah the usurper put to death outside the
            temple, torn down the house of Baal, and restored ordinary worship exactly the way David had originally
            set it up.
          </p>
          <p>
            📌 <strong>Chapter 23 was about getting the right king onto the right throne. Chapter 24 is about what
            that king does with the rest of his life once the man who put him there is no longer around.</strong>
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 24 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Forty Years, and a Reign Hung on One Phrase (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens by stating exactly how long Joash reigns, then quietly qualifying how good that reign actually was.</p>
        </div>
        <VerseQuote
          text="Joash was seven years old when he began to reign, and he reigned forty years in Jerusalem. His mother's name also was Zibiah of Beersheba."
          reference="2 Chronicles 24:1"
        />
        <VerseQuote
          text="And Joash did that which was right in the sight of the LORD all the days of Jehoiada the priest."
          reference="2 Chronicles 24:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Read verse 2 again, and notice the condition built into it.</strong> Chronicles does not say
            Joash did right all his life. It says he did right for as long as Jehoiada was alive to shape him.
            Forty years of reign, and already in verse 2 the writer is telling you this story has a hinge in it.
          </p>
        </div>
        <VerseQuote
          text="And Jehoiada took for him two wives; and he begat sons and daughters."
          reference="2 Chronicles 24:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The man who hid Joash as an infant is still arranging his household as an adult. Jehoiada is not a
            distant figurehead in this king&apos;s life. He is raising him, advising him, and still making decisions
            for him well into Joash&apos;s grown years, the same way a guardian raises a child who lost his parents
            before he could remember them.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. A King Has to Push for What Should Already Be Done (verses 4 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Joash takes the initiative on the one project that becomes the first half of this chapter.</p>
        </div>
        <VerseQuote
          text="And it came to pass after this, that Joash was minded to repair the house of the LORD."
          reference="2 Chronicles 24:4"
        />
        <VerseQuote
          text="And he gathered together the priests and the Levites, and said to them, Go out unto the cities of Judah, and gather of all Israel money to repair the house of your God from year to year, and see that ye hasten the matter. Howbeit the Levites hastened it not."
          reference="2 Chronicles 24:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>The king gives a clear order, and the people whose entire job is serving the temple simply do
            not move on it.</strong> &quot;Hastened it not&quot; is a blunt way for Chronicles to describe its own
            priesthood. The temple Athaliah&apos;s sons had damaged and stripped sat unrepaired, and the men
            responsible for it were in no hurry.
          </p>
        </div>
        <VerseQuote
          text="And the king called for Jehoiada the chief, and said unto him, Why hast thou not required of the Levites to bring in out of Judah and out of Jerusalem the collection, according to the commandment of Moses the servant of the LORD, and of the congregation of Israel, for the tabernacle of witness?"
          reference="2 Chronicles 24:6"
        />
        <VerseQuote
          text="For the sons of Athaliah, that wicked woman, had broken up the house of God; and also all the dedicated things of the house of the LORD did they bestow upon Baalim."
          reference="2 Chronicles 24:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Verse 6 points to a collection Moses himself commanded centuries earlier, the half shekel atonement
            tax described in{" "}
            <ArticleLink href="/blog/exodus-30-explained">Exodus 30</ArticleLink>, now repurposed to fund repairs.
            Verse 7 explains exactly why the repairs are so badly needed: Athaliah&apos;s own sons had broken into
            the temple and handed its sacred items over to Baal worship. Six years of a stolen throne left damage
            that outlasted the queen herself.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A Chest at the Gate Solves What an Order Could Not (verses 8 to 14)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Instead of waiting on the Levites to go collect money, Joash changes the system entirely.</p>
        </div>
        <VerseQuote
          text="And at the king's commandment they made a chest, and set it without at the gate of the house of the LORD."
          reference="2 Chronicles 24:8"
        />
        <VerseQuote
          text="And they made a proclamation through Judah and Jerusalem, to bring in to the LORD the collection that Moses the servant of God laid upon Israel in the wilderness."
          reference="2 Chronicles 24:9"
        />
        <VerseQuote
          text="And all the princes and all the people rejoiced, and brought in, and cast into the chest, until they had made an end."
          reference="2 Chronicles 24:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice who actually gives, once the system changes. Not the Levites going door to door. The
            ordinary people, bringing it themselves, rejoicing while they do it.</strong> The problem was never that
            Judah lacked the will to fund the temple. It was that the old collection method had gone stale, and one
            visible chest at the gate, with the money in plain sight, got the whole nation moving where a command
            alone had not.
          </p>
        </div>
        <VerseQuote
          text="Now it came to pass, that at what time the chest was brought unto the king's office by the hand of the Levites, and when they saw that there was much money, the king's scribe and the high priest's officer came and emptied the chest, and took it, and carried it to his place again. Thus they did day by day, and gathered money in abundance."
          reference="2 Chronicles 24:11"
        />
        <VerseQuote
          text="And the king and Jehoiada gave it to such as did the work of the service of the house of the LORD, and hired masons and carpenters to repair the house of the LORD, and also such as wrought iron and brass to mend the house of the LORD."
          reference="2 Chronicles 24:12"
        />
        <VerseQuote
          text="So the workmen wrought, and the work was perfected by them, and they set the house of God in his state, and strengthened it."
          reference="2 Chronicles 24:13"
        />
        <VerseQuote
          text="And when they had finished it, they brought the rest of the money before the king and Jehoiada, whereof were made vessels for the house of the LORD, even vessels to minister, and to offer withal, and spoons, and vessels of gold and silver. And they offered burnt offerings in the house of the LORD continually all the days of Jehoiada."
          reference="2 Chronicles 24:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Look at what verse 14 rebuilds, piece by piece against verse 7. Athaliah&apos;s sons had broken up the
            house and given its dedicated things to Baal. This money replaces exactly that: new vessels to minister
            with, new gold and silver pieces, and burnt offerings running continually again. The repair is not only
            structural. It restores the actual worship the temple exists for.
          </p>
          <p>
            ⚠️ <strong>Notice the chapter&apos;s own timestamp, again: &quot;all the days of Jehoiada.&quot;</strong>{" "}
            The writer repeats the phrase from verse 2 almost word for word, and by now it should sound less like a
            compliment and more like a countdown.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Priest Dies at a Hundred and Thirty, Honored Like a King (verses 15 and 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Two short verses mark the exact midpoint of this chapter, and of Joash&apos;s faith.</p>
        </div>
        <VerseQuote
          text="But Jehoiada waxed old, and was full of days when he died; an hundred and thirty years old was he when he died."
          reference="2 Chronicles 24:15"
        />
        <VerseQuote
          text="And they buried him in the city of David among the kings, because he had done good in Israel, both toward God, and toward his house."
          reference="2 Chronicles 24:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>A priest, not a king, buried among the kings.</strong> Chronicles reserves that honor for the
            men who ruled Judah. Jehoiada gets it anyway, because he spent his hundred and thirty years hiding a
            royal heir, crowning him, destroying a usurper, and rebuilding true worship. The text calls this what it
            is: a life that did good toward both God and his own household.
          </p>
          <p>
            👀 This is the last entirely good moment in the chapter. Everything after verse 16 moves in the opposite
            direction.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. New Counsel, and the Temple Abandoned Again (verses 17 to 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The turn happens fast, and Chronicles does not soften how fast.</p>
        </div>
        <VerseQuote
          text="Now after the death of Jehoiada came the princes of Judah, and made obeisance to the king. Then the king hearkened unto them."
          reference="2 Chronicles 24:17"
        />
        <VerseQuote
          text="And they left the house of the LORD God of their fathers, and served groves and idols: and wrath came upon Judah and Jerusalem for this their trespass."
          reference="2 Chronicles 24:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>&quot;Made obeisance&quot; means they bowed to him, flattered him, treated him like the
            authority he had technically always been but had never really acted as while Jehoiada lived.</strong>{" "}
            For decades Joash did right because a godly man stood close enough to steer him. The moment that voice is
            gone, the very next voice to reach him gets listened to instead, and it leads him straight to the idols
            his own temple repair had just cleared out.
          </p>
        </div>
        <VerseQuote
          text="Yet he sent prophets to them, to bring them again unto the LORD; and they testified against them: but they would not give ear."
          reference="2 Chronicles 24:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 God does not abandon Judah the instant Jehoiada dies. He sends more than one prophet first, the same
            pattern Chronicles repeats across its whole history of Judah&apos;s kings: warning before judgment, every
            time. Judah simply refuses to listen, the same way the Levites had once dragged their feet on a repair
            order.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The Son of the Man Who Saved Him (verses 20 to 22)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>One of those prophets is Jehoiada&apos;s own son, and what happens to him is the chapter&apos;s hardest verse.</p>
        </div>
        <VerseQuote
          text="And the Spirit of God came upon Zechariah the son of Jehoiada the priest, which stood above the people, and said unto them, Thus saith God, Why transgress ye the commandments of the LORD, that ye cannot prosper? because ye have forsaken the LORD, he hath also forsaken you."
          reference="2 Chronicles 24:20"
        />
        <VerseQuote
          text="And they conspired against him, and stoned him with stones at the commandment of the king in the court of the house of the LORD."
          reference="2 Chronicles 24:21"
        />
        <VerseQuote
          text="Thus Joash the king remembered not the kindness which Jehoiada his father had done to him, but slew his son. And when he died, he said, The LORD look upon it, and require it."
          reference="2 Chronicles 24:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Read who gives the order. &quot;At the commandment of the king&quot; is Joash himself, the
            boy Jehoiada&apos;s own household hid from Athaliah&apos;s sword and raised to be king.</strong> Zechariah
            is not a stranger making trouble. He is Jehoiada&apos;s own son, speaking the same message his father
            spent a lifetime living out, and Joash has him stoned to death inside the very courts his father spent
            decades restoring.
          </p>
          <p>
            📌 <strong>Verse 22 names exactly what is lost here: not just a prophet&apos;s life, but kindness.</strong>{" "}
            &quot;Remembered not the kindness&quot; is the writer&apos;s own verdict. Everything Jehoiada did,
            hiding Joash as an infant, crowning him, raising his children, rebuilding his temple, gets forgotten in
            the space of one bad year.
          </p>
          <p>
            💡 Zechariah&apos;s dying words are not a curse. &quot;The LORD look upon it, and require it&quot; hands
            the injustice to God rather than taking revenge himself, the same posture later martyrs in Scripture
            take toward their own deaths.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. A Small Army, a Great Defeat, and a King Killed in His Own Bed (verses 23 to 27)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter does not wait long to show what Zechariah&apos;s last request actually looks like, answered.</p>
        </div>
        <VerseQuote
          text="And it came to pass at the end of the year, that the host of Syria came up against him: and they came to Judah and Jerusalem, and destroyed all the princes of the people from among the people, and sent all the spoil of them unto the king of Damascus."
          reference="2 Chronicles 24:23"
        />
        <VerseQuote
          text="For the army of the Syrians came with a small company of men, and the LORD delivered a very great host into their hand, because they had forsaken the LORD God of their fathers. So they executed judgment against Joash."
          reference="2 Chronicles 24:24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Chronicles makes a point of the mismatch. A small Syrian raiding party beats all of
            Judah&apos;s army, and the writer gives the reason directly: because they had forsaken the LORD.</strong>{" "}
            This is the same theology that decided{" "}
            <ArticleLink href="/blog/2-chronicles-20-explained">
              Jehoshaphat&apos;s battle against overwhelming odds
            </ArticleLink>{" "}
            a few chapters earlier, just running in the opposite direction. Numbers were never really what decided
            Judah&apos;s battles.
          </p>
        </div>
        <VerseQuote
          text="And when they were departed from him, (for they left him in great diseases,) his own servants conspired against him for the blood of the sons of Jehoiada the priest, and slew him on his bed, and he died: and they buried him in the city of David, but they buried him not in the sepulchres of the kings."
          reference="2 Chronicles 24:25"
        />
        <VerseQuote
          text="And these are they that conspired against him; Zabad the son of Shimeath an Ammonitess, and Jehozabad the son of Shimrith a Moabitess."
          reference="2 Chronicles 24:26"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Compare this burial to Jehoiada&apos;s in verse 16.</strong> The priest, not a king, was
            buried among the kings for the good he had done. Joash, an actual king, is buried in the city of David
            but specifically left out of the kings&apos; own tombs. Chronicles spells out exactly why his own men
            killed him: for the blood of Jehoiada&apos;s sons, plural, suggesting Zechariah may not even have been
            the only one who paid for the king&apos;s turn away from God.
          </p>
        </div>
        <VerseQuote
          text="Now concerning his sons, and the greatness of the burdens laid upon him, and the repairing of the house of God, behold, they are written in the story of the book of the kings. And Amaziah his son reigned in his stead."
          reference="2 Chronicles 24:27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Even the chapter&apos;s closing summary puts &quot;the repairing of the house of God&quot; right next
            to &quot;the burdens laid upon him,&quot; one short phrase holding both halves of this reign together:
            the good he built, and the weight of everything he let fall apart once the man who taught him to build
            it was gone.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 24 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Is the Zechariah stoned here the same &quot;Zacharias son of Barachias&quot; Jesus names in
            Matthew 23:35?</strong> What the text says: 2 Chronicles 24:20 to 22 names the victim Zechariah, son of
            Jehoiada the priest, killed in the court of the house of the LORD. Matthew&apos;s Gospel has Jesus speak
            of &quot;Zacharias son of Barachias,&quot; killed &quot;between the temple and the altar,&quot; in a list
            that spans &quot;from the blood of righteous Abel&quot; onward. How this is read: many readers take these
            as the same man, since 2 Chronicles stood as the last book in the Hebrew Bible&apos;s own ordering, which
            would make Jesus describing the full span of the Hebrew Scriptures, from its first murder to its last
            recorded one, and &quot;between the temple and the altar&quot; matches &quot;in the court of the house of
            the LORD&quot; closely enough to fit. Others point out that the name given is Barachias, not Jehoiada,
            and that a different Zechariah, son of Berechiah, was a true prophet active generations later. Both
            views remain live among careful readers, and Scripture itself does not resolve which Zechariah Jesus had
            in view with full certainty.
          </p>
          <p>
            <strong>How can a &quot;small company&quot; of Syrians defeat &quot;all of Judah&apos;s army&quot; in
            verse 24?</strong> What the text says: the Syrian force is explicitly called small, yet Judah&apos;s
            princes and much of its army are destroyed, with the spoil carried off to Damascus. How this is read:
            Chronicles states its own reason in the same verse, that Judah had forsaken the LORD, so the LORD
            delivered the greater force into the smaller one&apos;s hand. The chapter is not claiming Syria had
            superior tactics or weapons. It is making the same claim Chronicles makes repeatedly across its whole
            history of Judah&apos;s kings: battles are decided by faithfulness to God at least as much as by the size
            of an army.
          </p>
          <p>
            <strong>Why does 2 Kings 12 tell the same reign without mentioning Zechariah&apos;s death at all?</strong>{" "}
            What the text says: 2 Kings 12 covers Joash&apos;s temple repair, the same chest arrangement, and his
            death at his own servants&apos; hands, but never names Zechariah or the idolatry that followed Jehoiada&apos;s
            death. How this is read: the two books do not contradict each other on a single fact; Kings simply leaves
            out an episode Chronicles includes. Kings, written as political history, tracks the throne and foreign
            relations, including the tribute Joash later pays Hazael of Syria. Chronicles, written to teach a nation
            rebuilding its worship after exile, cares more about why the temple mattered and what happened when a
            king turned from it, so it keeps the one episode Kings leaves out.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 24
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 24:2</h3>
        <VerseQuote
          text="And Joash did that which was right in the sight of the LORD all the days of Jehoiada the priest."
          reference="2 Chronicles 24:2"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that sets up the whole chapter, a conditional sentence hiding in plain sight long before the
          condition itself ever runs out.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 24:16</h3>
        <VerseQuote
          text="And they buried him in the city of David among the kings, because he had done good in Israel, both toward God, and toward his house."
          reference="2 Chronicles 24:16"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A priest honored like royalty, the clearest measure the chapter gives of how much one faithful life was
          worth to the nation around him.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 24:22</h3>
        <VerseQuote
          text="Thus Joash the king remembered not the kindness which Jehoiada his father had done to him, but slew his son. And when he died, he said, The LORD look upon it, and require it."
          reference="2 Chronicles 24:22"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The chapter&apos;s own verdict on Joash, spoken in the same breath as a dying man&apos;s request that God
          himself settle the account.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 24:24</h3>
        <VerseQuote
          text="For the army of the Syrians came with a small company of men, and the LORD delivered a very great host into their hand, because they had forsaken the LORD God of their fathers. So they executed judgment against Joash."
          reference="2 Chronicles 24:24"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Chronicles stating its own math plainly: a small army and a forsaken God add up to a defeat no battlefield
          strategy could explain.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 24:25</h3>
        <VerseQuote
          text="And when they were departed from him, (for they left him in great diseases,) his own servants conspired against him for the blood of the sons of Jehoiada the priest, and slew him on his bed, and he died: and they buried him in the city of David, but they buried him not in the sepulchres of the kings."
          reference="2 Chronicles 24:25"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king who once owed his own life to Jehoiada&apos;s house is removed from it the same way he removed
          Jehoiada&apos;s son, and buried as proof the record still remembered the difference.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 24
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 24 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Joash reigns forty years in Jerusalem, repairing the temple while Jehoiada the priest guides him, but turns
          to idols and has Jehoiada&apos;s own son Zechariah stoned after the priest dies. The chapter ends with a
          Syrian invasion and Joash&apos;s assassination by his own servants within the year.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did the Levites not collect the temple repair money right away?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 5 says plainly that the Levites did not hasten the matter after the king first ordered the
          collection. The text never explains their reluctance, only that Joash had to call Jehoiada in personally
          and then change the whole system, setting a public chest at the gate instead of relying on the Levites to
          gather it city by city.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Zechariah the son of Jehoiada?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He was the son of the priest who had saved Joash&apos;s life as an infant and later crowned him king.
          Verse 20 says the Spirit of God came on him and he confronted Judah publicly for forsaking the LORD, which
          led directly to his death by stoning on the king&apos;s own order.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Joash have Zechariah killed?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text does not record Joash&apos;s reasoning, only that the princes of Judah had already won his ear
          after Jehoiada died, and that Zechariah&apos;s message accused the nation, and by extension the king, of
          abandoning the LORD. Verse 22 calls it a forgetting of the kindness Jehoiada had shown him.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What were Zechariah&apos;s last words?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 22 records him saying, as he died, &quot;The LORD look upon it, and require it.&quot; Rather than
          cursing his killers himself, he leaves the injustice for God to judge.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is this the same Zechariah Jesus mentions in Matthew 23:35?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Many readers think so, since the murder location and the span of history Jesus describes both fit this
          account closely. Others note Matthew names the victim&apos;s father as Barachias rather than Jehoiada, so
          the identification, while widely held, is not stated with certainty in the text itself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Judah lose to a small Syrian force?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 24 states the reason directly: Judah had forsaken the LORD God of their fathers, so a small Syrian
          company defeated a much larger host. Chronicles treats this as judgment, not a failure of military
          strategy.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was Joash not buried with the other kings?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 25 says he was buried in the city of David but specifically not in the sepulchres of the kings,
          immediately after naming his own servants&apos; motive as revenge for Jehoiada&apos;s sons. The burial
          itself records the nation&apos;s final judgment on how his reign ended.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does 2 Chronicles 24 differ from 2 Kings 12?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Both describe the temple repair and Joash&apos;s death at his servants&apos; hands, but 2 Kings 12 leaves
          out Zechariah&apos;s death and the idolatry that led to it entirely, while adding that Joash paid tribute
          to Hazael of Syria to spare Jerusalem. The accounts do not conflict; Chronicles simply keeps an episode
          Kings omits.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How old was Jehoiada when he died?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 15 gives his age as a hundred and thirty years, calling him old and full of days. Scripture records
          few lifespans that long after the patriarchs, underlining how long his influence had already shaped
          Joash&apos;s reign before it ended.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 24 is one chapter, but it is really two reigns wearing the same king&apos;s name.</p>
          <p>
            📌 <strong>&quot;All the days of Jehoiada&quot; is a warning disguised as a compliment.</strong> A faith
            that depends entirely on someone else standing next to you is not yet your own, and this chapter shows
            exactly what happens the day that person is gone.
          </p>
          <p>
            📌 <strong>Kindness can be forgotten faster than it was ever shown.</strong> Jehoiada spent a lifetime
            saving and raising Joash. Joash spent one bad year undoing the honor owed to that whole lifetime.
          </p>
          <p>
            📌 <strong>God sends warning before judgment, every time, and still lets people refuse it.</strong> The
            prophets in verse 19, and Zechariah himself in verse 20, were not ambushes. They were last chances Judah
            chose not to take.
          </p>
          <p>You are probably not surrounded by princes flattering you into forsaking God this week.</p>
          <p>So here is your one next step.</p>
          <p>
            Ask whose faith you have been leaning on instead of building your own, and start today putting down roots
            that will still hold once that person is no longer standing next to you.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
