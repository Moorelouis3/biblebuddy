import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-kings-23-explained", {
  title: "2 Kings 23 Explained: Josiah's Reform and the Death at Megiddo",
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

export default function TwoKingsTwentyThreeExplainedPage() {
  return (
    <BlogPostShell
      slug="2-kings-23-explained"
      title={<>📖 2 Kings 23 Explained: Josiah&apos;s Reform and the Death at Megiddo</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A king stands by a pillar and reads a scroll out loud to an entire city.</p>
            <p>Then he spends the rest of the chapter undoing roughly three hundred years of damage, one altar at a time.</p>
            <p>
              <strong>2 Kings 23 explained</strong> is the longest single reform any king of Judah
              ever carries out, and it is also the chapter where this book says plainly that the
              best king it ever names still could not stop the judgment already fixed on Jerusalem.
              Josiah tears down what Solomon built, what Jeroboam built, and what his own
              grandfather Manasseh built, all in one sweep.
            </p>
            <p>Maybe you have done everything right after finally seeing something clearly, only to find some of the damage was already too deep to undo.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does a prophecy about Josiah by name show up roughly three hundred years before he was born?</li>
            <li>❓ What was Topheth, and why did an entire valley need to be ruined on purpose?</li>
            <li>❓ If Josiah is this book&apos;s best king, why does Jerusalem&apos;s sentence still hold?</li>
            <li>❓ How does a king this faithful end up dead on a battlefield that was not even his fight?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter names Josiah &quot;like unto him was there no king before
              him,&quot; and then, in the very next verse, says the LORD&apos;s wrath did not turn
              away.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: the covenant read aloud, the
              temple cleared of idols, the high places pulled down from one end of the kingdom to the
              other, the roughly three hundred year old word finally kept at Bethel, the greatest Passover in
              generations, and the battlefield death that ends Josiah&apos;s reign far sooner than
              anyone reading his story so far would expect.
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
            <ArticleLink href="/blog/2-kings-22-explained">2 Kings 22</ArticleLink> ended with
            Josiah getting word back from Huldah the prophetess. Jerusalem&apos;s judgment would
            still come, but Josiah personally would be spared from watching it, because his heart
            had broken the moment the newly found book of the law was read to him. That chapter
            closed on the officials bringing the king her answer. 2 Kings 23 opens with Josiah
            deciding what to do with it. He does not file the scroll away now that he knows his own
            fate is settled. He gathers the whole city and acts on every line of it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Kings 23 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. The Covenant Renewed Before All the People (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Josiah does not reform the nation quietly from the throne room. He calls everyone to hear the same words he heard.</p>
        </div>
        <VerseQuote
          text="And the king went up into the house of the LORD, and all the men of Judah and all the inhabitants of Jerusalem with him, and the priests, and the prophets, and all the people, both small and great: and he read in their ears all the words of the book of the covenant which was found in the house of the LORD."
          reference="2 Kings 23:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;Both small and great&quot; leaves nobody out. This is not a private briefing
            for priests and officials. Josiah stands where the scroll can reach every ear in the
            city, the same words that had torn his own robe when Shaphan first read them to him
            alone.
          </p>
        </div>
        <VerseQuote
          text="And the king stood by a pillar, and made a covenant before the LORD, to walk after the LORD, and to keep his commandments and his testimonies and his statutes with all their heart and all their soul, to perform the words of this covenant that were written in this book. And all the people stood to the covenant."
          reference="2 Kings 23:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The king commits first, by name, standing where everyone can see him, and
            only then does the whole nation stand with him.</strong> Nothing in this chapter gets
            torn down until this public commitment happens. The demolition that fills the rest of
            the chapter is the proof of the promise made in this one verse, not a separate project.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Clearing the Temple of Baal and the Host of Heaven (verses 4 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The first target is the building itself, the one place in the kingdom God had named for His own name to dwell.</p>
        </div>
        <VerseQuote
          text="And the king commanded Hilkiah the high priest, and the priests of the second order, and the keepers of the door, to bring forth out of the temple of the LORD all the vessels that were made for Baal, and for the grove, and for all the host of heaven: and he burned them without Jerusalem in the fields of Kidron, and carried the ashes of them unto Bethel."
          reference="2 Kings 23:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Carrying the ashes all the way to Bethel is not an afterthought. Bethel is where this
            chapter is heading, and dumping the burned remains of Jerusalem&apos;s idols on the site
            of Israel&apos;s oldest rival worship center is Josiah making a statement with the
            leftovers, not just disposing of them.
          </p>
        </div>
        <VerseQuote
          text="And he put down the idolatrous priests, whom the kings of Judah had ordained to burn incense in the high places in the cities of Judah, and in the places round about Jerusalem; them also that burned incense unto Baal, to the sun, and to the moon, and to the planets, and to all the host of heaven."
          reference="2 Kings 23:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;Whom the kings of Judah had ordained&quot; is a quiet but damning detail. These
            were not rogue cults operating outside the system. Judah&apos;s own kings had set up and
            funded an official priesthood for the sun, the moon, and the planets, inside the same
            kingdom that claimed to worship the LORD alone.
          </p>
          <p>
            Verse 6 is the harshest single line in this opening section.
          </p>
        </div>
        <VerseQuote
          text="And he brought out the grove from the house of the LORD, without Jerusalem, unto the brook Kidron, and burned it at the brook Kidron, and stamped it small to powder, and cast the powder thereof upon the graves of the children of the people."
          reference="2 Kings 23:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ The &quot;grove&quot; here is an Asherah pole, a wooden idol tied to a Canaanite
            fertility goddess. Burning it and grinding the ashes into powder was already thorough.
            Scattering that powder over common graves added a final insult: the idol that claimed to
            give life ends its existence mixed into the dirt covering the dead.
          </p>
        </div>
        <VerseQuote
          text="And he brake down the houses of the sodomites, that were by the house of the LORD, where the women wove hangings for the grove."
          reference="2 Kings 23:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 These were quarters built into the temple complex itself for male cult prostitutes
            tied to the fertility worship just described, with women inside weaving the fabric used
            to dress the idol. The text places this detail right next to the Asherah pole on purpose.
            One idol, a whole support system built around it, inside God&apos;s own house.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. From Geba to Beersheba: Every High Place Comes Down (verses 8 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jerusalem cleared, Josiah widens the project to the whole kingdom.</p>
        </div>
        <VerseQuote
          text="And he brought all the priests out of the cities of Judah, and defiled the high places where the priests had burned incense, from Geba to Beersheba, and brake down the high places of the gates that were in the entering in of the gate of Joshua the governor of the city, which were on a man's left hand at the gate of the city."
          reference="2 Kings 23:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Geba to Beersheba spans nearly the entire territory of Judah, north to south. Josiah
            is not cleaning Jerusalem and declaring victory. He travels the kingdom and defiles every
            local shrine so none can quietly reopen once his back is turned.
          </p>
          <p>Verse 9 adds a small, specific mercy to this part of the account.</p>
        </div>
        <VerseQuote
          text="Nevertheless the priests of the high places came not up to the altar of the LORD in Jerusalem, but they did eat of the unleavened bread among their brethren."
          reference="2 Kings 23:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            These priests had served at the illegal shrines, so they could not serve at the altar in
            Jerusalem the way the Levites who had stayed faithful could. But they were not driven out
            to starve either. They still ate among the other priests, barred from one function
            without being erased from the community entirely.
          </p>
        </div>
        <VerseQuote
          text="And he defiled Topheth, which is in the valley of the children of Hinnom, that no man might make his son or his daughter to pass through the fire to Molech."
          reference="2 Kings 23:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Topheth names the exact valley where children were burned to Molech, and
            Josiah does not just stop the practice, he ruins the ground itself so it cannot start
            again.</strong> This is the same horror{" "}
            <ArticleLink href="/blog/2-kings-21-explained">
              2 Kings 21 records Manasseh committing with his own son
            </ArticleLink>
            . Josiah makes the site itself unusable for that purpose, permanently.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Sun&apos;s Horses and the Altars Manasseh Built (verses 11 to 14)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The next target sat inside the temple grounds in plain view, a gift from an earlier king to an idol with no body.</p>
        </div>
        <VerseQuote
          text="And he took away the horses that the kings of Judah had given to the sun, at the entering in of the house of the LORD, by the chamber of Nathanmelech the chamberlain, which was in the suburbs, and burned the chariots of the sun with fire."
          reference="2 Kings 23:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Horses and chariots dedicated to the sun, kept at the temple entrance, were a working
            display meant to honor a sun god as though it rode in procession each day. Josiah does
            not rededicate them. He burns the chariots and removes the horses from service entirely.
          </p>
        </div>
        <VerseQuote
          text="And the altars that were on the top of the upper chamber of Ahaz, which the kings of Judah had made, and the altars which Manasseh had made in the two courts of the house of the LORD, did the king beat down, and brake them down from thence, and cast the dust of them into the brook Kidron."
          reference="2 Kings 23:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This one verse names two generations of kings by their own additions.</strong>{" "}
            Ahaz built rooftop altars decades earlier, and Manasseh added more inside the temple
            courts on top of them. Josiah, Manasseh&apos;s own grandson, is the one who finally
            tears both sets down, undoing not one bad reign but a buildup that had been
            accumulating for most of a century.
          </p>
          <p>Verse 13 then reaches back further still, past any living memory in Josiah&apos;s own lifetime.</p>
        </div>
        <VerseQuote
          text="And the high places that were before Jerusalem, which were on the right hand of the mount of corruption, which Solomon the king of Israel had builded for Ashtoreth the abomination of the Zidonians, and for Chemosh the abomination of the Moabites, and for Milcom the abomination of the children of Ammon, did the king defile."
          reference="2 Kings 23:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Solomon built these shrines for his foreign wives roughly three hundred years before
            Josiah was born, and no king between them ever tore them down. Josiah is not only
            cleaning up his grandfather&apos;s mess. He reaches all the way back to the compromise
            that helped split Solomon&apos;s own kingdom in two, and finally removes what should
            have come down generations earlier.
          </p>
        </div>
        <VerseQuote
          text="And he brake in pieces the images, and cut down the groves, and filled their places with the bones of men."
          reference="2 Kings 23:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Filling the emptied shrine sites with human bones made the ground ritually unclean by
            the law&apos;s own standard, a deliberate move to keep anyone from rebuilding an altar on
            that exact spot without first dealing with a graveyard.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Bethel: A Prophecy Three Hundred Years Old, Finally Kept (verses 15 to 20)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter now travels north, out of Judah entirely, into territory that had not belonged to a king of David&apos;s line in generations.</p>
        </div>
        <VerseQuote
          text="Moreover the altar that was at Bethel, and the high place which Jeroboam the son of Nebat, who made Israel to sin, had made, both that altar and the high place he brake down, and burned the high place, and stamped it small to powder, and burned the grove."
          reference="2 Kings 23:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Jeroboam built this altar when{" "}
            <ArticleLink href="/blog/1-kings-12-explained">
              the kingdom split after Solomon&apos;s death
            </ArticleLink>
            , setting up a rival worship site so his new northern kingdom would never have to travel
            to Jerusalem. That was centuries before Josiah, and the altar had outlasted the entire
            northern kingdom that built it.
          </p>
        </div>
        <VerseQuote
          text="And as Josiah turned himself, he spied the sepulchres that were there in the mount, and sent, and took the bones out of the sepulchres, and burned them upon the altar, and polluted it, according to the word of the LORD which the man of God proclaimed, who proclaimed these words."
          reference="2 Kings 23:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This verse is the hinge the whole chapter has been building toward.</strong>{" "}
            <ArticleLink href="/blog/1-kings-13-explained">
              An unnamed man of God had stood at this exact altar
            </ArticleLink>{" "}
            and cried against it the day Jeroboam first dedicated it, naming the future king who
            would defile it: &quot;Behold, a child shall be born unto the house of David, Josiah by
            name; and upon thee shall he offer the priests of the high places that burn incense upon
            thee, and men&apos;s bones shall be burnt upon thee.&quot; Josiah was not even born yet
            when those words were spoken. He fulfills them without any sign of knowing the prophecy
            existed.
          </p>
        </div>
        <VerseQuote
          text="Then he said, What title is that that I see? And the men of the city told him, It is the sepulchre of the man of God, which came from Judah, and proclaimed these things that thou hast done against the altar of Bethel."
          reference="2 Kings 23:17"
        />
        <VerseQuote
          text="And he said, Let him alone; let no man move his bones. So they let his bones alone, with the bones of the prophet that came out of Samaria."
          reference="2 Kings 23:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Every other grave at Bethel gets emptied onto the altar. Only this one tomb is spared,
            and the one buried beside him, out of respect for a word that had just come true in front
            of Josiah&apos;s own eyes. Verses 19 and 20 close the trip north by repeating the same
            pattern across every city of the former northern kingdom.
          </p>
        </div>
        <VerseQuote
          text="And all the houses also of the high places that were in the cities of Samaria, which the kings of Israel had made to provoke the Lord to anger, Josiah took away, and did to them according to all the acts that he had done in Bethel. And he slew all the priests of the high places that were there upon the altars, and burned men's bones upon them, and returned to Jerusalem."
          reference="2 Kings 23:19 and 20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The northern kingdom had already{" "}
            <ArticleLink href="/blog/2-kings-17-explained">
              fallen to Assyria generations before this chapter
            </ArticleLink>
            , its people scattered and replaced by foreign settlers. Josiah still reaches into that
            conquered territory and finishes what its own kings never would, acting as though the
            whole land, not just his own surviving kingdom, answers to the LORD.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The Greatest Passover Since the Judges (verses 21 to 25)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With the idols gone, Josiah turns from demolition to worship.</p>
        </div>
        <VerseQuote
          text="And the king commanded all the people, saying, Keep the passover unto the LORD your God, as it is written in the book of this covenant."
          reference="2 Kings 23:21"
        />
        <VerseQuote
          text="Surely there was not holden such a passover from the days of the judges that judged Israel, nor in all the days of the kings of Israel, nor of the kings of Judah;"
          reference="2 Kings 23:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Not a single king of either kingdom, across hundreds of years, had kept{" "}
            <ArticleLink href="/blog/exodus-12-explained">
              the Passover
            </ArticleLink>{" "}
            the way this generation now does.</strong> The feast that marked the night the LORD
            spared Israel&apos;s firstborn in Egypt had been neglected so consistently that one
            properly kept observance under Josiah outshines everything since the time of the judges.
          </p>
        </div>
        <VerseQuote
          text="Moreover the workers with familiar spirits, and the wizards, and the images, and the idols, and all the abominations that were spied in the land of Judah and in Jerusalem, did Josiah put away, that he might perform the words of the law which were written in the book that Hilkiah the priest found in the house of the LORD."
          reference="2 Kings 23:24"
        />
        <VerseQuote
          text="And like unto him was there no king before him, that turned to the LORD with all his heart, and with all his soul, and with all his might, according to all the law of Moses; neither after him arose there any like him."
          reference="2 Kings 23:25"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 This is the single strongest compliment this book gives any king of Judah, stronger
            even than what it says about David. Heart, soul, and might together describe a devotion
            that holds nothing back, measured against the law of Moses itself rather than against any
            other king&apos;s record.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. A Sentence That Does Not Lift, and a Death at Megiddo (verses 26 to 30)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The very next verse after that unmatched praise turns the chapter in a direction a reader would not expect.</p>
        </div>
        <VerseQuote
          text="Notwithstanding the LORD turned not from the fierceness of his great wrath, wherewith his anger was kindled against Judah, because of all the provocations that Manasseh had provoked him withal."
          reference="2 Kings 23:26"
        />
        <VerseQuote
          text="And the LORD said, I will remove Judah also out of my sight, as I have removed Israel, and will cast off this city Jerusalem which I have chosen, and the house of which I said, My name shall be there."
          reference="2 Kings 23:27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Verse 25 calls Josiah unmatched, and verse 26 opens with
            &quot;notwithstanding&quot; and says the sentence still stands.</strong> This is the same
            verdict Huldah already gave him, now repeated after every reform Josiah could possibly
            carry out has actually happened. His obedience was real and it is recorded in full. It
            still does not reverse what decades of national idolatry had already set in motion.
          </p>
        </div>
        <VerseQuote
          text="In his days Pharaohnechoh king of Egypt went up against the king of Assyria to the river Euphrates: and king Josiah went against him; and he slew him at Megiddo, when he had seen him."
          reference="2 Kings 23:29"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ This war was never Josiah&apos;s to fight. Egypt and Assyria were settling their own
            power struggle, and the text gives no reason why Josiah rode out to intercept Pharaoh
            Necho at all. Huldah had promised Josiah would die in peace, spared from watching
            Jerusalem&apos;s own fall. A battlefield death at Megiddo still fits that specific
            promise: he dies decades before the city he loved is actually destroyed, and the disaster
            Huldah described is still something his own eyes never see.
          </p>
        </div>
        <VerseQuote
          text="And his servants carried him in a chariot dead from Megiddo, and brought him to Jerusalem, and buried him in his own sepulchre. And the people of the land took Jehoahaz the son of Josiah, and anointed him, and made him king in his father's stead."
          reference="2 Kings 23:30"
        />

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          8. Two Sons, Two Short Reigns Under Egypt&apos;s Thumb (verses 31 to 37)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The reform ends with its best king in the ground. What follows shows exactly how fast the kingdom unravels without him.</p>
        </div>
        <VerseQuote
          text="Jehoahaz was twenty and three years old when he began to reign; and he reigned three months in Jerusalem."
          reference="2 Kings 23:31"
        />
        <VerseQuote
          text="And he did that which was evil in the sight of the LORD, according to all that his fathers had done."
          reference="2 Kings 23:32"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Three months is barely a reign at all, and it ends not by death or murder but by a
            foreign king&apos;s decision.
          </p>
        </div>
        <VerseQuote
          text="And Pharaohnechoh put him in bands at Riblah in the land of Hamath, that he might not reign in Jerusalem; and put the land to a tribute of an hundred talents of silver, and a talent of gold."
          reference="2 Kings 23:33"
        />
        <VerseQuote
          text="And Pharaohnechoh made Eliakim the son of Josiah king in the room of Josiah his father, and turned his name to Jehoiakim, and took Jehoahaz away: and he came to Egypt, and died there."
          reference="2 Kings 23:34"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Egypt, not Judah, now decides who sits on David&apos;s throne, and even renames
            the man it installs.</strong> Jehoahaz dies a captive in a foreign land he never asked to
            see. The independence Josiah spent his whole reign protecting is gone within three months
            of his death.
          </p>
        </div>
        <VerseQuote
          text="And Jehoiakim gave the silver and the gold to Pharaoh; but he taxed the land to give the money according to the commandment of Pharaoh: he exacted the silver and the gold of the people of the land, of every one according to his taxation, to give it unto Pharaohnechoh."
          reference="2 Kings 23:35"
        />
        <VerseQuote
          text="Jehoiakim was twenty and five years old when he began to reign; and he reigned eleven years in Jerusalem."
          reference="2 Kings 23:36"
        />
        <VerseQuote
          text="And he did that which was evil in the sight of the LORD, according to all that his fathers had done."
          reference="2 Kings 23:37"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The same one line verdict closes both brothers&apos; introductions, word for word. Two
            sons of the most faithful king this book names, and neither one carries forward a single
            thing their father just spent a whole chapter restoring.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Kings 23 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>If Josiah is called this book&apos;s best king, why does Jerusalem&apos;s
            judgment still hold?</strong> What the text says: verse 25 gives Josiah the strongest
            praise of any king of Judah, and verse 26 immediately says the LORD&apos;s wrath did not
            turn away, naming Manasseh&apos;s provocations as the reason. How this is read: a king&apos;s
            own obedience changes what he personally experiences, which Huldah already made specific
            in the previous chapter, but it does not automatically erase a sentence built up over
            decades of national sin before he was ever born. Josiah&apos;s reform and Jerusalem&apos;s
            coming judgment are both treated here as fully true at the same time.
          </p>
          <p>
            <strong>What were the &quot;houses of the sodomites&quot; mentioned in verse 7?</strong>{" "}
            What the text says: quarters built near the temple where male cult prostitutes were kept,
            tied to the fertility worship of the Asherah pole, with women weaving fabric for the idol
            nearby. How this is read: this describes a specific pagan worship practice attached to a
            specific idol inside the temple complex, not a general statement about any group of
            people. The text condemns the practice as part of the same idolatry it condemns throughout
            the chapter.
          </p>
          <p>
            <strong>Why did Josiah spare the bones of the Samaritan prophet buried next to the man of
            God, when that same prophet had lied to deceive him back in 1 Kings 13?</strong> What the
            text says: verse 18 only says Josiah let both sets of bones alone, without separating one
            man&apos;s story from the other&apos;s. How this is read: Josiah&apos;s decision honors
            the true prophecy fulfilled at that grave site, and the two men were already buried side
            by side generations before Josiah ever arrived. Disturbing one tomb to desecrate the altar
            would have meant disturbing both.
          </p>
          <p>
            <strong>How could the former northern kingdom still have idol priests to kill, when
            Assyria had already conquered it and resettled it with foreigners?</strong> What the text
            says: verses 19 and 20 describe Josiah destroying high places and priests throughout the
            cities of Samaria as though organized idol worship was still active there. How this is
            read: Assyria&apos;s resettlement removed much of the population but did not eliminate
            every shrine or every descendant of the old priesthood, and the mixed population that
            remained, part Israelite and part foreign settler, appears to have kept some of the same
            worship sites running long after the kingdom itself had fallen.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Kings 23
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Kings 23:3</h3>
        <VerseQuote
          text="And the king stood by a pillar, and made a covenant before the LORD, to walk after the LORD, and to keep his commandments and his testimonies and his statutes with all their heart and all their soul, to perform the words of this covenant that were written in this book. And all the people stood to the covenant."
          reference="2 Kings 23:3"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king commits publicly before the nation follows. Every demolition later in the chapter
          is the proof of this one promise kept, not a separate campaign.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Kings 23:16</h3>
        <VerseQuote
          text="And as Josiah turned himself, he spied the sepulchres that were there in the mount, and sent, and took the bones out of the sepulchres, and burned them upon the altar, and polluted it, according to the word of the LORD which the man of God proclaimed, who proclaimed these words."
          reference="2 Kings 23:16"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A prophecy naming Josiah by name, spoken roughly three hundred years before he was born,
          comes true at the exact altar it named, without Josiah showing any sign of planning it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Kings 23:25</h3>
        <VerseQuote
          text="And like unto him was there no king before him, that turned to the LORD with all his heart, and with all his soul, and with all his might, according to all the law of Moses; neither after him arose there any like him."
          reference="2 Kings 23:25"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The strongest compliment this book gives any king of Judah, measured against the law of
          Moses itself rather than against any other ruler&apos;s record.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Kings 23:26 and 27</h3>
        <VerseQuote
          text="Notwithstanding the LORD turned not from the fierceness of his great wrath, wherewith his anger was kindled against Judah, because of all the provocations that Manasseh had provoked him withal. And the LORD said, I will remove Judah also out of my sight, as I have removed Israel, and will cast off this city Jerusalem which I have chosen."
          reference="2 Kings 23:26 and 27"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A sentence that does not lift even for the best king this book names. Real repentance and
          a standing judgment sit side by side in these two verses.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Kings 23:29 and 30</h3>
        <VerseQuote
          text="In his days Pharaohnechoh king of Egypt went up against the king of Assyria to the river Euphrates: and king Josiah went against him; and he slew him at Megiddo, when he had seen him. And his servants carried him in a chariot dead from Megiddo, and brought him to Jerusalem, and buried him in his own sepulchre."
          reference="2 Kings 23:29 and 30"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A reign that fixed roughly three hundred years of damage ends in a war that was never Josiah&apos;s
          own fight, decades before the disaster his death spared him from seeing.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Kings 23
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 2 Kings 23?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          King Josiah reads the newly found book of the covenant to the whole nation, renews the
          covenant publicly, and then tears down every idol, altar, and high place across Judah and
          the former northern kingdom. He keeps the greatest Passover in generations, but the chapter
          still records that Jerusalem&apos;s judgment stands because of Manasseh&apos;s earlier
          sins. Josiah later dies in battle at Megiddo against Pharaoh Necho, and his two sons,
          Jehoahaz and Jehoiakim, both reign briefly under Egyptian control.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was the covenant Josiah renewed?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It was the commitment to keep the law recorded in the book Hilkiah found in the temple in
          2 Kings 22, most often connected to Deuteronomy. Josiah stood before the people and
          promised to walk after the LORD with his whole heart, and the people stood with him to the
          same promise.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was Topheth, and why did Josiah destroy it?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Topheth was the site in the valley of Hinnom where children were burned as sacrifices to
          Molech, the same practice Manasseh had carried out with his own son. Josiah defiled the
          ground itself so it could never be used for that purpose again.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does 2 Kings 23 mention a prophecy about Josiah from centuries earlier?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          An unnamed man of God in 1 Kings 13 had named Josiah specifically, roughly three hundred
          years before he was born, saying he would burn the bones of false priests on the altar at
          Bethel. 2 Kings 23:16 to 20 records that exact event happening.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why didn&apos;t Josiah&apos;s reform stop Judah&apos;s judgment?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 26 states plainly that the LORD&apos;s wrath did not turn away, because of
          provocations from Manasseh&apos;s reign decades earlier. Josiah&apos;s own faithfulness
          changed what he personally lived to see, already promised through Huldah in the previous
          chapter, but it did not cancel the nation&apos;s sentence.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How did King Josiah die?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Josiah died in battle at Megiddo, intercepting Pharaoh Necho of Egypt on his way to fight
          Assyria. The text gives no stated reason why Josiah engaged a war that was not his own, and
          his servants carried his body back to Jerusalem for burial.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who were Jehoahaz and Jehoiakim?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Both were sons of Josiah. Jehoahaz reigned three months before Pharaoh Necho deposed him
          and took him captive to Egypt, where he died. Jehoiakim, originally named Eliakim, was
          installed by Egypt in his place and reigned eleven years under heavy tribute to Pharaoh.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was the greatest Passover since the judges?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 22 says no Passover like this one had been kept since the days of the judges, across
          the entire history of both Israel and Judah&apos;s kings. It marks Josiah&apos;s reform
          turning from demolition into active worship of the LORD.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is 2 Kings 23 the same event as 2 Chronicles 34 and 35?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes, 2 Chronicles 34 and 35 record the same covenant renewal, the same temple purge, and
          the same Passover, with additional detail on the Passover arrangements and the Levites
          involved that 2 Kings does not include.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Kings 23 does not end the way its middle section promises it will.</p>
          <p>
            📌 <strong>Public commitment has to come before real change, not after.</strong> Nothing
            in this chapter gets torn down until Josiah makes his covenant in front of the whole
            nation. The demolition is the proof, not the starting point.
          </p>
          <p>
            📌 <strong>A word spoken decades before you were born can still be waiting for
            you.</strong> Josiah fulfills a prophecy that named him by name roughly three hundred years
            earlier, with no sign he ever planned it that way.
          </p>
          <p>
            📌 <strong>Being the best does not mean every consequence disappears.</strong> This book
            calls Josiah unmatched and then says Jerusalem&apos;s judgment still stood. Faithfulness
            changes what you personally carry. It does not always undo what was already set in
            motion before you arrived.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Think of one piece of damage in your own life or family that started long before you had
            any say in it. Decide today whether you will keep walking past it or finally do what
            Josiah did and deal with it directly, even if you cannot undo every part of what it cost.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
