import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-kings-12-explained", {
  title: "2 Kings 12 Explained: Joash Repairs the Temple, Then Pays Off Hazael",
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

export default function TwoKingsTwelveExplainedPage() {
  return (
    <BlogPostShell
      slug="2-kings-12-explained"
      title={<>📖 2 Kings 12 Explained: Joash Repairs the Temple, Then Pays Off Hazael</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A boy who was hidden in a temple for six years grows up to fix the building that hid him.</p>
            <p>Then, decades later, he empties that same building&apos;s treasury to buy off an invading army.</p>
            <p>
              <strong>2 Kings 12 explained</strong> is the story of Jehoash of Judah&apos;s whole reign, from a
              careful childhood under a faithful priest to a death at the hands of his own servants. The chapter
              moves from a broken building, to an honest fix, to a king who eventually spent his integrity the
              same way he once spent other people&apos;s offerings.
            </p>
            <p>Maybe you have watched someone&apos;s faith look strong for years, right up until the person who held them steady was gone.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does the first plan to repair the temple fail completely?</li>
            <li>❓ What does a chest with a hole in the lid have to do with honesty?</li>
            <li>❓ Why does a king who guarded the temple&apos;s money so carefully later hand it all to an enemy?</li>
            <li>❓ Why do his own servants turn on him at the end?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Verse 2 qualifies Jehoash&apos;s whole record with five words that turn out to matter
              more than they first look: &quot;wherein Jehoiada the priest instructed him.&quot;</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: a failed repair plan, a working one, a
              chest nobody had to watch, a threat from Syria that the temple&apos;s own treasures end up paying
              for, and a king&apos;s death that this chapter states plainly but does not fully explain.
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
            <ArticleLink href="/blog/2-kings-11-explained">2 Kings 11</ArticleLink> ended with a seven year old
            boy on Judah&apos;s throne, rescued as a baby from his own grandmother&apos;s massacre and hidden in
            the temple for six years before the priest Jehoiada finally crowned him. That chapter called him
            Jehoash and Joash almost interchangeably, the same king under two spellings of one name, and this
            chapter keeps doing the same thing. Jehoiada did not step away once the crown was on. He kept
            teaching the boy he had hidden and raised, and 2 Kings 12 opens with exactly what that teaching
            produced, and with what it did not reach.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Kings 12 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A King Raised by a Priest (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with the length of a reign and a verdict on it, both in one breath.</p>
        </div>
        <VerseQuote
          text="And Jehoash did that which was right in the sight of the LORD all his days wherein Jehoiada the priest instructed him."
          reference="2 Kings 12:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Read that sentence slowly. It does not simply say Jehoash did right. It says he did right
            <strong> for as long as Jehoiada was instructing him</strong>. Scripture rarely hands out a
            compliment with its own built in limit attached this clearly. The verse is not accusing Jehoash of
            anything yet. It is just honest about where his faithfulness was anchored.
          </p>
          <p>The very next verse names the one thing even this good king never got around to fixing.</p>
        </div>
        <VerseQuote
          text="But the high places were not taken away: the people still sacrificed and burnt incense in the high places."
          reference="2 Kings 12:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The high places were local hilltop worship sites, many of them left over from Canaanite worship
            long before Israel ever had kings. Removing them meant a direct fight with ordinary people&apos;s
            habits, not just with a palace full of Baal worshippers the way the previous chapter described.
            Almost every king
            in this part of Kings who is called good gets the exact same qualifier. Doing right by God and
            fully dismantling what everyone around you is used to doing are not automatically the same project.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. A Plan to Fix the Temple Fails (verses 4 to 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jehoash notices a real problem and hands it to the right people, on paper.</p>
        </div>
        <VerseQuote
          text="And Jehoash said to the priests, All the money of the dedicated things that is brought into the house of the LORD, even the money of every one that passeth the account, the money that every man is set at, and all the money that cometh into any man's heart to bring into the house of the LORD, Let the priests take it to them, every man of his acquaintance: and let them repair the breaches of the house, wheresoever any breach shall be found."
          reference="2 Kings 12:4 and 5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Three different kinds of money are named here. Dedicated gifts, a required payment tied to being
            counted, and whatever a person freely chose to bring. All of it was meant to fund the same repairs.
            The plan Jehoash sets up is simple on paper: let each priest collect from people he already knows,
            and let that same priest fix whatever breach he finds in the building.
          </p>
          <p>It does not work.</p>
        </div>
        <VerseQuote
          text="But it was so, that in the three and twentieth year of king Jehoash the priests had not repaired the breaches of the house."
          reference="2 Kings 12:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Twenty three years pass before anyone admits the plan failed.</strong> That is not a
            short oversight. A whole generation of priests collected money meant for repairs, and the temple
            kept sitting with the same unfixed breaches the entire time. The text never says the money was
            stolen. It simply states the obvious result: scattering the job across many individual priests,
            with nobody checking whether the work actually got done, meant nobody&apos;s specific job it was.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. The Chest at the Altar Door (verses 7 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jehoash finally confronts the men he put in charge, and the fix he lands on changes everything about how the money moves.</p>
        </div>
        <VerseQuote
          text="Then king Jehoash called for Jehoiada the priest, and the other priests, and said unto them, Why repair ye not the breaches of the house? now therefore receive no more money of your acquaintance, but deliver it for the breaches of the house."
          reference="2 Kings 12:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The priests agree to the correction without a recorded argument.</strong> Verse 8 says
            they consented both to stop collecting from their own acquaintances and to stop handling the
            repairs themselves. Jehoiada, the same man who crowned this king and had been instructing him since
            childhood, does not defend the old system. He lets it go.
          </p>
          <p>What replaces it is one simple piece of carpentry.</p>
        </div>
        <VerseQuote
          text="But Jehoiada the priest took a chest, and bored a hole in the lid of it, and set it beside the altar, on the right side as one cometh into the house of the LORD: and the priests that kept the door put therein all the money that was brought into the house of the LORD."
          reference="2 Kings 12:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 A chest with a hole in the lid, set in the open, at the entrance everyone already walked through.
            No priest takes money home to his own acquaintance anymore. It goes straight into a box in full
            view, and the doorkeepers, not the collecting priests, are the ones who put it in.
          </p>
          <p>When the chest fills up, two specific officials open it together.</p>
        </div>
        <VerseQuote
          text="And it was so, when they saw that there was much money in the chest, that the king's scribe and the high priest came up, and they put up in bags, and told the money that was found in the house of the LORD."
          reference="2 Kings 12:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The king&apos;s scribe and the high priest count it together, not either man alone. The fix for
            twenty three years of nothing getting done was never a harsher threat. It was a system where the
            money could actually be seen, counted, and tracked by more than one person at a time.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Builders Who Did Not Need to Be Watched (verses 11 to 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Once the money is counted, it goes straight to the people doing the actual work.</p>
        </div>
        <VerseQuote
          text="And they gave the money, being told, into the hands of them that did the work, that had the oversight of the house of the LORD: and they laid it out to the carpenters and builders, that wrought upon the house of the LORD, And to masons, and hewers of stone, and to buy timber and hewed stone to repair the breaches of the house of the LORD, and for all that was laid out for the house to repair it."
          reference="2 Kings 12:11 and 12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Carpenters, builders, masons, stone cutters, timber, and cut stone. This is the same kind of skilled
            crew{" "}
            <ArticleLink href="/blog/1-kings-6-explained">Solomon once hired to build this temple</ArticleLink>{" "}
            in the first place, generations earlier, now hired again just to keep the same building standing.
          </p>
          <p>One detail about what this money was not used for is just as telling as what it was used for.</p>
        </div>
        <VerseQuote
          text="Howbeit there were not made for the house of the LORD bowls of silver, snuffers, basons, trumpets, any vessels of gold, or vessels of silver, of the money that was brought into the house of the LORD: But they gave that to the workmen, and repaired therewith the house of the LORD."
          reference="2 Kings 12:13 and 14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ No new gold bowls, no new silver trumpets, nothing decorative. Every coin went into structure, not
            display. A building with broken walls does not need prettier furniture inside it, and this chapter
            is careful to say so in plain terms.
          </p>
          <p>Then comes the detail that explains why the system finally worked.</p>
        </div>
        <VerseQuote
          text="Moreover they reckoned not with the men, into whose hand they delivered the money to be bestowed on workmen: for they dealt faithfully."
          reference="2 Kings 12:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Nobody audited these particular men, and the text tells you exactly why: they dealt
            faithfully.</strong> That is not the same as saying no accounting ever happened in this chapter. The
            scribe and the high priest still counted every bag at the chest. The overseers paying the workmen
            simply earned enough trust that nobody felt the need to double check them too. Trust was given where
            it had already been proven, not handed out automatically to everyone the money passed through.
          </p>
          <p>One category of money is kept completely separate from all of this.</p>
        </div>
        <VerseQuote
          text="The trespass money and sin money was not brought into the house of the LORD: it was the priests'."
          reference="2 Kings 12:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Trespass and sin offerings belonged to the priests by a much older rule, going back to the law
            given through Moses, and this chapter does not fold that money into the building fund just because
            it happened to be convenient. Even in the middle of fixing a careless system, this chapter does not
            blur a line the law had already drawn.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Hazael&apos;s Threat and the Temple Stripped Bare (verses 17 and 18)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Years after the chest and the careful bookkeeping, a very different kind of pressure lands on
            Jerusalem.
          </p>
        </div>
        <VerseQuote
          text="Then Hazael king of Syria went up, and fought against Gath, and took it: and Hazael set his face to go up to Jerusalem."
          reference="2 Kings 12:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ This is the same{" "}
            <ArticleLink href="/blog/2-kings-8-explained">
              Hazael that Elisha once wept over before Hazael ever held a throne
            </ArticleLink>
            , the same king{" "}
            <ArticleLink href="/blog/2-kings-10-explained">
              whose armies had already cut Israel&apos;s own territory down to size
            </ArticleLink>{" "}
            in the north. Now that same threat turns south, toward Judah, toward the very city where Jehoash
            rules.
          </p>
          <p>Jehoash&apos;s answer to the threat is immediate, and it reaches straight back into the treasury this chapter just spent sixteen verses describing.</p>
        </div>
        <VerseQuote
          text="And Jehoash king of Judah took all the hallowed things that Jehoshaphat, and Jehoram, and Ahaziah, his fathers, kings of Judah, had dedicated, and his own hallowed things, and all the gold that was found in the treasures of the house of the LORD, and in the king's house, and sent it to Hazael king of Syria: and he went away from Jerusalem."
          reference="2 Kings 12:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The same temple that had just been patched together through faithful bookkeeping and a
            chest nobody had to watch is now emptied out to pay an invader to leave.</strong> The text does not
            say Jehoash prayed first, or asked Elisha for a word from the LORD the way other kings in these
            chapters did when an army showed up. It simply records what he gave and what it bought him: Hazael
            turns around and goes home. A building that was carefully, faithfully restored becomes, a few
            verses later, a bargaining chip.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. A King Who Outlived the Priest Who Raised Him (verses 19 to 21)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes fast, almost abruptly, on the man it spent the whole time describing.</p>
        </div>
        <VerseQuote
          text="And his servants arose, and made a conspiracy, and slew Joash in the house of Millo, which goeth down to Silla."
          reference="2 Kings 12:20"
        />
        <VerseQuote
          text="For Jozachar the son of Shimeath, and Jehozabad the son of Shomer, his servants, smote him, and he died; and they buried him with his fathers in the city of David: and Amaziah his son reigned in his stead."
          reference="2 Kings 12:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 2 Kings states the bare fact: his own servants killed him. It does not explain why here. 2
            Chronicles 24 fills in what happened in between. After Jehoiada died, Jehoiada&apos;s own son
            Zechariah stood up and rebuked Jehoash for abandoning the LORD, and Jehoash had him stoned to death
            in the very courtyard of the temple his father had spent a lifetime serving.
          </p>
        </div>
        <VerseQuote
          text="Thus Joash the king remembered not the kindness which Jehoiada his father had done to him, but slew his son."
          reference="2 Chronicles 24:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>The man who guarded a chest of donated money so carefully could not hold on to the
            kindness of the one who raised him.</strong> 2 Chronicles 24:25 adds the detail 2 Kings leaves out:
            his own servants struck him down &quot;for the blood of the sons of Jehoiada the priest.&quot; The
            assassination this chapter states in two bare verses was, in the fuller account, a reckoning for a
            murder Jehoash himself had ordered.
          </p>
          <p>
            A king crowned as a child because one family refused to let David&apos;s line die ends his reign
            killed by the people closest to him, and his own son Amaziah inherits a throne his father had spent
            forty years trying to steady.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Kings 12 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Was Jehoash&apos;s faithfulness ever really his own, or only Jehoiada&apos;s?</strong> What
            the text says: verse 2 ties his right conduct specifically to the stretch of time &quot;wherein
            Jehoiada the priest instructed him,&quot; and this chapter never records Jehoash doing wrong while
            Jehoiada was alive. How this is read: 2 Kings 12 does not accuse Jehoash of hypocrisy during
            Jehoiada&apos;s lifetime; the obedience recorded here looks real. 2 Chronicles 24 is where the
            picture darkens, once Jehoiada is gone and Jehoash turns away. Read together, the two accounts
            suggest a faithfulness that was genuine but was also leaning on someone else&apos;s walk with God
            more than it had ever been tested on its own.
          </p>
          <p>
            <strong>Was it right for Jehoash to empty the temple&apos;s treasures to pay off Hazael, after
            guarding that same money so carefully earlier in the chapter?</strong> What the text says: verse 18
            states plainly what he sent and to whom, with no divine command quoted either approving or
            condemning it, and no word from a prophet recorded around the decision. How this is read: Scripture
            elsewhere shows kings facing similar threats either trusting the LORD directly, as Hezekiah later
            does in 2 Kings 19, or reaching for a political solution instead. This chapter does not spell out a
            verdict on Jehoash&apos;s choice. It simply places the careful stewardship of verses 9 through 16
            right next to the costly payoff of verse 18, and lets the contrast speak for itself.
          </p>
          <p>
            <strong>Why do 2 Kings 12:21 and 2 Chronicles 24:26 name Jehoash&apos;s assassins differently?</strong>{" "}
            What the text says: 2 Kings calls them Jozachar son of Shimeath and Jehozabad son of Shomer; 2
            Chronicles calls them Zabad son of Shimeath and Jehozabad son of Shimrith, and adds that their
            mothers were an Ammonite woman and a Moabite woman. How this is read: small spelling and name
            variations between Kings and Chronicles show up in several places across the Old Testament, most
            likely from the two books drawing on different source records or from small copying differences
            over centuries of transmission. The core fact both books agree on without any variation is the one
            that matters most here: it was Jehoash&apos;s own servants who killed him.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Kings 12
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Kings 12:2</h3>
        <VerseQuote
          text="And Jehoash did that which was right in the sight of the LORD all his days wherein Jehoiada the priest instructed him."
          reference="2 Kings 12:2"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A compliment with its own limit built right into the sentence. The rest of the chapter, and the rest
          of Jehoash&apos;s life, slowly reveal exactly how much weight that limit was carrying.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Kings 12:9</h3>
        <VerseQuote
          text="But Jehoiada the priest took a chest, and bored a hole in the lid of it, and set it beside the altar, on the right side as one cometh into the house of the LORD: and the priests that kept the door put therein all the money that was brought into the house of the LORD."
          reference="2 Kings 12:9"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          One piece of simple carpentry fixes what twenty three years of good intentions never did. Honesty
          grew easier the moment the money became visible to everyone instead of private to a few.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Kings 12:15</h3>
        <VerseQuote
          text="Moreover they reckoned not with the men, into whose hand they delivered the money to be bestowed on workmen: for they dealt faithfully."
          reference="2 Kings 12:15"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Trust here was not handed out blindly. It was the result of faithfulness already proven, which is a
          very different thing than simply assuming the best about everyone handling the money.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Kings 12:18</h3>
        <VerseQuote
          text="And Jehoash king of Judah took all the hallowed things that Jehoshaphat, and Jehoram, and Ahaziah, his fathers, kings of Judah, had dedicated, and his own hallowed things, and all the gold that was found in the treasures of the house of the LORD, and in the king's house, and sent it to Hazael king of Syria: and he went away from Jerusalem."
          reference="2 Kings 12:18"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The same treasury the chapter just spent sixteen verses carefully safeguarding gets handed to an
          invading king instead of trusted to the LORD who owned it in the first place.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 24:25</h3>
        <VerseQuote
          text="And when they were departed from him, (for they left him in great diseases,) his own servants conspired against him for the blood of the sons of Jehoiada the priest, and slew him on his bed, and he died: and they buried him in the city of David, but they buried him not in the sepulchres of the kings."
          reference="2 Chronicles 24:25"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The fuller account behind 2 Kings 12&apos;s two bare verses. A king who once guarded a temple chest so
          carefully is finally undone by blood he spilled himself, inside the very courts he once repaired.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Kings 12
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 2 Kings 12?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jehoash of Judah reigns well under the priest Jehoiada&apos;s instruction and sets out to repair
          damage to the temple. The first plan, letting individual priests collect and fix it themselves, fails
          for twenty three years. A second plan, a chest at the altar door counted by the king&apos;s scribe and
          the high priest, works, and faithful workmen repair the building without anyone needing to audit
          them. Years later, facing an invasion from Hazael of Syria, Jehoash strips the temple and his own
          palace of their treasures to pay him off, and the chapter ends with Jehoash murdered by his own
          servants.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Jehoash, or Joash, of Judah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He was the boy king rescued as an infant and hidden in the temple for six years during his
          grandmother Athaliah&apos;s reign, crowned at seven, and raised under the instruction of the priest
          Jehoiada who had saved him. He
          reigned forty years in Jerusalem, repaired the temple early in his reign, and was eventually killed by
          his own servants.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does this chapter call him both Jehoash and Joash?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Both names refer to the same king. 2 Kings uses Jehoash more often in the earlier part of his story
          and switches to the shorter form Joash later, a pattern that also shows up with other kings in this
          period. Nothing in the text marks a change in identity, only a variation in how his name gets
          written.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What were the high places Jehoash left standing?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Local hilltop worship sites, many dating back before Israel had kings at all, where people sacrificed
          and burned incense outside the temple in Jerusalem. Verse 3 notes that even under a king doing right
          in the LORD&apos;s eyes, ordinary people kept using them. Removing them meant confronting deeply
          settled habits, not just a corrupt palace.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did the first temple repair plan fail?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 4 through 6 describe a system where each priest collected money from people he personally knew
          and was expected to use it on repairs himself. The text does not say the money was stolen, only that
          twenty three years passed with the breaches still unrepaired, a result spreading responsibility
          across many individuals with no shared accountability tends to produce.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why didn&apos;t the workmen have to give an account of the money?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 15 says plainly it was because they dealt faithfully. This did not mean no accounting happened
          anywhere in the process. The scribe and the high priest still counted the money when the chest was
          opened. The specific men who paid the workmen had simply already proven trustworthy enough that a
          second layer of checking was not needed for them.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Jehoash send the temple&apos;s treasures to Hazael?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 17 and 18 say Hazael had just taken Gath and set his sights on Jerusalem next. Jehoash answered
          the threat by handing over hallowed things dedicated by earlier kings, his own hallowed things, and
          all the gold in both the temple and the palace treasuries, and Hazael withdrew. The text records the
          transaction without commenting on whether it was wise.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was Jehoash killed by his own servants?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          2 Kings 12:20 and 21 only state that his servants conspired against him. 2 Chronicles 24 explains the
          reason: after Jehoiada died, Jehoash had Jehoiada&apos;s son Zechariah stoned for rebuking him, and 2
          Chronicles 24:25 says his servants later killed him specifically to avenge that blood.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Jehoash buried with honor?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          2 Kings 12:21 simply says he was buried with his fathers in the city of David. 2 Chronicles 24:25 adds
          a detail 2 Kings leaves out: he was buried in the city of David, but not in the sepulchres reserved
          specifically for the kings, a quiet distinction marking how his reign actually ended.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does 2 Kings 12 connect to the rest of Scripture?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It continues the story of the Davidic line{" "}
          <ArticleLink href="/blog/2-samuel-7-explained">God promised David</ArticleLink> and that{" "}
          <ArticleLink href="/blog/2-kings-11-explained">2 Kings 11</ArticleLink> nearly saw erased. Jehoash
          survives, repairs the temple his ancestor Solomon built, and still hands the throne on to his son
          Amaziah, keeping that same promised line alive even through a reign that ended in betrayal rather than
          triumph.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Kings 12 tells one king&apos;s whole life in twenty one verses, and almost none of it is wasted.</p>
          <p>
            📌 <strong>Faithfulness borrowed from someone else&apos;s walk with God is real, but it is not the
            same as a faith that has been tested on its own.</strong> Jehoash did right for as long as Jehoiada
            was there to teach him. What happened once that teaching stopped is the question the rest of his
            story answers.
          </p>
          <p>
            📌 <strong>Integrity with what belongs to God does not need threats. It needs visibility.</strong> A
            chest in plain sight did more for honesty than two decades of trusting people to police themselves
            in private.
          </p>
          <p>
            📌 <strong>Careful stewardship in one season does not guarantee a right heart in the next.</strong>{" "}
            The same hands that counted every coin for the temple&apos;s repair later emptied its treasury to
            buy off an enemy, and later still spilled blood inside its own courts.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Ask honestly whether your own faith right now is standing on your own walk with God, or mostly on
            someone else&apos;s. Jehoash never got the chance to answer that question until it was already too
            late to change the ending.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
