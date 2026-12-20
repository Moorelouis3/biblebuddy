import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-25-explained", {
  title: "2 Chronicles 25 Explained: The King Who Bowed to a Defeated God",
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

export default function TwoChroniclesTwentyFiveExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-25-explained"
      title={<>📖 2 Chronicles 25 Explained: The King Who Bowed to a Defeated God</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Amaziah wins the biggest battle of his reign, marches home, and then kneels down in front of the gods that just lost it.</p>
            <p>
              <strong>2 Chronicles 25 explained</strong> is the story of a king the Bible sums up in a single blunt
              sentence before his reign even gets going: he did what was right, but not with his whole heart. Everything
              that follows in this chapter is that sentence playing out, choice by choice, until it costs him his
              kingdom, his temple, and finally his life.
            </p>
            <p>Maybe you know what it is like to obey God on the parts that are easy and quietly keep one room shut off from Him.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does a king who follows the law of Moses in one verse turn around and bow to idols a few verses later?</li>
            <li>❓ What made Amaziah pay for a hundred thousand soldiers he was told to send home?</li>
            <li>❓ Why would anyone worship a god that had just lost a war?</li>
            <li>❓ And why does a king who just won in the south go pick a fight in the north he was warned not to start?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This is a chapter about a divided heart, and about how a king can get real obedience and real
              rebellion exactly right, on the exact same afternoon.</strong>
            </p>
            <p>
              Here is the chapter in order: the mercy Amaziah shows his father&apos;s killers&apos; children, the hired
              army he pays for and then sends home angry, the costly victory over Edom in the valley of salt, the
              gods he brings back from that very battlefield to worship, the prophet he threatens into silence, the
              war he picks with Israel out of pride, and the fifteen quiet years that end in a conspiracy.
            </p>
            <p>Read it as a warning about what still belongs to you even after you have said yes to God.</p>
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
            <ArticleLink href="/blog/2-chronicles-24-explained">2 Chronicles 24</ArticleLink> ended with Joash dead in
            his own bed, killed by his own servants for the blood of Jehoiada&apos;s sons, and buried in the city of
            David but denied a place among the kings. The two men named as his killers, Zabad and Jehozabad, were
            themselves sons of foreign mothers, an Ammonitess and a Moabitess, serving inside a palace that had
            already drifted far from the temple Joash once repaired.
          </p>
          <p>
            📌 <strong>Amaziah inherits that throne with a debt already attached to it.</strong> His first act as king,
            the very first thing 2 Chronicles 25 records him doing, is deciding what to do about the men who killed
            his father.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 25 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Right in the Sight of the LORD, But Not With a Perfect Heart (verses 1 to 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Chronicles opens Amaziah&apos;s reign the same way it opened his father&apos;s, with a number and a name.</p>
        </div>
        <VerseQuote
          text="Amaziah was twenty and five years old when he began to reign, and he reigned twenty and nine years in Jerusalem. And his mother's name was Jehoaddan of Jerusalem."
          reference="2 Chronicles 25:1"
        />
        <VerseQuote
          text="And he did that which was right in the sight of the LORD, but not with a perfect heart."
          reference="2 Chronicles 25:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>That second verse is the key to the whole chapter.</strong> Unlike his father Joash, whose good
            years depended entirely on Jehoiada standing beside him, Amaziah is never described as leaning on anyone
            else&apos;s faith. His problem is not that his obedience runs out once a mentor dies. It is that his
            obedience was never whole to begin with, even while he was doing the right thing.
          </p>
        </div>
        <VerseQuote
          text="Now it came to pass, when the kingdom was established to him, that he slew his servants that had killed the king his father."
          reference="2 Chronicles 25:3"
        />
        <VerseQuote
          text="But he slew not their children, but did as it is written in the law in the book of Moses, where the LORD commanded, saying, The fathers shall not die for the children, neither shall the children die for the fathers, but every man shall die for his own sin."
          reference="2 Chronicles 25:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Here is the right side of that divided heart, on full display.</strong> Amaziah has every
            political reason to wipe out the families of the men who killed his father, the way ancient kings
            regularly did. He does not. He goes back to{" "}
            <ArticleLink href="/blog/deuteronomy-24-explained">the law Moses gave centuries earlier</ArticleLink> and
            applies it exactly.
          </p>
        </div>
        <VerseQuote
          text="The fathers shall not be put to death for the children, neither shall the children be put to death for the fathers: every man shall be put to death for his own sin."
          reference="Deuteronomy 24:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Notice how precisely Chronicles matches its wording to that older command. This is not a king being
            merciful on instinct. It is a king who knows his Scripture well enough to quote it back, and who starts
            his reign by letting it overrule what he could easily have gotten away with.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Three Hundred Thousand of His Own, and a Hundred Thousand He Did Not Need (verses 5 and 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>From settling a debt of blood, Amaziah moves straight into preparing for war.</p>
        </div>
        <VerseQuote
          text="Moreover Amaziah gathered Judah together, and made them captains over thousands, and captains over hundreds, according to the houses of their fathers, throughout all Judah and Benjamin: and he numbered them from twenty years old and above, and found them three hundred thousand choice men, able to go forth to war, that could handle spear and shield."
          reference="2 Chronicles 25:5"
        />
        <VerseQuote
          text="He hired also an hundred thousand mighty men of valour out of Israel for an hundred talents of silver."
          reference="2 Chronicles 25:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Three hundred thousand of his own men is already a large army by any measure in Chronicles.</strong>{" "}
            Amaziah hires another hundred thousand anyway, and he hires them specifically from Israel, the rival
            northern kingdom that had split from Judah generations earlier and worshipped the LORD under its own
            separate, compromised system. A hundred talents of silver is not a small price. He is already spending
            heavily before a single battle has been fought, and he is spending it on help he never actually needed.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A Man of God Costs Him a Hundred Talents (verses 7 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Before the money is even spent, an unnamed man of God shows up with one specific objection.</p>
        </div>
        <VerseQuote
          text="But there came a man of God to him, saying, O king, let not the army of Israel go with thee; for the LORD is not with Israel, to wit, with all the children of Ephraim."
          reference="2 Chronicles 25:7"
        />
        <VerseQuote
          text="But if thou wilt go, do it, be strong for the battle: God shall make thee fall before the enemy: for God hath power to help, and to cast down."
          reference="2 Chronicles 25:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>The warning is not about tactics. It is about whose army this really is.</strong> Israel&apos;s
            northern kingdom had built its own rival worship system ever since it split from Judah, and the man of
            God states plainly that the LORD is not with it. Hiring their soldiers would mean going to battle
            depending on strength God had already distanced Himself from.
          </p>
          <p>Amaziah does not argue theology back. He argues money.</p>
        </div>
        <VerseQuote
          text="And Amaziah said to the man of God, But what shall we do for the hundred talents which I have given to the army of Israel? And the man of God answered, The LORD is able to give thee much more than this."
          reference="2 Chronicles 25:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>That one question tells you exactly where Amaziah&apos;s heart actually sits.</strong> He is
            not asking whether the warning is true. He is asking how to avoid losing what he already paid. The man
            of God&apos;s answer does not minimize the loss. It simply says God is not limited by the silver
            Amaziah is worried about losing.
          </p>
        </div>
        <VerseQuote
          text="Then Amaziah separated them, to wit, the army that was come to him out of Ephraim, to go home again: wherefore their anger was greatly kindled against Judah, and they returned home in great anger."
          reference="2 Chronicles 25:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Give Amaziah credit here. He does obey, fully and at real cost, sending home a hundred thousand armed
            men who leave furious and unpaid for a war they expected to fight. That obedience is about to look very
            different a few verses later, once the gods of the people he is fighting enter the picture.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Victory in the Valley of Salt, and a Bill Comes Due (verses 11 to 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With Israel&apos;s hired army gone, Amaziah leads Judah&apos;s own men south against Edom.</p>
        </div>
        <VerseQuote
          text="And Amaziah strengthened himself, and led forth his people, and went to the valley of salt, and smote of the children of Seir ten thousand."
          reference="2 Chronicles 25:11"
        />
        <VerseQuote
          text="And other ten thousand left alive did the children of Judah carry away captive, and brought them unto the top of the rock, and cast them down from the top of the rock, that they all were broken in pieces."
          reference="2 Chronicles 25:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Twenty thousand men of Seir, the descendants of Esau who settled the region later called Edom, are
            destroyed in this single engagement, ten thousand in the battle itself and ten thousand more thrown from
            a cliff after being taken captive. Chronicles reports the brutality of verse 12 without comment, the
            same flat tone it used for the stoning of Zechariah one chapter earlier.
          </p>
          <p>The victory is real. So is the cost of sending Ephraim home angry instead of simply unpaid.</p>
        </div>
        <VerseQuote
          text="But the soldiers of the army which Amaziah sent back, that they should not go with him to battle, fell upon the cities of Judah, from Samaria even unto Bethhoron, and smote three thousand of them, and took much spoil."
          reference="2 Chronicles 25:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Obeying the man of God did not make the problem disappear. It only moved where the damage
            landed.</strong> The hundred thousand Amaziah dismissed do not simply go home quietly. They raid
            Judah&apos;s own cities on the way, killing three thousand people who never went to war at all and had
            no part in hiring them. The same theology that decided{" "}
            <ArticleLink href="/blog/2-chronicles-20-explained">Jehoshaphat&apos;s battle against overwhelming odds</ArticleLink>{" "}
            runs underneath this chapter too: obedience to God is never free of cost, it simply moves the cost to
            where it belongs instead of where it is comfortable.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Gods He Just Defeated, and the Prophet He Threatened (verses 14 to 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Straight from that battlefield, Amaziah does something the chapter never explains and never excuses.</p>
        </div>
        <VerseQuote
          text="Now it came to pass, after that Amaziah was come from the slaughter of the Edomites, that he brought the gods of the children of Seir, and set them up to be his gods, and bowed down himself before them, and burned incense unto them."
          reference="2 Chronicles 25:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Read that verse slowly. These are the gods of the exact people he just finished killing.</strong>{" "}
            Scripture does not say why he wanted them, only that he carried them home himself, set them up himself,
            and bowed down to them himself. Whatever reasoning passed through Amaziah&apos;s mind, the text leaves
            it out entirely and simply records the act, the same way it let Joash&apos;s turn to idols in the
            previous chapter speak for itself without commentary.
          </p>
          <p>A prophet, unnamed like the man of God in verse 7, is sent to ask the obvious question.</p>
        </div>
        <VerseQuote
          text="Wherefore the anger of the LORD was kindled against Amaziah, and he sent unto him a prophet, which said unto him, Why hast thou sought after the gods of the people, which could not deliver their own people out of thine hand?"
          reference="2 Chronicles 25:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The prophet&apos;s logic is simple and devastating.</strong> These gods just failed to save
            the very nation that worshipped them from Amaziah&apos;s own sword. Nothing about their track record
            recommends them. Amaziah&apos;s answer is not an argument. It is a threat.
          </p>
        </div>
        <VerseQuote
          text="And it came to pass, as he talked with him, that the king said unto him, Art thou made of the king's counsel? forbear; why shouldest thou be smitten? Then the prophet forbare, and said, I know that God hath determined to destroy thee, because thou hast done this, and hast not hearkened unto my counsel."
          reference="2 Chronicles 25:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Compare Amaziah here to Amaziah back in verse 9. Facing the first man of God, he asked a practical
            question and then obeyed. Facing this one, he simply orders the prophet to stop talking. Notice too
            exactly what the prophet names as the reason for the coming destruction: not the threat against his own
            life, but that Amaziah &quot;hast not hearkened unto my counsel,&quot; the same word, counsel, that
            carried so much weight in his father&apos;s downfall one chapter earlier.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Pride Before a Fall: The Thistle and the Cedar (verses 17 to 24)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Fresh off a real battlefield victory, Amaziah decides to pick a fight he was never provoked into.</p>
        </div>
        <VerseQuote
          text="Then Amaziah king of Judah took advice, and sent to Joash, the son of Jehoahaz, the son of Jehu, king of Israel, saying, Come, let us see one another in the face."
          reference="2 Chronicles 25:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;Let us see one another in the face&quot; is a direct challenge to battle, sent to the king of
            the very nation whose hired soldiers had just raided Judah&apos;s cities. Joash of Israel answers not
            with an army first, but with a story.
          </p>
        </div>
        <VerseQuote
          text="And Joash king of Israel sent to Amaziah king of Judah, saying, The thistle that was in Lebanon sent to the cedar that was in Lebanon, saying, Give thy daughter to my son to wife: and there passed by a wild beast that was in Lebanon, and trode down the thistle."
          reference="2 Chronicles 25:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>In Joash&apos;s parable, Amaziah is the thistle demanding to marry into the cedar&apos;s
            family, and he gets crushed by something passing by that barely notices him.</strong> It is a blunt way
            of calling Judah small and overreaching without saying either word directly. Joash follows the story
            with a plain warning.
          </p>
        </div>
        <VerseQuote
          text="Thou sayest, Lo, thou hast smitten the Edomites; and thine heart lifteth thee up to boast: abide now at home; why shouldest thou meddle to thine hurt, that thou shouldest fall, even thou, and Judah with thee?"
          reference="2 Chronicles 25:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Joash names the exact problem: one real victory over Edom has gone to Amaziah&apos;s head, and he is
            about to risk Judah itself to prove something that did not need proving. Chronicles then states, as
            plainly as it ever states anything, why Amaziah does not listen.
          </p>
        </div>
        <VerseQuote
          text="But Amaziah would not hear; for it came of God, that he might deliver them into the hand of their enemies, because they sought after the gods of Edom."
          reference="2 Chronicles 25:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This is the verse that ties the whole chapter together.</strong> The defeat about to happen is
            traced directly back to verse 14, not to this challenge against Joash. The idols Amaziah brought home
            from the valley of salt are the reason named for the coming disaster. Picking the fight with Israel is
            simply the moment that disaster arrives, not its real cause.
          </p>
        </div>
        <VerseQuote
          text="So Joash the king of Israel went up; and they saw one another in the face, both he and Amaziah king of Judah, at Bethshemesh, which belongeth to Judah. And Judah was put to the worse before Israel, and they fled every man to his tent."
          reference="2 Chronicles 25:21 and 22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Judah is routed on its own ground. What follows is not a quiet retreat but a full accounting of what
            that defeat costs.
          </p>
        </div>
        <VerseQuote
          text="And Joash the king of Israel took Amaziah king of Judah, the son of Joash, the son of Jehoahaz, at Bethshemesh, and brought him to Jerusalem, and brake down the wall of Jerusalem from the gate of Ephraim to the corner gate, four hundred cubits. And he took all the gold and the silver, and all the vessels that were found in the house of God with Obededom, and the treasures of the king's house, the hostages also, and returned to Samaria."
          reference="2 Chronicles 25:23 and 24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Four hundred cubits of Jerusalem&apos;s wall torn down, the king himself captured, and the very temple
            treasures Joash his grandfather had once spent a whole chapter restoring carried off to Samaria. The gods
            Amaziah brought home from Edom could not stop any of it, and the LORD he had only partly obeyed did not
            step in to stop this defeat either.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. Fifteen More Years, and a Conspiracy at Lachish (verses 25 to 28)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Amaziah outlives the king who humiliated him, but the chapter closes with no real recovery.</p>
        </div>
        <VerseQuote
          text="And Amaziah the son of Joash king of Judah lived after the death of Joash son of Jehoahaz king of Israel fifteen years."
          reference="2 Chronicles 25:25"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Verse 26 points readers to a fuller record in the book of the kings of Judah and Israel, a source
            Chronicles cites often and that no longer survives, then the chapter ends the way so many of these
            reigns do.
          </p>
        </div>
        <VerseQuote
          text="Now after the time that Amaziah did turn away from following the LORD they made a conspiracy against him in Jerusalem; and he fled to Lachish: but they sent to Lachish after him, and slew him there. And they brought him upon horses, and buried him with his fathers in the city of Judah."
          reference="2 Chronicles 25:27 and 28"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;After the time that Amaziah did turn away from following the LORD&quot; is Chronicles
            giving its own verdict on everything that happened after verse 14.</strong> He does get to die in his
            own city, buried with his fathers rather than left out of the tombs the way Joash was. That much mercy
            holds. But the king who once applied Moses&apos; law to the letter spends his final years as a man his
            own people eventually turn on, fleeing to a fortified city that cannot keep him safe either.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 25 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why would Amaziah worship gods that had just lost a war to him?</strong> What the text says:
            verse 14 states the act without any stated reason, immediately after describing the Edomite defeat in
            verses 11 and 12. How this is read: Chronicles leaves the motive completely out, the same way it left
            out why Joash&apos;s own counselors turned him toward idols in the previous chapter. The prophet in
            verse 15 treats the choice as plainly irrational on its own terms, a god that could not save its own
            people from Amaziah has no claim to save Amaziah from anyone else. Readers are left with the irony
            stated flatly rather than explained.
          </p>
          <p>
            <strong>Is the defeat at Bethshemesh punishment for idolatry, or for the pride of challenging
            Joash?</strong> What the text says: verse 20 names the reason directly, that Amaziah would not hear
            Joash&apos;s warning &quot;because they sought after the gods of Edom,&quot; tracing the cause back to
            verse 14 rather than to the challenge itself. How this is read: the challenge to Joash is the occasion
            for the disaster, but Chronicles is explicit that the idolatry already in place is the stated reason God
            let Amaziah&apos;s judgment fail him. Pride supplies the moment. The earlier idolatry supplies the cause.
          </p>
          <p>
            <strong>Why does{" "}
            <ArticleLink href="/blog/2-kings-14-explained">2 Kings 14</ArticleLink> never mention the hired army, the
            idols from Edom, or either prophet?</strong> What the text says: 2 Kings 14 covers Amaziah&apos;s mercy
            to the conspirators&apos; children, the victory over Edom, and the challenge to Joash that ends in defeat,
            but never names the man of God in verses 7 to 10, the gods he brought home in verse 14, or the prophet
            who confronts him in verses 15 and 16. How this is read: the two accounts agree completely on every
            event both of them record. Kings, tracking the political history of both thrones, keeps the battles and
            their outcomes. Chronicles, written to teach a nation why its kings succeeded or failed spiritually,
            keeps the episodes that explain why God let this reign end the way it did, the same pattern already
            seen comparing Chronicles and Kings on{" "}
            <ArticleLink href="/blog/2-chronicles-24-explained">Joash&apos;s reign</ArticleLink> one chapter earlier.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 25
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 25:2</h3>
        <VerseQuote
          text="And he did that which was right in the sight of the LORD, but not with a perfect heart."
          reference="2 Chronicles 25:2"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that defines the entire chapter before a single event happens, a king who does right without
          ever doing it completely.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 25:9</h3>
        <VerseQuote
          text="And Amaziah said to the man of God, But what shall we do for the hundred talents which I have given to the army of Israel? And the man of God answered, The LORD is able to give thee much more than this."
          reference="2 Chronicles 25:9"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king worried about silver, answered by a promise that God is never limited by what obedience happens to
          cost.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 25:14</h3>
        <VerseQuote
          text="Now it came to pass, after that Amaziah was come from the slaughter of the Edomites, that he brought the gods of the children of Seir, and set them up to be his gods, and bowed down himself before them, and burned incense unto them."
          reference="2 Chronicles 25:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The turning point of the chapter, a victorious king bowing to the gods of the people he had just defeated,
          stated without a single word of explanation.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 25:16</h3>
        <VerseQuote
          text="Then the prophet forbare, and said, I know that God hath determined to destroy thee, because thou hast done this, and hast not hearkened unto my counsel."
          reference="2 Chronicles 25:16"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A warning given once, refused once, and recorded as the moment this reign&apos;s outcome was already
          settled.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 25:20</h3>
        <VerseQuote
          text="But Amaziah would not hear; for it came of God, that he might deliver them into the hand of their enemies, because they sought after the gods of Edom."
          reference="2 Chronicles 25:20"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Chronicles naming its own cause and effect plainly, tracing a battlefield defeat straight back to an act
          of worship committed chapters earlier in the same king&apos;s life.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 25
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 25 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Amaziah becomes king of Judah, shows mercy to his father&apos;s killers&apos; children, defeats Edom in the
          valley of salt, then brings home Edom&apos;s gods and worships them. He ignores a prophet&apos;s warning,
          picks a fight with the king of Israel out of pride, loses badly, and is eventually killed in a conspiracy
          fifteen years later.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Amaziah spare the children of the men who killed his father?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 4 says he followed the law of Moses directly, which forbids punishing children for a parent&apos;s
          crime. Rather than wipe out entire families the way many ancient kings did, Amaziah executed only the
          men responsible.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Amaziah hire soldiers from Israel, and why send them home?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He hired a hundred thousand men from Israel for a hundred talents of silver before a man of God warned him
          that the LORD was not with Israel. Amaziah sent them home despite the money already spent, and verse 10
          says they left in great anger.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happened in the valley of salt?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Amaziah led Judah&apos;s own army against the people of Seir, also called Edom, killing ten thousand in
          battle and executing another ten thousand captives by throwing them from a cliff. It was a real and
          costly victory, won without the hired army he had sent home.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Amaziah worship the gods of Edom after defeating them?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Scripture never explains his reasoning. Verse 14 simply records that he brought the Edomite gods home,
          set them up, and bowed down to them right after the battle that had just proven those gods could not
          save their own worshippers.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was the prophet that confronted Amaziah about the idols?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text never names him, calling him only a prophet sent because the LORD&apos;s anger was kindled against
          Amaziah. He asked why Amaziah would seek gods that could not even deliver their own people from Amaziah&apos;s
          hand.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;art thou made of the king&apos;s counsel&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is Amaziah demanding to know who gave the prophet permission to advise him, a threat telling the
          prophet to be silent or face punishment. The prophet obeys the order to stop speaking, but not before
          delivering God&apos;s final verdict on the king.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was the point of Joash&apos;s parable about the thistle and the cedar?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Joash compared Amaziah to a small thistle demanding marriage into a great cedar&apos;s family, only to be
          trampled by something passing by that barely noticed it. It was a pointed way of warning Amaziah that one
          victory over Edom did not make Judah a match for Israel.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Judah lose to Israel right after beating Edom?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 20 states the reason directly: Amaziah would not listen to Joash&apos;s warning because God had
          already determined to hand Judah over, on account of Amaziah seeking the gods of Edom. The military defeat
          is tied back to the earlier act of worship, not only to the decision to fight.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How did Amaziah die?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 27 says a conspiracy formed against him in Jerusalem after he turned away from following the LORD.
          He fled to the fortified city of Lachish, but his pursuers caught up with him there and killed him, fifteen
          years after his defeat at Bethshemesh.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does Chronicles say Amaziah&apos;s heart was not perfect if he obeyed the law in verse 4?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 2 states the verdict before any of his individual choices are recorded, and the rest of the chapter
          shows exactly what it meant: real obedience on the question of his father&apos;s killers, alongside real
          idolatry toward the gods he had just defeated. The chapter presents both as true of the same man.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 25 is not the story of a wicked king. It is the harder story of a mostly obedient one.</p>
          <p>
            📌 <strong>A heart can be right about one thing and wrong about another at the exact same time.</strong>{" "}
            Amaziah applied Moses&apos; law to his father&apos;s killers with real precision, then bowed down to
            defeated idols with the same hands.
          </p>
          <p>
            📌 <strong>Winning a battle is not the same as winning your own heart.</strong> The victory in the valley
            of salt did not stop Amaziah from bringing its losing gods home with him.
          </p>
          <p>
            📌 <strong>God names causes the world would never think to connect.</strong> Chronicles ties a defeat at
            Bethshemesh back to an act of worship committed on a battlefield miles away, because to God the two were
            never separate questions.
          </p>
          <p>You are probably not bowing down to a literal statue of a god you just beat in a fight.</p>
          <p>So here is your one next step.</p>
          <p>
            Look for the one area you have quietly kept out of reach even while obeying God everywhere else, and bring
            that one room into the light before it becomes the reason the rest of your obedience stops holding.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
