import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-27-explained", {
  title: "2 Chronicles 27 Explained: The Good King Nobody Remembers",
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

export default function TwoChroniclesTwentySevenExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-27-explained"
      title={<>📖 2 Chronicles 27 Explained: The Good King Nobody Remembers</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Sixteen years on the throne. Nine verses to tell the story.</p>
            <p>And almost nothing goes wrong.</p>
            <p>
              <strong>2 Chronicles 27 explained</strong> is the shortest king story in this whole stretch of Chronicles, and that
              is the point. Jotham watched his father Uzziah walk into the temple, grab a job that belonged only to the priests,
              and come out leprous for the rest of his life. Then Jotham took the throne himself and simply never did that.
            </p>
            <p>Maybe you have never heard a single thing about this king before today.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does the Bible say Jotham did right, then add that the people still did wrong?</li>
            <li>❓ What is he actually building in a chapter with no battles and no crisis?</li>
            <li>❓ Why does his age and the length of his reign get stated twice?</li>
            <li>❓ And why does his name keep showing up on page one of three different prophets?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This is one of the only times in Chronicles where a son looks straight at the exact sin that ruined his
              father, and simply refuses to repeat it.</strong>
            </p>
            <p>
              Here is the chapter in order: Jotham&apos;s introduction and the one line that separates him from Uzziah, the
              quiet note that the nation stayed corrupt even under a good king, the gates and towers and cities he builds, the
              tribute Ammon pays him for three straight years, the single sentence that explains his whole reign, and the short,
              calm ending that hands the throne to a son who will not follow his example.
            </p>
            <p>Read it as proof that a chapter does not need a disaster to matter.</p>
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
            <ArticleLink href="/blog/2-chronicles-26-explained">2 Chronicles 26</ArticleLink> ended with Uzziah living out his
            last years as a leper, shut out of the temple he had once tried to force his way further into than any king was
            allowed. That chapter already told you who was really running Judah by then: Jotham his son was over the king&apos;s
            house, judging the people of the land, while his father lived apart in isolation.
          </p>
          <p>
            📌 <strong>Jotham did not inherit a clean slate. He inherited a throne with a very recent, very public lesson
            attached to it.</strong> 2 Chronicles 27 is the record of what he did with that lesson.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 27 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. The One Line That Separates Him From His Father (verses 1 and 2)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Chronicles opens Jotham&apos;s reign with the same formula it uses for every king, a number and a name.</p>
        </div>
        <VerseQuote
          text="Jotham was twenty and five years old when he began to reign, and he reigned sixteen years in Jerusalem. His mother's name also was Jerushah, the daughter of Zadok."
          reference="2 Chronicles 27:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Then comes the sentence the rest of the chapter hangs on.</p>
        </div>
        <VerseQuote
          text="And he did that which was right in the sight of the LORD, according to all that his father Uzziah did: howbeit he entered not into the temple of the LORD. And the people did yet corruptly."
          reference="2 Chronicles 27:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Read the opening of that verse next to 2 Chronicles 26:4, where Uzziah is measured against his own father
            Amaziah. The formula is identical: a king compared to the one before him. But this time Chronicles stops to add
            one clause no earlier king in this stretch gets: <strong>howbeit he entered not into the temple of the
            LORD.</strong>
          </p>
          <p>
            📌 <strong>That is not a vague compliment. It is a direct, named correction of the exact thing that put a leprosy
            mark on Jotham&apos;s own father.</strong> Of everyone in this family&apos;s whole run of kings, Jotham is the one
            who got to watch the consequence land in person, and he is the one Chronicles specifically credits with not
            walking into that same room.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. A Good King, A Corrupt People, In the Same Sentence (verse 2 continued)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Verse 2 does not stop at praising the king. It immediately turns to everyone else.</p>
          <p>
            ⚠️ <strong>And the people did yet corruptly.</strong> Four words, tucked onto the end of a verse about a faithful
            king, and Chronicles never explains what the corruption actually was. The parallel record in{" "}
            <ArticleLink href="/blog/2-kings-15-explained">2 Kings 15</ArticleLink> fills in the gap Chronicles leaves open.
          </p>
        </div>
        <VerseQuote
          text="Howbeit the high places were not removed: the people sacrificed and burned incense still in the high places."
          reference="2 Kings 15:35"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The high places were local hilltop shrines, left over from before the temple was built, where people kept
            worshipping outside the one place God had actually chosen. Generation after generation of otherwise obedient kings
            in this line failed to tear them down. Jotham corrects his father&apos;s exact personal sin and still cannot, or
            does not, correct a habit the whole nation has carried for decades. Those are two different fights, and winning
            one does not automatically win the other.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A Builder, Without the Siege Engines (verses 3 and 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>From that one defining verse, the chapter moves straight into what Jotham actually did with his sixteen years.</p>
        </div>
        <VerseQuote
          text="He built the high gate of the house of the LORD, and on the wall of Ophel he built much."
          reference="2 Chronicles 27:3"
        />
        <VerseQuote
          text="Moreover he built cities in the mountains of Judah, and in the forests he built castles and towers."
          reference="2 Chronicles 27:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Ophel was the ridge of high ground between the temple and the rest of the city, and strengthening its wall
            protected the capital&apos;s most important corner. Compare this list to{" "}
            <ArticleLink href="/blog/2-chronicles-26-explained">everything Uzziah built one chapter earlier</ArticleLink>:
            towers, wells, farmland, and engines invented by cunning men to shoot arrows and stones from the city walls.
            Jotham&apos;s list reads like the same ambition with one piece missing. He fortifies and he builds, but nothing
            here is described as cutting edge, and nothing here is credited with making his name spread far abroad the way
            his father&apos;s inventions did.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Three Years of Tribute From Ammon (verse 5)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The only military action in the whole chapter gets a single verse, and most of that verse is about money, not the battle.</p>
        </div>
        <VerseQuote
          text="He fought also with the king of the Ammonites, and prevailed against them. And the children of Ammon gave him the same year an hundred talents of silver, and ten thousand measures of wheat, and ten thousand of barley. So much did the children of Ammon pay unto him, both the second year, and the third."
          reference="2 Chronicles 27:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 A hundred talents of silver in a single year, paid again a second year and a third, is the same figure Amaziah
            once hired a hundred thousand Israelite soldiers for in{" "}
            <ArticleLink href="/blog/2-chronicles-25-explained">2 Chronicles 25</ArticleLink>. Here it flows the other
            direction, straight into Jotham&apos;s treasury, along with enough wheat and barley to feed a kingdom through a
            hard season. Ammon is not just losing a battle. It is being made to pay for the privilege of losing, three years
            running.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Verse That Explains the Whole Reign (verse 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>One sentence steps back from the building and the tribute to name the actual cause behind all of it.</p>
        </div>
        <VerseQuote
          text="So Jotham became mighty, because he prepared his ways before the LORD his God."
          reference="2 Chronicles 27:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Put this next to 2 Chronicles 26:16, where Uzziah&apos;s own strength is the verse that describes his
            heart being lifted up to his destruction.</strong> Same family, same word for strength, two completely different
            verses attached to it. Uzziah&apos;s might became the opening pride walked through. Jotham&apos;s might is traced
            directly back to preparing his ways before the LORD first, strength as the result of staying in order with God,
            not a replacement for it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. A Short, Calm Ending, and a Son Who Will Not Follow It (verses 7 to 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes the way most of these reigns do, pointing to a fuller record that no longer survives.</p>
        </div>
        <VerseQuote
          text="Now the rest of the acts of Jotham, and all his wars, and his ways, lo, they are written in the book of the kings of Israel and Judah."
          reference="2 Chronicles 27:7"
        />
        <VerseQuote
          text="He was five and twenty years old when he began to reign, and reigned sixteen years in Jerusalem."
          reference="2 Chronicles 27:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Look closely at verse 8 against verse 1. Both give Jotham&apos;s age as twenty five and his reign as sixteen
            years, but verse 1 says <strong>twenty and five</strong> while verse 8 says <strong>five and twenty</strong>. The
            same two facts, worded in a different order, repeated a few verses apart. It reads like two separate notices about
            the same king stitched end to end rather than one smoothed account, a small seam Chronicles does not bother to
            hide.
          </p>
          <p>Then the chapter ends, quietly, the way Jotham seems to have lived.</p>
        </div>
        <VerseQuote
          text="And Jotham slept with his fathers, and they buried him in the city of David: and Ahaz his son reigned in his stead."
          reference="2 Chronicles 27:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Joash was murdered in his own bed. Amaziah fled a conspiracy and was killed at Lachish. Uzziah died a leper,
            buried apart from the other kings. Jotham simply sleeps with his fathers and is buried in the city of David,
            without a single word of scandal attached. After three straight chapters that each ended in some kind of
            disgrace, this is the first calm death in a while, and it belongs to the king who did the least to earn a
            dramatic one.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 27 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does a king who did right for sixteen years get only nine verses, while his father and son each get a
            whole chapter?</strong> What the text says: Uzziah&apos;s chapter runs twenty three verses built around his
            success and his downfall, and Ahaz&apos;s chapter after this one runs twenty seven verses built around his
            idolatry and defeat, while Jotham&apos;s entire reign is compressed into nine. How this is read: Chronicles tends
            to spend its length where there is a failure or a crisis to explain. A king who avoids his father&apos;s specific
            sin and triggers no national disaster simply gives the writer less to unpack, even though his reign was, on its
            own terms, a successful one.
          </p>
          <p>
            <strong>If Jotham did right, why does the text say the people still did corruptly?</strong> What the text says:
            verse 2 states Jotham&apos;s own obedience and the nation&apos;s corruption in the same breath, while 2 Kings
            15:35 specifies that the high places were never removed and the people kept sacrificing there. How this is read:
            a king&apos;s personal faithfulness, even faithfulness strong enough to correct his own father&apos;s named sin,
            does not by itself undo habits of worship a nation has carried for generations. Chronicles tracks the king&apos;s
            heart and the nation&apos;s condition as two separate, related, but not identical questions.
          </p>
          <p>
            <strong>Why does 2 Kings 15:37 say judgment against Judah began in Jotham&apos;s own days, if his reign itself
            stayed peaceful?</strong> What the text says: neither 2 Kings 15 nor 2 Chronicles 27 records any invasion actually
            reaching Judah while Jotham lived, yet 2 Kings 15:37 dates the start of a specific threat to his lifetime.
          </p>
        </div>
        <VerseQuote
          text="In those days the LORD began to send against Judah Rezin the king of Syria, and Pekah the son of Remaliah."
          reference="2 Kings 15:37"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            How this is read: the blow itself does not land until{" "}
            <ArticleLink href="/blog/2-kings-16-explained">Ahaz&apos;s own reign in 2 Kings 16</ArticleLink>, where Rezin and
            Pekah actually attack. A threat can be set in motion during a season that looks entirely stable on the surface,
            and only arrive once a different, weaker king is sitting on the throne to receive it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 27
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 27:2</h3>
        <VerseQuote
          text="And he did that which was right in the sight of the LORD, according to all that his father Uzziah did: howbeit he entered not into the temple of the LORD. And the people did yet corruptly."
          reference="2 Chronicles 27:2"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The clearest course correction of a named family sin anywhere in this stretch of Chronicles, and a reminder that one
          man&apos;s obedience is not the same project as a whole nation&apos;s.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 27:5</h3>
        <VerseQuote
          text="He fought also with the king of the Ammonites, and prevailed against them. And the children of Ammon gave him the same year an hundred talents of silver, and ten thousand measures of wheat, and ten thousand of barley."
          reference="2 Chronicles 27:5"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Three straight years of tribute, proof that a reign can prosper without a single dramatic scene attached to it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 27:6</h3>
        <VerseQuote
          text="So Jotham became mighty, because he prepared his ways before the LORD his God."
          reference="2 Chronicles 27:6"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The thesis of the whole chapter, and the exact opposite order of cause and effect that undid his father one chapter
          earlier.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 27:9</h3>
        <VerseQuote
          text="And Jotham slept with his fathers, and they buried him in the city of David: and Ahaz his son reigned in his stead."
          reference="2 Chronicles 27:9"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          After three chapters that each ended in murder, conspiracy, or leprosy, the quietest death in the whole sequence
          belongs to the king who gave Chronicles the least to criticize.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 27
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 27 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jotham becomes king of Judah after his father Uzziah&apos;s leprosy, reigns sixteen years, and does what is right in
          the LORD&apos;s sight without ever entering the temple the way his father wrongly did. He builds gates, cities, and
          towers, receives three years of tribute from Ammon, and dies peacefully, succeeded by his son Ahaz.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Jotham in the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jotham was king of Judah for sixteen years, the son of Uzziah and grandfather of Hezekiah through his son Ahaz. He
          had already been governing the kingdom while his leprous father lived in isolation, and he is remembered in
          Scripture as one of the more obedient kings in David&apos;s line.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why didn&apos;t Jotham enter the temple of the LORD?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 2 states it as a deliberate fact, not an accident: unlike his father Uzziah, who tried to burn incense on the
          altar and was struck with leprosy for it, Jotham stayed out of the one room in the temple reserved for priests
          alone.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;the people did yet corruptly&quot; mean in 2 Chronicles 27:2?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It means the nation&apos;s worship problems continued even with a faithful king on the throne. 2 Kings 15:35
          clarifies that the high places, local shrines outside the temple, were never removed, and people kept sacrificing
          and burning incense there.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What tribute did Ammon pay Jotham, and why?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          After Jotham defeated them in battle, the Ammonites paid him a hundred talents of silver along with ten thousand
          measures each of wheat and barley, and they paid the same amount again the second and third years, a sign of
          ongoing submission rather than a one time payment.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does 2 Chronicles 27 give Jotham&apos;s age and reign length twice?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 1 opens the chapter with his age and years reigned, and verse 8 repeats the same two facts near the end,
          worded in a slightly different order. It looks like two separate royal notices about Jotham placed back to back
          rather than combined into one.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does it mean that Jotham &quot;prepared his ways before the LORD&quot;?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 6 names this as the reason Jotham grew strong, putting his obedience before his success rather than after it.
          It is the direct opposite of his father Uzziah, whose own strength is the verse that describes his heart turning
          toward pride.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why is Jotham mentioned in Isaiah, Hosea, and Micah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Isaiah 1:1 opens by naming Uzziah, Jotham, Ahaz, and Hezekiah as the kings he prophesied under, and Hosea and Micah
          both open their own books the same way. Jotham&apos;s quiet sixteen years fall inside the span of ministry of
          several major prophets, even though none of their books describe him directly.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does judgment against Judah begin &quot;in the days of&quot; Jotham if he was faithful?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          2 Kings 15:37 dates the start of Syria and Israel&apos;s hostility toward Judah to Jotham&apos;s reign, but the
          actual invasion does not strike until his son Ahaz is king. A threat can begin forming during a stable, faithful
          reign and still land on whoever is in power once it finally arrives.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How did Jotham die, and who became king after him?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 9 says he slept with his fathers and was buried in the city of David, with no mention of conspiracy, disease,
          or disgrace. His son Ahaz succeeded him, and Ahaz&apos;s own reign, covered in the next chapter, goes a completely
          different direction.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 27 is easy to skip past. Nine verses, no crisis, no name you already recognize.</p>
          <p>
            📌 <strong>Watching someone else&apos;s consequence can do the work your own failure usually has to do.</strong>{" "}
            Jotham never had to lose a battle with his own health to learn what Uzziah&apos;s leprosy already taught him for
            free.
          </p>
          <p>
            📌 <strong>Your own obedience and the condition around you are not the same project.</strong> Jotham corrected his
            father&apos;s exact sin and the nation kept its high places anyway. Fixing yourself is not the same work as
            fixing everyone near you.
          </p>
          <p>
            📌 <strong>A quiet life is not a wasted one.</strong> Jotham gets fewer verses than almost anyone else in this
            family, and he is also the one who dies without a single scandal attached to his name.
          </p>
          <p>You probably are not about to repeat your father&apos;s exact mistake inside an actual temple.</p>
          <p>So here is your one next step.</p>
          <p>
            Name the one specific failure you watched up close in someone else&apos;s life, and ask whether you have actually
            built a different habit around it, or only avoided the one scene you happened to witness.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
