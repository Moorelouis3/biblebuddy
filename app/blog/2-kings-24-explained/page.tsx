import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-kings-24-explained", {
  title: "2 Kings 24 Explained: Jehoiakim's Revolt and Jehoiachin's Exile",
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

export default function TwoKingsTwentyFourExplainedPage() {
  return (
    <BlogPostShell
      slug="2-kings-24-explained"
      title={<>📖 2 Kings 24 Explained: Jehoiakim&apos;s Revolt and Jehoiachin&apos;s Exile</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Three kings. Twenty verses. One empire swallowing another in front of everyone&apos;s eyes.</p>
            <p>By the end of this chapter, Judah no longer picks its own king. Babylon does.</p>
            <p>
              <strong>2 Kings 24 explained</strong> is the chapter where Josiah&apos;s reform, the
              covenant, the Passover, all of it, meets a verdict that was already fixed back in{" "}
              <ArticleLink href="/blog/2-kings-21-explained">2 Kings 21</ArticleLink>. Jehoiakim
              rebels against Babylon and pays with his kingdom. His son Jehoiachin reigns three
              months and loses everything the temple ever held. His uncle Zedekiah takes the
              throne under a new name he never asked for, and the chapter ends with him making the
              one choice that will finish what this book has been building toward for chapters.
            </p>
            <p>Maybe you have watched consequences arrive for something you were not even the one who started.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does this chapter blame a king who had already been dead for decades?</li>
            <li>❓ Who was Jehoiachin, and why does one eighteen year old&apos;s three month reign matter this much?</li>
            <li>❓ Why does Babylon rename Judah&apos;s king the same way Egypt just did two chapters ago?</li>
            <li>❓ And how can Scripture say the LORD was behind a rebellion that leads straight to judgment?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter is the hinge between a nation that still had a king of its
              own choosing and a nation that no longer does.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: Jehoiakim&apos;s revolt and
              the reason this book gives for it, the quiet end of Egypt&apos;s power on the world
              stage, Jehoiachin&apos;s brief reign, the siege and surrender that strip the temple
              bare, the deportation that empties Jerusalem of everyone who could lead it, and the
              installation of a king named Zedekiah whose own choice closes the chapter.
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
            <ArticleLink href="/blog/2-kings-23-explained">2 Kings 23</ArticleLink> closed on the
            fastest reversal this book has shown. Josiah, its most faithful king, died at Megiddo
            in a war that was never his to fight, and Judah crowned two of his sons in quick
            succession. Jehoahaz lasted three months before Egypt removed him and installed his
            brother Eliakim instead, renaming him Jehoiakim. That chapter ended with the same flat
            verdict repeated for both brothers: evil in the sight of the LORD, just like the
            fathers before them. 2 Kings 24 picks up with Jehoiakim already on the throne, Egypt
            still the dominant power over Judah, and a new empire rising in the east that neither
            Jehoiakim nor anyone else in Jerusalem had reckoned with yet.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Kings 24 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Jehoiakim&apos;s Revolt, and a Judgment Already Decided (verses 1 to 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with a new name Judah has never had to answer to before.</p>
        </div>
        <VerseQuote
          text="In his days Nebuchadnezzar king of Babylon came up, and Jehoiakim became his servant three years: then he turned and rebelled against him."
          reference="2 Kings 24:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Three years of submission, then a revolt the text records in nine plain words. No
            speech, no stated reason, no warning from a prophet first. Jehoiakim simply stops
            paying what he owes a king strong enough to make Egypt itself answer to him.
          </p>
        </div>
        <VerseQuote
          text="And the LORD sent against him bands of the Chaldees, and bands of the Syrians, and bands of the Moabites, and bands of the children of Ammon, and sent them against Judah to destroy it, according to the word of the LORD, which he spake by his servants the prophets."
          reference="2 Kings 24:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Four different raiding peoples, named one after another, and the verse credits the
            LORD with sending every one of them. Jehoiakim thought he was only dealing with
            Babylon. Scripture says he was dealing with a judgment that had already been announced
            by more than one prophet before this chapter ever opened.
          </p>
          <p>Then comes the reason, and it reaches back further than Jehoiakim&apos;s own lifetime.</p>
        </div>
        <VerseQuote
          text="Surely at the commandment of the LORD came this upon Judah, to remove them out of his sight, for the sins of Manasseh, according to all that he did; And also for the innocent blood that he shed: for he filled Jerusalem with innocent blood; which the LORD would not pardon."
          reference="2 Kings 24:3 and 4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Manasseh was dead for decades by this point.</strong> Two kings, Josiah and
            Jehoiakim, had reigned since him, and Josiah had torn down every altar Manasseh ever
            built. None of that reform erases the debt verse 4 names: innocent blood Manasseh
            spilled, including his own son offered to{" "}
            <ArticleLink href="/blog/2-kings-21-explained">
              a pagan god in the valley Josiah later ruined on purpose
            </ArticleLink>
            . A nation carries what its leaders did long after the leaders themselves are gone.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The End of Jehoiakim, and the End of Egypt&apos;s Reach (verses 5 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jehoiakim&apos;s death gets one of the shortest send offs any king in this book receives.</p>
        </div>
        <VerseQuote
          text="Now the rest of the acts of Jehoiakim, and all that he did, are they not written in the book of the chronicles of the kings of Judah? So Jehoiakim slept with his fathers: and Jehoiachin his son reigned in his stead."
          reference="2 Kings 24:5 and 6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 No burial notice, no mention of where he was laid to rest, unlike almost every king
            before him in this book. The silence itself is a verdict on a reign that started under
            a foreign king&apos;s hand and ended in a revolt that brought exactly what the
            prophets had already warned about.
          </p>
        </div>
        <VerseQuote
          text="And the king of Egypt came not again any more out of his land: for the king of Babylon had taken from the river of Egypt unto the river Euphrates all that pertained to the king of Egypt."
          reference="2 Kings 24:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 One sentence quietly ends an era. Egypt had controlled Judah&apos;s throne just two
            chapters ago, deciding who would reign and even changing a king&apos;s name. That power
            is gone now, pushed back inside its own borders. Whatever happens next in Jerusalem,
            Egypt will not be the one deciding it anymore.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Jehoiachin: Eighteen Years Old, Three Months on the Throne (verses 8 and 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jehoiakim&apos;s son inherits a throne that is already standing on borrowed time.</p>
        </div>
        <VerseQuote
          text="Jehoiachin was eighteen years old when he began to reign, and he reigned in Jerusalem three months. And his mother's name was Nehushta, the daughter of Elnathan of Jerusalem."
          reference="2 Kings 24:8"
        />
        <VerseQuote
          text="And he did that which was evil in the sight of the LORD, according to all that his father had done."
          reference="2 Kings 24:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Three months is barely long enough to be tested, and the verdict is already
            the same one given to his father.</strong> Jehoiachin never gets the chance this book
            gave Josiah, years to grow into the throne and choose a different direction. The empire
            closing in on Jerusalem does not wait for a young king to find his footing.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Siege, the Surrender, and the Temple Stripped Bare (verses 10 to 14)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Babylon does not send raiding bands this time. The king comes himself.</p>
        </div>
        <VerseQuote
          text="At that time the servants of Nebuchadnezzar king of Babylon came up against Jerusalem, and the city was besieged."
          reference="2 Kings 24:10"
        />
        <VerseQuote
          text="And Jehoiachin the king of Judah went out to the king of Babylon, he, and his mother, and his servants, and his princes, and his officers: and the king of Babylon took him in the eighth year of his reign."
          reference="2 Kings 24:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Jehoiachin walks out to Nebuchadnezzar rather than wait inside the walls for a
            battle. Surrender, not combat, ends his three months. His entire household, mother
            included, goes out with him, a king with nothing left to defend behind those gates.
          </p>
        </div>
        <VerseQuote
          text="And he carried out thence all the treasures of the house of the LORD, and the treasures of the king's house, and cut in pieces all the vessels of gold which Solomon king of Israel had made in the temple of the LORD, as the LORD had said."
          reference="2 Kings 24:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Gold vessels Solomon himself commissioned, cut into pieces for transport,
            not preserved as trophies.</strong> &quot;As the LORD had said&quot; ties this straight
            back to warnings Isaiah gave Hezekiah generations earlier, that everything in the
            treasury would one day go to Babylon. What sounded distant in that earlier chapter is
            now a work crew with tools, dismantling the temple&apos;s own furnishings.
          </p>
        </div>
        <VerseQuote
          text="And he carried away all Jerusalem, and all the princes, and all the mighty men of valour, even ten thousand captives, and all the craftsmen and smiths: none remained, save the poorest sort of the people of the land."
          reference="2 Kings 24:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Ten thousand captives named in one verse, and the specific groups taken matter:
            princes, warriors, craftsmen, smiths. Nebuchadnezzar does not empty Jerusalem of
            people in general. He empties it of exactly the people who could lead a future revolt
            or rebuild its defenses, leaving behind a population too poor to organize anything.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Everyone Who Mattered, Carried to Babylon (verses 15 and 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Verse 14 already gave the number. The next two verses spell out exactly who that number means.</p>
        </div>
        <VerseQuote
          text="And he carried away Jehoiachin to Babylon, and the king's mother, and the king's wives, and his officers, and the mighty of the land, those carried he into captivity from Jerusalem to Babylon."
          reference="2 Kings 24:15"
        />
        <VerseQuote
          text="And all the men of might, even seven thousand, and craftsmen and smiths a thousand, all that were strong and apt for war, even them the king of Babylon brought captive to Babylon."
          reference="2 Kings 24:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Seven thousand fighting men and a thousand craftsmen and smiths, counted
            separately from the ten thousand already mentioned, because the text is listing the
            same deportation from more than one angle to make sure nobody reading it misses the
            scale. This is a king, by this point, ruling a capital with no soldiers and no
            metalworkers left inside it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. A King Renamed by Babylon, and the Rebellion That Seals Jerusalem&apos;s Fate (verses 17 to 20)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jerusalem still needs someone on the throne. Babylon picks who, and what he will be called.</p>
        </div>
        <VerseQuote
          text="And the king of Babylon made Mattaniah his father's brother king in his stead, and changed his name to Zedekiah."
          reference="2 Kings 24:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Two chapters ago Egypt renamed one of Josiah&apos;s sons. Now Babylon
            renames another one.</strong> Mattaniah is Jehoiachin&apos;s uncle, Josiah&apos;s own
            son, and the throne he takes already belongs to whichever empire currently holds
            Jerusalem&apos;s leash. The name Zedekiah means &quot;the LORD is righteous,&quot; a
            strange title for a foreign king to hand to a man he is installing as his own puppet.
          </p>
        </div>
        <VerseQuote
          text="Zedekiah was twenty and one years old when he began to reign, and he reigned eleven years in Jerusalem. And his mother's name was Hamutal, the daughter of Jeremiah of Libnah."
          reference="2 Kings 24:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Hamutal is the same mother named for Jehoahaz back in{" "}
            <ArticleLink href="/blog/2-kings-23-explained">2 Kings 23</ArticleLink>, which makes
            Zedekiah a full brother to the king Egypt deposed in three months, now installed as a
            king by a different empire eleven years later.
          </p>
        </div>
        <VerseQuote
          text="And he did that which was evil in the sight of the LORD, according to all that Jehoiakim had done."
          reference="2 Kings 24:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The same verdict for a fourth king in a row. Four sons and grandsons of Josiah, one
            faithful father between them, and not one of the next generation carries it forward.
          </p>
        </div>
        <VerseQuote
          text="For through the anger of the LORD it came to pass in Jerusalem and Judah, until he had cast them out from his presence, that Zedekiah rebelled against the king of Babylon."
          reference="2 Kings 24:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>The last verse of this chapter credits the LORD&apos;s own anger with
            Zedekiah&apos;s choice to rebel.</strong> Zedekiah still makes the decision himself,
            nobody forces his hand, but Scripture frames his rebellion as the LORD giving a nation
            already under sentence exactly the choice that will carry out what verse 3 already
            announced. The chapter that opened with one king&apos;s revolt closes with another
            king walking into the same mistake, and this time there will be no empire left over to
            install a replacement.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Kings 24 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does verse 3 blame Manasseh for a disaster happening decades after he
            died?</strong> What the text says: the Chaldean invasion comes &quot;for the sins of
            Manasseh&quot; and the innocent blood he shed, with no mention of Jehoiakim&apos;s own
            specific sins as the stated cause. How this is read: a king&apos;s choices do not stay
            contained to his own lifetime. The text already showed Josiah&apos;s obedience
            changing what he personally lived to see without erasing Jerusalem&apos;s sentence,
            and this chapter shows the same principle running the other direction, a debt still
            being collected long after the man who ran it up is gone.
          </p>
          <p>
            <strong>Who was Jehoiachin, and why does his brief reign keep coming up elsewhere in
            Scripture?</strong> What the text says: 2 Kings 24 only gives his age, his short reign,
            and his surrender. How this is read: Jehoiachin is also called Jeconiah and Coniah in
            other books, and the prophet Jeremiah pronounces a hard word over him in that name,
            that no descendant of his would sit again on David&apos;s throne. Matthew&apos;s
            genealogy still lists him in Joseph&apos;s line leading to Jesus, which most Bible
            teachers read as Jesus inheriting the legal right to David&apos;s throne through
            adoption rather than as a blood descendant of Jehoiachin himself, honoring both the
            warning and the promise at once.
          </p>
          <p>
            <strong>Why did Nebuchadnezzar install Zedekiah instead of simply destroying Jerusalem
            outright in this chapter?</strong> What the text says: verses 14 to 17 show Babylon
            taking the treasure, the army, and the skilled workers, then setting up a relative of
            the deposed king rather than leveling the city. How this is read: a cooperative local
            king who owes Babylon his throne costs an empire far less than occupying and rebuilding
            a conquered territory outright. Verse 20 shows exactly how fragile that arrangement
            was, since it lasted only as long as Zedekiah kept paying what he owed.
          </p>
          <p>
            <strong>How can Scripture say the LORD was behind Zedekiah&apos;s rebellion when
            rebellion is what gets him judged?</strong> What the text says: verse 20 states plainly
            that the rebellion happened &quot;through the anger of the LORD,&quot; with no language
            softening that connection. How this is read: Scripture elsewhere shows the LORD giving
            a nation already under sentence the exact choice that will bring the sentence to pass,
            without removing the responsibility of the one making that choice. Zedekiah is never
            described here as forced into rebellion against his will, only as acting inside a
            moment the LORD had already determined would not end in mercy.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Kings 24
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Kings 24:3 and 4</h3>
        <VerseQuote
          text="Surely at the commandment of the LORD came this upon Judah, to remove them out of his sight, for the sins of Manasseh, according to all that he did; And also for the innocent blood that he shed: for he filled Jerusalem with innocent blood; which the LORD would not pardon."
          reference="2 Kings 24:3 and 4"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A debt still being collected decades after the man who ran it up was already dead. Sin
          outlives the sinner far more often than people expect.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Kings 24:14</h3>
        <VerseQuote
          text="And he carried away all Jerusalem, and all the princes, and all the mighty men of valour, even ten thousand captives, and all the craftsmen and smiths: none remained, save the poorest sort of the people of the land."
          reference="2 Kings 24:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A capital city stripped of everyone who could lead a revolt or rebuild its defenses, in
          one deportation, by a king making sure this submission holds.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Kings 24:17</h3>
        <VerseQuote
          text="And the king of Babylon made Mattaniah his father's brother king in his stead, and changed his name to Zedekiah."
          reference="2 Kings 24:17"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A second son of Josiah renamed by a second empire in two chapters. Judah&apos;s throne no
          longer belongs to the family sitting in it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Kings 24:20</h3>
        <VerseQuote
          text="For through the anger of the LORD it came to pass in Jerusalem and Judah, until he had cast them out from his presence, that Zedekiah rebelled against the king of Babylon."
          reference="2 Kings 24:20"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The last verse of a chapter about one revolt ends by setting up the next one. A real
          choice, inside a sentence already determined.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Kings 24
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 2 Kings 24?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jehoiakim rebels against Babylon and dies under raids the LORD sends because of
          Manasseh&apos;s earlier sins. His son Jehoiachin reigns three months before surrendering
          Jerusalem to Nebuchadnezzar, who strips the temple of its treasures and deports ten
          thousand people to Babylon. Nebuchadnezzar then installs Jehoiachin&apos;s uncle
          Mattaniah as king, renaming him Zedekiah, who later rebels against Babylon himself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Jehoiachin in the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jehoiachin was Jehoiakim&apos;s son, crowned king of Judah at eighteen and deposed by
          Nebuchadnezzar after only three months on the throne. He surrendered Jerusalem rather
          than fight, and was carried into captivity in Babylon along with his mother, his
          officers, and thousands of his people.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why is Jehoiachin also called Jeconiah or Coniah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          These are alternate forms of the same name used in other books, most notably by the
          prophet Jeremiah. 2 Kings 24 only uses Jehoiachin, but readers studying the exile
          elsewhere in Scripture will meet the same king under these other names.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happened to the temple treasures Nebuchadnezzar took?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 13 says Nebuchadnezzar carried out all the treasures of the LORD&apos;s house and
          the king&apos;s house, cutting the gold vessels Solomon had made into pieces rather than
          keeping them whole. The text ties this directly to a warning the LORD had already given
          through earlier prophets.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Zedekiah, and how did he become king?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Zedekiah was born Mattaniah, a son of Josiah and the uncle of Jehoiachin. Nebuchadnezzar
          installed him as king after deporting Jehoiachin, changing his name to Zedekiah, and he
          reigned eleven years before rebelling against Babylon.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Zedekiah rebel against Babylon?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text does not give a political reason. Verse 20 instead frames the rebellion as
          happening through the LORD&apos;s own anger, part of a judgment on Jerusalem and Judah
          that had already been determined before Zedekiah ever acted on it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How many people were taken captive in this deportation?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 14 names ten thousand captives, and verse 16 separately counts seven thousand
          fighting men and a thousand craftsmen and smiths, describing the same deportation from
          more than one angle to show its full scale.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does the chapter blame Manasseh&apos;s sins instead of Jehoiakim&apos;s?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 3 and 4 name Manasseh specifically, including the innocent blood he shed, as the
          reason the LORD would not pardon Judah. The text treats national guilt as something that
          accumulates across generations rather than resetting with each new king.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is 2 Kings 24 the same period covered in Jeremiah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. Jeremiah prophesied through the reigns of Jehoiakim, Jehoiachin, and Zedekiah, and
          several chapters in that book address these same kings directly during the years 2 Kings
          24 covers.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Kings 24 is a chapter about consequences arriving for people who were not the ones who caused them first.</p>
          <p>
            📌 <strong>Sin does not stay contained to the lifetime of the one who commits
            it.</strong> Manasseh was decades dead before this chapter&apos;s invasion, and the
            text still names him as the reason it came.
          </p>
          <p>
            📌 <strong>A borrowed throne is not a safe one.</strong> Two kings in two chapters get
            their names changed by whichever empire currently controls Jerusalem. Neither one
            reigns because his own people chose him.
          </p>
          <p>
            📌 <strong>Real choices can still happen inside a sentence already determined.</strong>{" "}
            Zedekiah&apos;s rebellion is credited to the LORD&apos;s anger and still treated as his
            own decision. Both things are true in the same verse.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Think of one piece of damage still active in your own family or circumstances that
            started before you had any say in it. You may not be the one who caused it. You are
            still the one who gets to decide what you do with it now.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
