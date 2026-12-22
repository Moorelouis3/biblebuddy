import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-35-explained", {
  title: "2 Chronicles 35 Explained: Josiah's Last Passover and Death",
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

export default function TwoChroniclesThirtyFiveExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-35-explained"
      title={<>📖 2 Chronicles 35 Explained: Josiah&apos;s Last Passover and Death</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A king who tore down every false altar in the land throws the largest Passover anyone can remember.</p>
            <p>
              <strong>2 Chronicles 35 explained</strong> is the record of that feast and, inside the very same
              chapter, the record of Josiah walking onto a battlefield that was never his fight and not walking
              off it. Both events happen in the same eighteenth year of his reign, a few verses apart, with
              nothing in between to prepare the reader for how fast the chapter turns.
            </p>
            <p>Maybe you have watched a clear act of obedience and a sudden disaster sit closer together than you expected.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Josiah&apos;s Passover get measured against the days of Samuel, centuries further back than any other king in this book reaches?</li>
            <li>❓ Why do the Levites kill the lambs instead of the heads of each family doing it themselves?</li>
            <li>❓ Why does a pagan king send Josiah a warning that claims to come from God?</li>
            <li>❓ If Josiah was this faithful, why does he die on a battlefield instead of in his own bed?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter holds two very different stories inside one king&apos;s obedience: a worship
              system run with more order and generosity than anyone had managed in generations, and a battlefield
              decision that order could not protect him from.</strong>
            </p>
            <p>
              Here is the chapter in order: the charge Josiah gives the priests and Levites, the enormous gift of
              animals he and his officials hand over, the feast carried out exactly to plan, the verdict Chronicles
              gives it, the warning Necho of Egypt sends across the border, and the death that follows when Josiah
              will not turn back.
            </p>
            <p>Read it as the record of a king who got almost everything right, and the one decision that still cost him everything.</p>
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
            <ArticleLink href="/blog/2-chronicles-34-explained">2 Chronicles 34</ArticleLink> closed with Josiah
            tearing his clothes over a lost scroll of the law, sending for a word from Huldah the prophetess, and
            then standing before the whole nation to renew its covenant with God. That covenant renewal and this
            chapter&apos;s Passover both belong to the same year of his life, the eighteenth year of his reign.
          </p>
          <p>
            📌 <strong>Josiah does not treat the covenant as a ceremony to finish and move past.</strong> The very
            next thing he does with a nation that has just promised to keep God&apos;s law is take them through
            the one feast that law commanded above every other, Passover itself.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 35 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. The King Gives the Priests and Levites Their Charge (verses 1 to 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with the date and the man who set it.</p>
        </div>
        <VerseQuote
          text="Moreover Josiah kept a passover unto the LORD in Jerusalem: and they killed the passover on the fourteenth day of the first month."
          reference="2 Chronicles 35:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The fourteenth day of the first month is the exact date Moses fixed for Passover generations
            earlier. Josiah does not invent a new occasion. He keeps the old one, on the old date, for the first
            time in a long time with the full nation paying attention.
          </p>
          <p>Then he speaks directly to the men who will carry out the feast.</p>
        </div>
        <VerseQuote
          text="And he set the priests in their charges, and encouraged them to the service of the house of the LORD, And said unto the Levites that taught all Israel, which were holy unto the LORD, Put the holy ark in the house which Solomon the son of David king of Israel did build; it shall not be a burden upon your shoulders: serve now the LORD your God, and his people Israel,"
          reference="2 Chronicles 35:2 and 3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;It shall not be a burden upon your shoulders&quot; only makes sense if the ark had
            somewhere else to be.</strong> Once Solomon set the ark in the most holy place, its carrying poles
            were drawn out and left resting in view rather than lifted for travel. <ArticleLink href="/blog/1-kings-8-explained">1 Kings 8</ArticleLink> says
            of that moment that the poles stayed exactly as Solomon placed them.
          </p>
        </div>
        <VerseQuote
          text="And they drew out the staves, that the ends of the staves were seen out in the holy place before the oracle, and they were not seen without: and there they are unto this day."
          reference="1 Kings 8:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Chronicles never says who moved the ark or when, only that Josiah now commands the Levites to put
            it back where it belonged rather than carry it. Decades of neglect under Manasseh and Amon, the same
            years that let a whole scroll of the law go missing, are the most likely reason a resting ark ended
            up needing to be carried again.
          </p>
        </div>
        <VerseQuote
          text="So kill the passover, and sanctify yourselves, and prepare your brethren, that they may do according to the word of the LORD by the hand of Moses."
          reference="2 Chronicles 35:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ That one line, spoken to the Levites, is doing more work than it looks like at first. Moses
            originally pictured each household killing its own lamb. Here the Levites themselves are told to
            kill the passover, a detail the rest of the chapter will carry out exactly as given.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The Largest Single Gift This Book Records (verses 7 to 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Before anyone kills a single animal, three separate groups hand over what the feast will need.</p>
        </div>
        <VerseQuote
          text="And Josiah gave to the people, of the flock, lambs and kids, all for the passover offerings, for all that were present, to the number of thirty thousand, and three thousand bullocks: these were of the king's substance."
          reference="2 Chronicles 35:7"
        />
        <VerseQuote
          text="And his princes gave willingly unto the people, to the priests, and to the Levites: Hilkiah and Zechariah and Jehiel, rulers of the house of God, gave unto the priests for the passover offerings two thousand and six hundred small cattle, and three hundred oxen."
          reference="2 Chronicles 35:8"
        />
        <VerseQuote
          text="Conaniah also, and Shemaiah and Nethaneel, his brethren, and Hashabiah and Jeiel and Jozabad, chief of the Levites, gave unto the Levites for passover offerings five thousand small cattle, and five hundred oxen."
          reference="2 Chronicles 35:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Add the three gifts together and the king, his officials and the chief Levites hand over
            37,600 lambs and kids and 3,800 oxen, more than 41,000 animals for one feast.</strong> When{" "}
            <ArticleLink href="/blog/2-chronicles-30-explained">Hezekiah kept his own Passover</ArticleLink>,
            he and his princes together gave 2,000 bullocks and 17,000 sheep, 19,000 animals in all. Josiah&apos;s
            gift runs to more than double that, from a king who inherited a weaker, more idol damaged kingdom than
            Hezekiah ever did.
          </p>
          <p>
            👀 The gift comes from three distinct sources named by title: the king himself, three named princes who
            oversee the temple, and six named chief Levites. Nobody carries this alone, and nobody leaves the
            giving to chance.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Every Job Done in Its Place (verses 10 to 15)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With the animals gathered, the chapter turns to who actually does what.</p>
        </div>
        <VerseQuote
          text="So the service was prepared, and the priests stood in their place, and the Levites in their courses, according to the king's commandment. And they killed the passover, and the priests sprinkled the blood from their hands, and the Levites flayed them."
          reference="2 Chronicles 35:10 and 11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Killing belongs to the Levites, sprinkling the blood belongs to the priests, skinning the animals
            belongs to the Levites again. A gathering this size, with the people coming from across the nation
            rather than one household at a time, runs on a Levite staffed assembly line instead of each family
            managing its own lamb. Hezekiah&apos;s Passover already used the same arrangement for anyone not
            properly sanctified to handle it himself.
          </p>
        </div>
        <VerseQuote
          text="And they roasted the passover with fire according to the ordinance: but the other holy offerings sod they in pots, and in caldrons, and in pans, and divided them speedily among all the people."
          reference="2 Chronicles 35:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The lamb itself is roasted, exactly as the law required, while the other offerings are boiled and
            handed out fast enough that the crowd is not left standing and waiting. The chapter also names singers
            from the line of Asaph, under David&apos;s old arrangement, and porters who never leave their gates
            because their own brethren the Levites prepare their share for them. A feast this size still runs on
            ordinary people keeping ordinary posts.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. A Passover Like No Other Since Samuel (verses 16 to 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Once the feast is finished, the chapter stops to give it a verdict.</p>
        </div>
        <VerseQuote
          text="And there was no passover like to that kept in Israel from the days of Samuel the prophet; neither did all the kings of Israel keep such a passover as Josiah kept, and the priests, and the Levites, and all Judah and Israel that were present, and the inhabitants of Jerusalem."
          reference="2 Chronicles 35:18"
        />
        <VerseQuote
          text="In the eighteenth year of the reign of Josiah was this passover kept."
          reference="2 Chronicles 35:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Samuel lived before Israel had a single king.</strong> Measuring this feast against his
            lifetime reaches further back than almost any comparison Chronicles offers anywhere else in the book,
            further back even than the temple itself. The eighteenth year, the same year the lost scroll was
            found, places this Passover at the height of everything Josiah had built.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. A Warning From an Unlikely Voice (verses 20 to 22)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Nothing in the chapter prepares the reader for how quickly it turns next.</p>
        </div>
        <VerseQuote
          text="After all this, when Josiah had prepared the temple, Necho king of Egypt came up to fight against Charchemish by Euphrates: and Josiah went out against him. But he sent ambassadors to him, saying, What have I to do with thee, thou king of Judah? I come not against thee this day, but against the house wherewith I have war: for God commanded me to make haste: forbear thee from meddling with God, who is with me, that he destroy thee not."
          reference="2 Chronicles 35:20 and 21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Necho is marching north to fight at Charchemish, a city on the Euphrates that would become
            the site of a major battle between Egypt and the rising Babylonian empire only a few years later.</strong>{" "}
            Judah is not his target. He explicitly says so, and he claims his own mission comes from God.
          </p>
        </div>
        <VerseQuote
          text="Nevertheless Josiah would not turn his face from him, but disguised himself, that he might fight with him, and hearkened not unto the words of Necho from the mouth of God, and came to fight in the valley of Megiddo."
          reference="2 Chronicles 35:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Josiah disguises himself before the battle, the exact move Ahab made at Ramothgilead in{" "}
            <ArticleLink href="/blog/1-kings-22-explained">1 Kings 22</ArticleLink>, also against a warning he had
            already received.</strong> Disguise protected neither king.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The King Falls, and a Nation Mourns (verses 23 to 27)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The battle does not go far before it reaches Josiah directly.</p>
        </div>
        <VerseQuote
          text="And the archers shot at king Josiah; and the king said to his servants, Have me away; for I am sore wounded."
          reference="2 Chronicles 35:23"
        />
        <VerseQuote
          text="And a certain man drew a bow at a venture, and smote the king of Israel between the joints of the harness: wherefore he said unto the driver of his chariot, Turn thine hand, and carry me out of the host; for I am wounded."
          reference="1 Kings 22:34"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Ahab was struck by archers he was never personally aimed at, hit anyway while disguised. Josiah is
            struck the same way, two kings a generation apart, both wounded by arrows while hiding who they were.
          </p>
        </div>
        <VerseQuote
          text="His servants therefore took him out of that chariot, and put him in the second chariot that he had; and they brought him to Jerusalem, and he died, and was buried in one of the sepulchres of his fathers. And all Judah and Jerusalem mourned for Josiah."
          reference="2 Chronicles 35:24"
        />
        <VerseQuote
          text="And Jeremiah lamented for Josiah: and all the singing men and the singing women spake of Josiah in their lamentations to this day, and made them an ordinance in Israel: and, behold, they are written in the lamentations."
          reference="2 Chronicles 35:25"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Jeremiah the prophet, already active in Judah at this point, personally composes a lament for this
            king. The chapter says singers kept repeating those laments as a lasting ordinance, a formal, recorded
            grief rather than a passing reaction.
          </p>
          <p>Chronicles closes the chapter the way it closes almost every reign, pointing to a fuller record outside itself.</p>
        </div>
        <VerseQuote
          text="Now the rest of the acts of Josiah, and his goodness, according to that which was written in the law of the LORD, And his deeds, first and last, behold, they are written in the book of the kings of Israel and Judah."
          reference="2 Chronicles 35:26 and 27"
        />
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 35 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why do the Levites kill the passover lambs here instead of each household doing it
            themselves?</strong> What the text says: verse 6 instructs the Levites to kill the passover, and verse
            11 says they did, while the priests sprinkled the blood and the Levites flayed the animals. How this is
            read: the original pattern pictured one family handling its own lamb, but a feast gathering the whole
            nation at once needed a different system to move that many people through in a single day. Chronicles
            already shows the same Levite run arrangement at Hezekiah&apos;s Passover, used there because many in
            the crowd were not properly sanctified to do it themselves.
          </p>
          <p>
            <strong>Does God really speak through Necho, a pagan Egyptian king, and is that why Josiah dies for
            ignoring him?</strong> What the text says: verse 21 has Necho claim &quot;God commanded me to make
            haste,&quot; and verse 22 says Josiah &quot;hearkened not unto the words of Necho from the mouth of
            God.&quot; How this is read: the chronicler&apos;s own wording treats Necho&apos;s claim as genuine
            without softening it, an uncomfortable detail Scripture does not explain further. It does not say why
            God would speak through a foreign king instead of a prophet already active in Judah, only that
            Josiah&apos;s death follows directly from refusing to listen.
          </p>
          <p>
            <strong>Which Passover was actually greater, Hezekiah&apos;s in 2 Chronicles 30 or Josiah&apos;s
            here?</strong> What the text says: 2 Chronicles 30:26 says Hezekiah&apos;s feast had no equal since
            Solomon, and this chapter&apos;s verse 18 says Josiah&apos;s had no equal since Samuel. How this is
            read: Samuel&apos;s lifetime reaches back before Israel even had a king, further back than
            Hezekiah&apos;s comparison does, so the two statements are not contradictory, each true against the
            stretch of history the writer chose for it, with Josiah&apos;s measured against the longer stretch.
          </p>
          <p>
            <strong>Was Josiah&apos;s death a punishment for disobeying Necho, or simply the cost of a battlefield
            decision?</strong> What the text says: the chapter states plainly that he would not turn back and was
            then struck by archers, with no verse here naming his death a direct judgment the way some other kings&apos;
            deaths are explicitly labeled. How this is read: Chronicles lets the sequence speak for itself, a
            warning given, a warning refused, a death that follows, without the writer adding the kind of blunt
            verdict given to a king like Ahab. The connection is left for the reader to draw from the order of
            events itself.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 35
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 35:3</h3>
        <VerseQuote
          text="Put the holy ark in the house which Solomon the son of David king of Israel did build; it shall not be a burden upon your shoulders: serve now the LORD your God, and his people Israel,"
          reference="2 Chronicles 35:3"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A command that only makes sense if the ark had been displaced, a quiet sign of how far temple neglect had
          gone before Josiah started putting things back in their place.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 35:7</h3>
        <VerseQuote
          text="And Josiah gave to the people, of the flock, lambs and kids, all for the passover offerings, for all that were present, to the number of thirty thousand, and three thousand bullocks: these were of the king's substance."
          reference="2 Chronicles 35:7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          One king personally funding thirty three thousand animals for a feast that belonged to everyone, not just
          his own household.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 35:18</h3>
        <VerseQuote
          text="And there was no passover like to that kept in Israel from the days of Samuel the prophet; neither did all the kings of Israel keep such a passover as Josiah kept, and the priests, and the Levites, and all Judah and Israel that were present, and the inhabitants of Jerusalem."
          reference="2 Chronicles 35:18"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verdict the whole chapter has been building toward, a feast measured against a stretch of history
          longer than almost any other comparison in this book.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 35:21</h3>
        <VerseQuote
          text="What have I to do with thee, thou king of Judah? I come not against thee this day, but against the house wherewith I have war: for God commanded me to make haste: forbear thee from meddling with God, who is with me, that he destroy thee not."
          reference="2 Chronicles 35:21"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A warning from the one source Josiah never expected one to come from, and the one warning in this entire
          reign he does not heed.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 35:25</h3>
        <VerseQuote
          text="And Jeremiah lamented for Josiah: and all the singing men and the singing women spake of Josiah in their lamentations to this day, and made them an ordinance in Israel: and, behold, they are written in the lamentations."
          reference="2 Chronicles 35:25"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Grief formal enough that a prophet composes it and a nation keeps repeating it, for a king whose reform
          never had the chance to finish on his own terms.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 35
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 35 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Josiah keeps the greatest Passover Chronicles says Israel had seen since the days of Samuel the prophet,
          giving tens of thousands of animals alongside his officials and organizing priests, Levites, singers and
          porters into their exact places. Later the same year, Necho king of Egypt marches north and warns Josiah
          not to interfere, claiming the warning comes from God. Josiah disguises himself, fights anyway at
          Megiddo, is struck by archers, and dies, mourned by the whole nation and lamented by Jeremiah.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How did Josiah die?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 23 says archers shot him at the battle of Megiddo while he fought Necho of Egypt in disguise. His
          servants moved him to a second chariot and carried him to Jerusalem, where he died from the wound.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Josiah fight Necho if Necho told him not to?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 20 says Necho was marching to fight a different enemy at Charchemish, not Judah, and verse 21 has
          him explicitly say so. Verse 22 only says Josiah would not turn his face from him and disguised himself
          to fight regardless, without the text giving Josiah&apos;s own reasoning for insisting on the battle.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Necho&apos;s warning really from God?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The chapter&apos;s own wording in verse 22 calls it &quot;the words of Necho from the mouth of God,&quot;
          treating the claim as genuine rather than correcting it. Scripture does not explain further why a pagan
          king carried a true warning this one time.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is &quot;the lamentations&quot; mentioned in 2 Chronicles 35:25?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 25 describes a collection of laments composed for Josiah, kept and repeated as an ordinance. This
          is not the Old Testament book of Lamentations, which mourns Jerusalem&apos;s destruction decades later
          under a different king and is not about Josiah at all.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why is Josiah&apos;s Passover compared to Samuel instead of Solomon?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 18 reaches back to Samuel, a time before Israel had a king at all, further back than{" "}
          <ArticleLink href="/blog/2-chronicles-30-explained">Hezekiah&apos;s Passover</ArticleLink>, which 2
          Chronicles 30:26 measures only against Solomon. The chapter is making the largest claim it can for how
          far this particular feast outranked anything recent.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How many animals did Josiah give for the Passover?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 7 lists Josiah personally giving 30,000 lambs and kids and 3,000 bullocks. Verses 8 and 9 add
          2,600 small cattle and 300 oxen from the temple princes, then 5,000 small cattle and 500 oxen from the
          chief Levites, for more than 41,000 animals total.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did the Levites kill the passover lambs instead of the people themselves?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 6 instructs the Levites to kill the passover, and verse 11 confirms they did. A nationwide gathering
          needed an organized system rather than each household managing its own lamb, the same arrangement
          Chronicles already describes at Hezekiah&apos;s Passover for anyone not properly sanctified.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does 2 Chronicles 35 differ from 2 Kings 23&apos;s account?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          <ArticleLink href="/blog/2-kings-23-explained">2 Kings 23</ArticleLink> mentions Josiah&apos;s Passover in
          a single verse and spends far less space on the gift of animals or the roles of priests, Levites and
          singers that fill this chapter. Both accounts agree on the battle at Megiddo and the mourning that
          followed, with Chronicles giving by far the fuller picture of the feast itself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is the main lesson of 2 Chronicles 35?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          That a life of real obedience does not guarantee protection from every danger outside it, and that a true
          warning can come from a source nobody would expect, which makes refusing to hear it no safer than never
          receiving it at all.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 35 holds the best feast this book has described in generations and the sudden death of the king who ran it, in the same twenty seven verses.</p>
          <p>
            📌 <strong>Faithfulness in one area does not cover every area.</strong> Josiah organized a Passover
            with more order and generosity than almost any king before him, and it did not shield him from a
            battlefield decision gone wrong.
          </p>
          <p>
            📌 <strong>A true warning does not need to come from an expected voice.</strong> Necho was a pagan king
            marching toward a different war entirely, and the chapter still calls his warning &quot;the mouth of
            God.&quot;
          </p>
          <p>
            📌 <strong>Public, organized worship still mattered, even this close to the end.</strong> Josiah spent
            careful effort on priestly courses, animal counts and seating arrangements for singers, not because the
            feast needed to be impressive, but because obedience still took the same shape it always had.
          </p>
          <p>You are probably not marching toward anyone&apos;s battlefield this week.</p>
          <p>So here is your one next step.</p>
          <p>Ask whether you have ever waved off a true warning only because of who it came from, the way Josiah waved off Necho.</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
