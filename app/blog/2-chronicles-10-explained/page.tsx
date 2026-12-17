import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-10-explained", {
  title: "2 Chronicles 10 Explained: One Answer Splits the Kingdom",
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

export default function TwoChroniclesTenExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-10-explained"
      title={<>📖 2 Chronicles 10 Explained: One Answer Splits the Kingdom</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A new king gets three days to think over one simple request. He spends them asking the wrong people for advice.</p>
            <p>
              <strong>2 Chronicles 10 explained</strong> is the chapter where everything Solomon built in the last nine chapters
              comes apart in a single afternoon. Rehoboam, Solomon&apos;s son, travels north to be crowned, and instead of a
              coronation he gets a petition. One answer later, ten of Israel&apos;s twelve tribes walk away from David&apos;s
              house for good, and they never come back.
            </p>
            <p>Maybe you have always heard this chapter summed up as &quot;Rehoboam was arrogant,&quot; and left it there.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ What exactly did the people ask Rehoboam to change?</li>
            <li>❓ Why did he ignore the old men and listen to his friends instead?</li>
            <li>❓ What does &quot;my little finger shall be thicker than my father&apos;s loins&quot; even mean?</li>
            <li>❓ And if verse 15 says the cause was of God, was Rehoboam ever really free to answer differently?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter is nineteen verses long, and it undoes forty years of a kingdom Solomon spent his whole reign building.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the crowd that gathers at Shechem, the request they bring,
              the two sets of counsel Rehoboam weighs against each other, the answer he actually gives, and the moment ten
              tribes walk away and never look back.
            </p>
            <p>Read it slowly. Almost every verse in this chapter is somebody making a choice, and most of them get it wrong.</p>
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
            <ArticleLink href="/blog/2-chronicles-9-explained">2 Chronicles 9</ArticleLink> closed out forty years of
            Solomon&apos;s reign in two sentences: he died, was buried in the city of David, and his son Rehoboam took the
            throne. No fanfare, no warning that anything was about to go wrong. Chronicles never even pauses to ask what kind
            of king Rehoboam would be.
          </p>
          <p>
            📌 <strong>Chapter 9 ends with a throne changing hands. Chapter 10 shows what that throne is actually worth once
            the man sitting on it opens his mouth.</strong> What Chronicles leaves unsaid here, the reason this request was
            coming at all, is a story it never tells directly. <ArticleLink href="/blog/1-kings-11-explained">1 Kings
            11</ArticleLink> is where a prophet named Ahijah tears his own robe into twelve pieces and hands ten of them to a
            man named Jeroboam, telling him plainly that ten tribes would one day be his. Chronicles assumes its readers
            already know that scene. This chapter is where the prophecy stops being words and starts being history.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 10 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Coronation and an Unexpected Face in the Crowd (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with what should have been a simple formality.</p>
        </div>
        <VerseQuote
          text="And Rehoboam went to Shechem: for to Shechem were all Israel come to make him king."
          reference="2 Chronicles 10:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Notice where this happens.</strong> Not Jerusalem, David&apos;s city, but Shechem, up in the hill
            country of Ephraim, a place with its own history going back to Abraham and Jacob. Rehoboam travels north to be
            crowned, which already tells you the northern tribes expected to be asked something, not simply told who their
            king would be.
          </p>
          <p>Then a name shows up that has not appeared since Solomon&apos;s own reign.</p>
        </div>
        <VerseQuote
          text="And it came to pass, when Jeroboam the son of Nebat, who was in Egypt, whither he had fled from the presence of Solomon the king, heard it, that Jeroboam returned out of Egypt."
          reference="2 Chronicles 10:2"
        />
        <VerseQuote
          text="And they sent and called him. So Jeroboam and all Israel came and spake to Rehoboam, saying,"
          reference="2 Chronicles 10:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Jeroboam had fled to Egypt years earlier after Solomon tried to kill him for the exact prophecy mentioned
            above. He does not come back to seize a throne by force. The people send for him and bring him into the
            negotiation themselves, which means by this point Jeroboam is not a rumor or a threat on the horizon. He is
            already the man the northern tribes trust to speak for them.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. One Demand, and Three Days to Answer It (verses 4 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The request itself is not a threat and not a demand for independence. It is a specific, limited ask.</p>
        </div>
        <VerseQuote
          text="Thy father made our yoke grievous: now therefore ease thou somewhat the grievous servitude of thy father, and his heavy yoke that he put upon us, and we will serve thee."
          reference="2 Chronicles 10:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Read the end of that sentence again. &quot;And we will serve thee.&quot;</strong> This is not a
            rebellion in progress. It is an offer of loyalty with one condition attached. The forced labor and heavy taxation
            that paid for Solomon&apos;s building program, the same program{" "}
            <ArticleLink href="/blog/2-chronicles-8-explained">chapter 8</ArticleLink> had already shown fell on conquered
            peoples rather than Israelites doing manual labor, still cost ordinary Israelite families plenty in taxes and
            service. They are asking Rehoboam to lighten it, not to let them go.
          </p>
        </div>
        <VerseQuote
          text="And he said unto them, Come again unto me after three days. And the people departed."
          reference="2 Chronicles 10:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>👀 Three days is a reasonable amount of time to actually think. What Rehoboam does with it is the real story.</p>
        </div>
        <VerseQuote
          text="And king Rehoboam took counsel with the old men that had stood before Solomon his father while he yet lived, saying, What counsel give ye me to return answer to this people?"
          reference="2 Chronicles 10:6"
        />
        <VerseQuote
          text="And they spake unto him, saying, If thou be kind to this people, and please them, and speak good words to them, they will be thy servants for ever."
          reference="2 Chronicles 10:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 These are men who actually watched Solomon govern, who saw up close what forty years of taxation and labor
            cost the people underneath all that gold. Their advice is not complicated. Be kind now, and you keep their
            loyalty forever. It is the exact opposite of what Rehoboam is about to choose.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A Second Opinion, and the Answer That Follows It (verses 8 to 14)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Instead of settling the matter, Rehoboam goes looking for a different answer.</p>
        </div>
        <VerseQuote
          text="But he forsook the counsel which the old men gave him, and took counsel with the young men that were brought up with him, that stood before him."
          reference="2 Chronicles 10:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>&quot;Brought up with him&quot; is the detail worth slowing down on.</strong> These are not wise men
            with decades of watching a kingdom run. They are Rehoboam&apos;s own childhood friends, men who grew up inside
            the same palace, with no more experience governing than he has. He is not seeking better advice. He is seeking
            agreement.
          </p>
        </div>
        <VerseQuote
          text="And he said unto them, What advice give ye that we may return answer to this people, which have spoken to me, saying, Ease somewhat the yoke that thy father did put upon us?"
          reference="2 Chronicles 10:9"
        />
        <VerseQuote
          text="And the young men that were brought up with him spake unto him, saying, Thus shalt thou answer the people that spake unto thee, saying, Thy father made our yoke heavy, but make thou it somewhat lighter for us; thus shalt thou say unto them, My little finger shall be thicker than my father's loins."
          reference="2 Chronicles 10:10"
        />
        <VerseQuote
          text="For whereas my father put a heavy yoke upon you, I will put more to your yoke: my father chastised you with whips, but I will chastise you with scorpions."
          reference="2 Chronicles 10:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The boast about his little finger being thicker than his father&apos;s loins is a crude way of claiming he can
            out muscle Solomon without even trying. Whips were tools for driving animals or laborers. Scorpions, in this
            context, most likely means whips fitted with barbs or metal points, a deliberately worse image than the thing it
            is replacing. The young men are not suggesting Rehoboam manage the labor burden more wisely. They are telling him
            to threaten to make it crueler, on the theory that fear will hold the kingdom together better than kindness
            would.
          </p>
          <p>Three days later, the crowd returns for their answer, and Rehoboam gives them the second one.</p>
        </div>
        <VerseQuote
          text="So Jeroboam and all the people came to Rehoboam on the third day, as the king bade, saying, Come again to me on the third day."
          reference="2 Chronicles 10:12"
        />
        <VerseQuote
          text="And the king answered them roughly; and king Rehoboam forsook the counsel of the old men,"
          reference="2 Chronicles 10:13"
        />
        <VerseQuote
          text="And answered them after the advice of the young men, saying, My father made your yoke heavy, but I will add thereto: my father chastised you with whips, but I will chastise you with scorpions."
          reference="2 Chronicles 10:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Rehoboam does not soften the young men&apos;s words. He repeats them almost exactly, to the people&apos;s
            faces.</strong> Having two sets of counsel to weigh only matters if the king is actually weighing them. Verse 13
            says plainly that he forsook the old men&apos;s counsel, which means this was a decision, not an accident. He
            heard wisdom and chose cruelty on purpose.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. &quot;The Cause Was of God&quot; (verse 15)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>One verse steps back from the scene to explain what was really happening underneath it.</p>
        </div>
        <VerseQuote
          text="So the king hearkened not unto the people: for the cause was of God, that the LORD might perform his word, which he spake by the hand of Ahijah the Shilonite to Jeroboam the son of Nebat."
          reference="2 Chronicles 10:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 This single sentence is doing two things at once, and both are true at the same time. Rehoboam made a real
            choice, with real counsel in front of him that he rejected on purpose. And that same choice fit exactly inside a
            word God had already spoken to Ahijah, naming Jeroboam as the man who would one day rule ten tribes. Scripture
            does not treat Rehoboam&apos;s pride as a puppet string God pulled. It treats his pride as the very thing God
            had already said would happen, worked out through a decision that was genuinely his own.
          </p>
          <p>
            📌 <strong>God&apos;s plan did not need Rehoboam to be forced into foolishness. It only needed him to be left to
            his own character, and his own character did the rest.</strong>
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Kingdom Splits, and It Never Heals (verses 16 to 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The people&apos;s response comes immediately, and it is final.</p>
        </div>
        <VerseQuote
          text="And when all Israel saw that the king would not hearken unto them, the people answered the king, saying, What portion have we in David? and we have none inheritance in the son of Jesse: every man to your tents, O Israel: and now, David, see to thine own house. So all Israel went to their tents."
          reference="2 Chronicles 10:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;What portion have we in David&quot; renounces the single covenant that had held the tribes
            together since David&apos;s own rise to power.</strong> This is not a tax complaint anymore. It is ten tribes
            declaring, in the same breath, that the dynasty God himself promised David would stand forever now rules over
            Judah alone, as far as they are concerned.
          </p>
        </div>
        <VerseQuote
          text="But as for the children of Israel that dwelt in the cities of Judah, Rehoboam reigned over them."
          reference="2 Chronicles 10:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 One line marks the new boundary. Judah, and whoever happened to live inside its cities, stays under
            Rehoboam. Everyone else has already left in the previous verse.
          </p>
        </div>
        <VerseQuote
          text="Then king Rehoboam sent Hadoram that was over the tribute; and the children of Israel stoned him with stones, that he died. But king Rehoboam made speed to get him up to his chariot, to flee to Jerusalem."
          reference="2 Chronicles 10:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Rehoboam&apos;s first move after the crowd walks out is to send the exact official in charge of the
            forced labor and tribute he just promised to increase.</strong> It reads almost like he still thinks this is a
            negotiation he can win by showing strength. The crowd stones Hadoram to death on the spot, and Rehoboam himself
            barely escapes in his own chariot. The king who threatened scorpions cannot even keep his own tax collector
            alive, let alone hold the kingdom together.
          </p>
        </div>
        <VerseQuote
          text="And Israel rebelled against the house of David unto this day."
          reference="2 Chronicles 10:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;Unto this day&quot; is the Chronicler writing generations later, long after Rehoboam, still describing
            the split as a present, unhealed reality. What took one bad answer to create lasted for the rest of the Old
            Testament. The northern and southern kingdoms never reunite under one throne again.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 10 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>If verse 15 says the cause was of God, did Rehoboam actually have a real choice?</strong> What the text
            says: verse 15 states plainly that Rehoboam would not listen to the people, and in the same sentence says this
            served God&apos;s already spoken word to Ahijah. How this is read: the chapter never suggests God overrode
            Rehoboam&apos;s will or made him say anything he did not already intend to say. Rehoboam had two sets of counsel
            in front of him and chose the cruel one on purpose, after rejecting the kind one by name in verse 13. Most
            readers take this as God&apos;s plan working through a real human choice rather than replacing one, the same
            pattern seen elsewhere in Scripture where God&apos;s sovereignty and a person&apos;s own responsibility sit
            side by side without canceling each other out.
          </p>
          <p>
            <strong>Was Hadoram in verse 18 the same man called Adoram in 1 Kings 12 and Adoniram earlier in Solomon&apos;s
            reign?</strong> What the text says: 2 Chronicles 10:18 names him Hadoram,{" "}
            <ArticleLink href="/blog/1-kings-12-explained">1 Kings 12:18</ArticleLink> names the same official Adoram in the
            same scene, and 1 Kings 4:6 and 5:14 name a man named Adoniram over the very same tribute and labor force under
            Solomon. How this is read: these are widely read as spelling variations of one name rather than three different
            men, since all three references describe the identical office, over the tribute and forced labor, at the same
            point in the kingdom&apos;s history. Hebrew names with this kind of shortened or lengthened form are common
            elsewhere in the Old Testament, and nothing in the text suggests three separate officials filled this exact same
            role back to back.
          </p>
          <p>
            <strong>Could Rehoboam have kept the kingdom together if he had followed the old men&apos;s advice
            instead?</strong> What the text says: the old men promise in verse 7 that kindness now would buy loyalty
            forever, and nothing in the chapter states that outcome was already impossible before Rehoboam answered. How
            this is read: Ahijah&apos;s prophecy in{" "}
            <ArticleLink href="/blog/1-kings-11-explained">1 Kings 11</ArticleLink> had already named Jeroboam as the future
            ruler of ten tribes before Rehoboam ever reached Shechem, which many readers take as settling that some division
            was coming regardless of which answer Rehoboam gave. Others note the text never actually says the old
            men&apos;s path was doomed to fail, only that Rehoboam never tried it. Either way, the specific, humiliating way
            the split happened, a stoned official and a king fleeing his own capital, was Rehoboam&apos;s own doing, whatever
            was already determined about the outcome itself.
          </p>
          <p>
            <strong>Why does Chronicles assume its readers already know who Ahijah the Shilonite is and what he
            prophesied?</strong> What the text says: verse 15 names Ahijah and references a word he spoke to Jeroboam, but
            Chronicles itself never narrates that scene anywhere in its own pages. How this is read: Chronicles was written
            after the exile, for a Jewish community that already had the books of Samuel and Kings as known Scripture.
            The Chronicler regularly assumes that background rather than repeating it, focusing instead on the temple, the
            Davidic throne, and worship, the threads most relevant to his own original readers rebuilding their identity
            after Babylon. Leaving Ahijah&apos;s backstory out is not an oversight. It is the Chronicler trusting his
            audience to already know it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 10
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 10:4</h3>
        <VerseQuote
          text="Thy father made our yoke grievous: now therefore ease thou somewhat the grievous servitude of thy father, and his heavy yoke that he put upon us, and we will serve thee."
          reference="2 Chronicles 10:4"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A request for mercy with an offer of loyalty attached, not a declaration of rebellion. What follows makes the
          lost opportunity in this verse impossible to miss.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 10:11</h3>
        <VerseQuote
          text="For whereas my father put a heavy yoke upon you, I will put more to your yoke: my father chastised you with whips, but I will chastise you with scorpions."
          reference="2 Chronicles 10:11"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Advice built entirely on fear, aimed at a people who had just asked for the opposite, and the exact words
          Rehoboam repeats to their faces three days later.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 10:15</h3>
        <VerseQuote
          text="So the king hearkened not unto the people: for the cause was of God, that the LORD might perform his word, which he spake by the hand of Ahijah the Shilonite to Jeroboam the son of Nebat."
          reference="2 Chronicles 10:15"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A human choice and a divine word fulfilled in the very same sentence, with neither one canceling out the
          other.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 10:16</h3>
        <VerseQuote
          text="What portion have we in David? and we have none inheritance in the son of Jesse: every man to your tents, O Israel: and now, David, see to thine own house."
          reference="2 Chronicles 10:16"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Ten tribes renouncing David&apos;s own dynasty in one breath, over a tax dispute that never needed to end this
          way.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 10:19</h3>
        <VerseQuote text="And Israel rebelled against the house of David unto this day." reference="2 Chronicles 10:19" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The Chronicler writing generations later, still describing one afternoon&apos;s damage as unhealed in his own
          present day.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 10
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 10 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Rehoboam travels to Shechem to be crowned king after his father Solomon&apos;s death, and the people ask him to
          lighten the heavy taxation and labor from Solomon&apos;s reign. Rehoboam rejects his elders&apos; advice to be
          kind, follows his friends&apos; advice to threaten something worse, and ten of the twelve tribes immediately
          abandon David&apos;s dynasty for good.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did the kingdom of Israel split in two?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          On the surface, Rehoboam&apos;s refusal to ease the people&apos;s heavy taxes and forced labor, choosing his
          young friends&apos; harsh advice over his elders&apos; gentle counsel, triggered the split in verses 13 and 14.
          Verse 15 adds that this also fulfilled a word God had already spoken through Ahijah the prophet.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Jeroboam in this chapter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          A former official under Solomon who fled to Egypt after Solomon tried to kill him once a prophet named Ahijah
          named him as the future ruler of ten tribes. The people bring him back and send him to speak for them, which
          shows he was already their trusted representative before the crowning ever took place.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;my little finger shall be thicker than my father&apos;s loins&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is a boast, recorded in verse 10, claiming that Rehoboam&apos;s smallest, weakest part would be a heavier
          burden than Solomon&apos;s full strength ever was. It is his young friends&apos; way of telling him to sound more
          intimidating than his own father, not less.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What were whips and scorpions in verse 11?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Whips were ordinary tools used to drive laborers or animals. Scorpions most likely refers to whips fitted with
          barbs or metal points, a deliberately crueler image meant to threaten worse treatment than Solomon had already
          imposed.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Does verse 15 mean God made Rehoboam give a bad answer?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The verse says the cause was of God so that his earlier word through Ahijah would be fulfilled, but Rehoboam
          still makes a real decision, rejecting wise counsel he had actually heard. Most readers take this as God&apos;s
          plan working through Rehoboam&apos;s own pride rather than overriding his will.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Hadoram, and why was he stoned?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 18 names him as the official over Solomon&apos;s tribute and forced labor system. Rehoboam sends him to the
          rebelling tribes right after they walk away, and the people stone him to death, likely as the clearest symbol
          they could find of exactly the burden they had just rejected.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did only the tribe of Judah stay loyal to Rehoboam?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 17 states that Rehoboam kept only the Israelites already living in the cities of Judah. The other ten
          tribes had already renounced David&apos;s house in verse 16, leaving Judah as the one tribe whose own territory
          and king were the same.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does this chapter connect to what happens next?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          2 Chronicles 11 opens with Rehoboam gathering an army of a hundred and eighty thousand men to force the ten
          tribes back under his rule, until a prophet named Shemaiah tells him plainly that the split was from the LORD
          and he obeys, calling off the war before it starts.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 10 is short, and almost nothing in it is subtle.</p>
          <p>
            📌 <strong>Advice is only worth having if you are actually willing to take it.</strong> Rehoboam asked two
            groups of people what to do and only ever intended to follow the one that told him what he already wanted to
            hear.
          </p>
          <p>
            📌 <strong>God&apos;s plan and a person&apos;s own choices are not in competition in this chapter.</strong>{" "}
            Verse 15 holds both at once: a word God had already spoken, and a decision Rehoboam genuinely made for
            himself.
          </p>
          <p>
            📌 <strong>Pride does not usually announce itself as pride.</strong> It showed up here dressed as strength, as
            advice from friends who meant well, and it cost a kingdom that four whole chapters of Scripture had just
            finished building.
          </p>
          <p>You are probably not choosing between two kingdoms this week. But you are probably choosing, somewhere, between the counsel that is easy to hear and the counsel that is actually true.</p>
          <p>So here is your one next step.</p>
          <p>Think of the last piece of advice you rejected because it was inconvenient, and ask honestly whether the person giving it sounded more like the old men in this chapter, or the young ones.</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
