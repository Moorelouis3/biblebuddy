import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-kings-14-explained", {
  title: "2 Kings 14 Explained: Amaziah's Fall and Jeroboam II's Rise",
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

export default function TwoKingsFourteenExplainedPage() {
  return (
    <BlogPostShell
      slug="2-kings-14-explained"
      title={<>📖 2 Kings 14 Explained: Amaziah&apos;s Fall and Jeroboam II&apos;s Rise</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A king wins a real war, then picks a fight he was never going to win.</p>
            <p>A dying prophet&apos;s nation gets handed its best king in a generation, and he is one of the worst men to ever wear Israel&apos;s crown.</p>
            <p>
              <strong>2 Kings 14 explained</strong> is a chapter about two kings who both get real success and both squander some part of it, and about a God who keeps rescuing a nation that keeps failing Him.
            </p>
            <p>Maybe you have had a win go to your head right before it cost you something.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Amaziah spare his father&apos;s murderers&apos; children when earlier kings never would have?</li>
            <li>❓ What is the point of the strange fable about a thistle and a cedar tree?</li>
            <li>❓ Why does a king who just won a real victory over Edom pick a fight he cannot win?</li>
            <li>❓ How does Israel get rescued under a king the text flatly calls evil?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter names a law from Moses, keeps it exactly, and then watches a king break a completely different kind of law anyway: the one about knowing when a win is big enough.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: Amaziah&apos;s careful justice, his victory over Edom, the fable a rival king sends him, the war he loses anyway, two deaths, a sixteen year old crowned, and a wicked king God still uses to save a dying nation.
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
            <ArticleLink href="/blog/2-kings-13-explained">2 Kings 13</ArticleLink> closed the ministry of Elisha,
            the king of Israel weeping over him with the same words Elisha once cried over Elijah, and ended with
            Jehoash of Israel recovering cities from Syria exactly three times, no more, because of how he had
            handled Elisha&apos;s final prophecy. That same chapter named the man Jehoash fought for those cities:
            Amaziah, king of Judah, son of the Jehoash who was <ArticleLink href="/blog/2-kings-12-explained">once a boy hidden in the temple</ArticleLink> and later murdered by his own servants. 2 Kings 14 is where that
            fight between the two kings named Jehoash and Amaziah is finally told in full, and where both of their
            stories run to their ends.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Kings 14 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A King Who Does Right, Not Fully Right (verses 1 to 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens in Judah, with the son of the murdered Jehoash taking the throne.</p>
        </div>
        <VerseQuote
          text="In the second year of Joash son of Jehoahaz king of Israel reigned Amaziah the son of Joash king of Judah. He was twenty and five years old when he began to reign, and reigned twenty and nine years in Jerusalem."
          reference="2 Kings 14:1 and 2"
        />
        <VerseQuote
          text="And he did that which was right in the sight of the LORD, yet not like David his father: he did according to all things as Joash his father did."
          reference="2 Kings 14:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;Right, yet not like David&quot; is one of the most careful compliments this book ever pays a
            king. Amaziah is not a disaster. He is also not the full standard. His father repaired the temple under
            Jehoiada&apos;s teaching, and Amaziah inherits that same pattern, good but second hand, measured against
            David instead of simply measured as good.
          </p>
          <p>The one failure the text names right away tells you where that gap actually lives.</p>
        </div>
        <VerseQuote
          text="Howbeit the high places were not taken away: as yet the people did sacrifice and burnt incense on the high places."
          reference="2 Kings 14:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ The high places were local worship sites, left over from Canaanite religion, where Judah kept
            burning incense to the LORD outside the one place He had actually chosen. Every king of Judah this
            book has called good so far shares this same unfinished edge. Right worship toward the right God, done
            in the wrong place, still was not the obedience God asked for.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Mercy Written Into Law (verses 5 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Once Amaziah is secure on the throne, he deals with the men who killed his father.</p>
        </div>
        <VerseQuote
          text="And it came to pass, as soon as the kingdom was confirmed in his hand, that he slew his servants which had slain the king his father."
          reference="2 Kings 14:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            That much is simple justice for a murdered king. What Amaziah does next is the verse worth slowing
            down for.
          </p>
        </div>
        <VerseQuote
          text="But the children of the murderers he slew not: according unto that which is written in the book of the law of Moses, wherein the LORD commanded, saying, The fathers shall not be put to death for the children, nor the children be put to death for the fathers; but every man shall be put to death for his own sin."
          reference="2 Kings 14:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Amaziah quotes the law word for word, and he actually keeps it, even when keeping it costs
            him the easier, more common move of wiping out an entire family to be safe.</strong> The law he is
            quoting is <ArticleLink href="/blog/deuteronomy-24-explained">the same rule Moses gave Israel generations earlier</ArticleLink>: guilt belongs to the person who sinned, not to their children. Plenty of ancient
            kings executed whole households to remove any future revenge. Amaziah had the power to do that here,
            and the text makes a point of telling you he did not.
          </p>
          <p>His next move is a real military success, not a borrowed one.</p>
        </div>
        <VerseQuote
          text="He slew of Edom in the valley of salt ten thousand, and took Selah by war, and called the name of it Joktheel unto this day."
          reference="2 Kings 14:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Selah means &quot;rock&quot; in Hebrew, and many connect this fortified site to the region later
            known as Petra, though the exact location is debated. Amaziah renames it Joktheel after capturing it, the
            way a conqueror marks territory as his own. This is a genuine win against a genuine enemy, won by a
            king who has just shown real restraint toward his own people.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. The Fable of the Thistle and the Cedar (verses 8 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Flush with that victory, Amaziah sends a challenge north, to the king of Israel.</p>
        </div>
        <VerseQuote
          text="Then Amaziah sent messengers to Jehoash, the son of Jehoahaz son of Jehu, king of Israel, saying, Come, let us look one another in the face."
          reference="2 Kings 14:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;Look one another in the face&quot; is this book&apos;s idiom for a military challenge, not a
            friendly visit. Amaziah is daring Jehoash to fight. Jehoash answers with a fable instead of an army.
          </p>
        </div>
        <VerseQuote
          text="And Jehoash the king of Israel sent to Amaziah king of Judah, saying, The thistle that was in Lebanon sent to the cedar that was in Lebanon, saying, Give thy daughter to my son to wife: and there passed by a wild beast that was in Lebanon, and trode down the thistle."
          reference="2 Kings 14:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 A cedar is tall, strong timber. A thistle is a low, thorny weed with no real standing to propose
            marriage between its family and a cedar&apos;s. Jehoash is calling Amaziah the thistle, and himself
            the cedar, and warning that the thistle gets crushed by the first wild animal that passes, long before
            any wedding happens. This is{" "}
            <ArticleLink href="/blog/judges-9-explained">the same kind of tree fable Jotham once told about Abimelech</ArticleLink>, a story form Scripture uses more than once to say something true without a single
            direct insult.
          </p>
          <p>Then Jehoash drops the fable and says exactly what he means.</p>
        </div>
        <VerseQuote
          text="Thou hast indeed smitten Edom, and thine heart hath lifted thee up: glory of this, and tarry at home: for why shouldest thou meddle to thy hurt, that thou shouldest fall, even thou, and Judah with thee?"
          reference="2 Kings 14:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Jehoash names the exact problem out loud: a real victory has lifted Amaziah&apos;s heart
            past what the victory actually earned him.</strong> &quot;Tarry at home&quot; is almost gentle advice,
            an offer to let Amaziah keep his win and walk away. He does not take it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Pride Meets Its Match at Beth-shemesh (verses 11 to 14)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The warning lands and gets ignored in the very next verse.</p>
        </div>
        <VerseQuote
          text="But Amaziah would not hear. Therefore Jehoash king of Israel went up; and he and Amaziah king of Judah looked one another in the face at Bethshemesh, which belongeth to Judah."
          reference="2 Kings 14:11"
        />
        <VerseQuote
          text="And Judah was put to the worse before Israel; and they fled every man to their tents."
          reference="2 Kings 14:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Judah does not just lose. It routs, on its own ground, the exact outcome Jehoash&apos;s fable
            already predicted. The cost of that loss lands directly on Jerusalem itself.
          </p>
        </div>
        <VerseQuote
          text="And Jehoash king of Israel took Amaziah king of Judah, the son of Jehoash the son of Ahaziah, at Bethshemesh, and came to Jerusalem, and brake down the wall of Jerusalem from the gate of Ephraim unto the corner gate, four hundred cubits."
          reference="2 Kings 14:13"
        />
        <VerseQuote
          text="And he took all the gold and silver, and all the vessels that were found in the house of the LORD, and in the treasures of the king's house, and hostages, and returned to Samaria."
          reference="2 Kings 14:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Four hundred cubits of broken wall and an emptied temple treasury, all from a fight nobody
            made Amaziah start.</strong> His father Jehoash had already stripped that same treasury once to pay
            off Hazael of Syria. Now a second king named Jehoash empties what was left of it, this time by force,
            because Amaziah picked a fight the previous chapter had already shown him Israel could win.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Two Deaths and a Sixteen Year Old King (verses 15 to 21)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes both kings&apos; stories in quick succession, starting with Jehoash of Israel.</p>
        </div>
        <VerseQuote
          text="And Jehoash slept with his fathers, and was buried in Samaria with the kings of Israel; and Jeroboam his son reigned in his stead."
          reference="2 Kings 14:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Amaziah outlives the king who humiliated him by fifteen years, but his own ending is no better than
            his father&apos;s.
          </p>
        </div>
        <VerseQuote
          text="Now they made a conspiracy against him in Jerusalem: and he fled to Lachish; but they sent after him to Lachish, and slew him there."
          reference="2 Kings 14:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ The text never says who conspired or why, the same silence it kept over{" "}
            <ArticleLink href="/blog/2-kings-12-explained">his father Jehoash&apos;s murder</ArticleLink>. Two
            kings of Judah in a row, father and son, both die at the hands of their own people instead of in
            battle or in bed. Whatever Beth-shemesh cost Amaziah in armies and treasure, it seems to have cost him
            something at home too that this chapter does not spell out.
          </p>
        </div>
        <VerseQuote
          text="And all the people of Judah took Azariah, which was sixteen years old, and made him king instead of his father Amaziah."
          reference="2 Kings 14:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Azariah is better known elsewhere in Scripture by a second name, Uzziah, the same double naming
            this family has already shown with Jehoash and Joash. A teenager now holds Judah&apos;s throne,
            inheriting a broken wall and an emptied treasury from the father who lost them.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. An Evil King God Still Uses to Save Israel (verses 23 to 29)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter turns north one last time, to the son Jehoash left on Israel&apos;s throne.</p>
        </div>
        <VerseQuote
          text="In the fifteenth year of Amaziah the son of Joash king of Judah Jeroboam the son of Joash king of Israel began to reign in Samaria, and reigned forty and one years."
          reference="2 Kings 14:23"
        />
        <VerseQuote
          text="And he did that which was evil in the sight of the LORD: he departed not from all the sins of Jeroboam the son of Nebat, who made Israel to sin."
          reference="2 Kings 14:24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Forty one years is one of the longest reigns in either kingdom, and the verdict on it is the same
            flat sentence every king since{" "}
            <ArticleLink href="/blog/2-kings-9-explained">Jehu&apos;s line took the throne</ArticleLink> has
            received: evil, still chasing the golden calves the first Jeroboam set up. Yet the very next verses
            describe one of the best stretches Israel has had in generations.
          </p>
        </div>
        <VerseQuote
          text="He restored the coast of Israel from the entering of Hamath unto the sea of the plain, according to the word of the LORD God of Israel, which he spake by the hand of his servant Jonah, the son of Amittai, the prophet, which was of Gathhepher."
          reference="2 Kings 14:25"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This Jonah, son of Amittai, is the same Jonah the book of Jonah is named after.</strong> Long
            before the fish and Nineveh, he was already a working prophet in Israel, and his word here is the one
            God uses to explain why a wicked king&apos;s borders grow instead of shrink.
          </p>
        </div>
        <VerseQuote
          text="For the LORD saw the affliction of Israel, that it was very bitter: for there was not any shut up, nor any left, nor any helper for Israel."
          reference="2 Kings 14:26"
        />
        <VerseQuote
          text="And the LORD said not that he would blot out the name of Israel from under heaven: but he saved them by the hand of Jeroboam the son of Joash."
          reference="2 Kings 14:27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Verse 26 gives the reason in plain words: Israel&apos;s suffering, not Israel&apos;s goodness. God
            had not yet decided to erase the nation&apos;s name, so He rescued it, and the hand He used to do the
            rescuing belonged to a man the very same paragraph just called evil. This chapter does not resolve the
            tension between those two facts. It simply states both of them, back to back, and lets them stand.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Kings 14 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Was Amaziah right to challenge Jehoash, given that the fable turned out to be true?</strong> What
            the text says: verse 10 records Jehoash naming the exact danger, a heart lifted up past what the
            victory over Edom earned, and offering Amaziah an easy way out, staying home with the win he already
            had. Verse 11 says Amaziah would not hear it. How this is read: the text does not leave this one open.
            Scripture elsewhere repeatedly warns that pride goes before a fall, and this chapter is one of the
            plainest illustrations of that pattern it ever gives: a real victory, followed by an unnecessary
            challenge, followed by a defeat that costs far more than the first win gained. The lesson is not that
            Amaziah should have doubted his own victory over Edom. It is that a true win does not automatically
            qualify someone for the next fight they want to pick.
          </p>
          <p>
            <strong>Why does the law in verse 6 forbid killing a murderer&apos;s children, when other parts of the
            Old Testament describe whole households being judged together?</strong> What the text says: verse 6
            quotes Deuteronomy&apos;s law directly, that each person is put to death for their own sin, not for a
            parent&apos;s or a child&apos;s. How this is read: the cases that look different, such as Achan&apos;s
            family in Joshua 7, involve a household that shared directly in hiding the sin itself, not punishment
            for a relative&apos;s separate crime. Amaziah&apos;s own servants killed his father; nothing in the
            text suggests their children took part. The law Amaziah quotes and keeps is specifically about not
            holding a child guilty for a parent&apos;s separate act, and 2 Kings 14 shows a king choosing to follow
            that law even when breaking it would have been easier and safer for him.
          </p>
          <p>
            <strong>How can God rescue Israel through a king the same chapter calls evil?</strong> What the text
            says: verse 24 states Jeroboam&apos;s sin plainly, and verse 27, right after it, states just as plainly
            that God saved Israel by his hand because of the nation&apos;s bitter affliction, not because of
            anything Jeroboam or Israel had done to deserve it. How this is read: the text frames this as God&apos;s
            mercy operating independently of the moral quality of the instrument He chooses to use. It does not
            call Jeroboam&apos;s success a reward for his character, and it does not pretend his idolatry away
            either. Both stand, side by side, exactly as written.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Kings 14
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Kings 14:6</h3>
        <VerseQuote
          text="But the children of the murderers he slew not: according unto that which is written in the book of the law of Moses, wherein the LORD commanded, saying, The fathers shall not be put to death for the children, nor the children be put to death for the fathers; but every man shall be put to death for his own sin."
          reference="2 Kings 14:6"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king with the power to wipe out his enemies&apos; entire families instead quotes Moses and keeps the
          law, even though breaking it would have cost him nothing politically.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Kings 14:10</h3>
        <VerseQuote
          text="Thou hast indeed smitten Edom, and thine heart hath lifted thee up: glory of this, and tarry at home: for why shouldest thou meddle to thy hurt, that thou shouldest fall, even thou, and Judah with thee?"
          reference="2 Kings 14:10"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A rival king names pride by its exact shape, a real win mistaken for permission to start a fight it
          never earned, and offers a way out that goes unheard.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Kings 14:12</h3>
        <VerseQuote
          text="And Judah was put to the worse before Israel; and they fled every man to their tents."
          reference="2 Kings 14:12"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The fable&apos;s warning comes true in one short verse. A whole army scatters home from a fight its own
          king picked, and could have simply declined.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Kings 14:26 and 27</h3>
        <VerseQuote
          text="For the LORD saw the affliction of Israel, that it was very bitter: for there was not any shut up, nor any left, nor any helper for Israel. And the LORD said not that he would blot out the name of Israel from under heaven: but he saved them by the hand of Jeroboam the son of Joash."
          reference="2 Kings 14:26 and 27"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          God&apos;s rescue here is traced to Israel&apos;s suffering, not to Israel&apos;s record, and the hand
          He uses belongs to a king this same chapter has already called evil.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Kings 14:25</h3>
        <VerseQuote
          text="He restored the coast of Israel from the entering of Hamath unto the sea of the plain, according to the word of the LORD God of Israel, which he spake by the hand of his servant Jonah, the son of Amittai, the prophet, which was of Gathhepher."
          reference="2 Kings 14:25"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The same Jonah who later runs from Nineveh is already at work here, a settled, working prophet in
          Israel long before the storm and the fish.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Kings 14
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 2 Kings 14?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Amaziah of Judah executes his father&apos;s murderers but spares their children, following the law of
          Moses, then defeats Edom. Pride over that win leads him to challenge Jehoash of Israel, who answers with
          a fable about a thistle and a cedar warning him to stay home. Amaziah refuses, loses badly at
          Beth-shemesh, and watches Jerusalem&apos;s wall get broken and its temple treasury emptied. Both kings
          die soon after, Jehoash naturally and Amaziah by conspiracy, and the chapter ends with the wicked king
          Jeroboam the second restoring Israel&apos;s borders because God had mercy on the nation&apos;s suffering.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Amaziah, king of Judah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He was the son of Jehoash of Judah, reigned twenty nine years, and did right in the LORD&apos;s sight,
          though the text qualifies that praise by saying he was not like David. He is remembered both for
          defeating Edom and sparing his enemies&apos; children, and for a reckless challenge to Israel that cost
          him the war, his treasury, and eventually his life.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Amaziah spare the children of his father&apos;s murderers?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 6 says he followed the law of Moses directly, which states that a person is put to death for their
          own sin, not for a parent&apos;s or a child&apos;s. This was not the common practice of every ancient
          king, which makes Amaziah&apos;s obedience here notable rather than automatic.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does the fable of the thistle and the cedar mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jehoash casts himself as a tall cedar and Amaziah as a lowly thistle who has no real standing to propose
          an alliance, warning that the thistle gets crushed by the first wild animal that passes. It is a way of
          warning Amaziah that his recent win over Edom does not make him Israel&apos;s equal in strength.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Amaziah lose to Israel after just defeating Edom?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text does not describe a military weakness. It describes a king whose heart was lifted up by one
          victory into starting a second fight he was warned against and did not need to start. Verse 11 says
          plainly that Amaziah simply would not listen to Jehoash&apos;s warning.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Azariah, the new king in verse 21?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He was Amaziah&apos;s son, crowned at sixteen after his father&apos;s murder. Scripture elsewhere also
          calls him Uzziah, the same way this family already carries both Jehoash and Joash as names for one man.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Jeroboam the second?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He was the son of Jehoash of Israel, reigning forty one years, one of the longest reigns in either
          kingdom. Verse 24 calls him evil for continuing the first Jeroboam&apos;s calf worship, yet verse 25
          credits his reign with restoring Israel&apos;s borders according to the word of the prophet Jonah.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is the Jonah in this chapter the same Jonah from the book of Jonah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. Verse 25 names him Jonah the son of Amittai of Gath-hepher, the identical name and lineage the book
          of Jonah gives its own prophet. This places Jonah as an active, respected prophet in Israel before the
          events of his own book.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why would God save Israel through a king He calls evil?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 26 gives the reason directly: God saw Israel&apos;s affliction, that it was very bitter, with no
          one left to help. The rescue in verse 27 is traced to His mercy on their suffering, not to Jeroboam&apos;s
          character or to anything Israel had done to earn it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was Selah, and why was it renamed Joktheel?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Selah, meaning rock, was a fortified site in Edom that Amaziah captured in the valley of salt. Renaming
          it Joktheel was a conqueror&apos;s way of marking the territory as his own, a common practice after a
          decisive military win in this period.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does this chapter mention two different kings both named Jehoash?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          One is Jehoash of Judah, Amaziah&apos;s father, already covered in 2 Kings 12. The other is Jehoash of
          Israel, son of Jehoahaz and the king who defeats Amaziah in this chapter. Both kingdoms happened to crown
          a man by the same name around the same period, which this book tracks carefully by always naming each
          one&apos;s father and kingdom.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Kings 14 is a chapter about the size of your own wins, and who decides it.</p>
          <p>
            📌 <strong>Amaziah kept a hard law when it would have been easier to break it, and broke an easy
            warning when it would have been easy to keep it.</strong> Obedience in one area was never a guarantee
            of wisdom in another.
          </p>
          <p>
            📌 <strong>A real victory does not automatically qualify you for the next fight you want.</strong>{" "}
            Jehoash named Amaziah&apos;s danger out loud and offered him an easy exit. Amaziah would not hear it,
            and the fable&apos;s warning came true exactly as told.
          </p>
          <p>
            📌 <strong>God&apos;s mercy toward Israel never waited on Israel deserving it.</strong> A king the
            text calls evil still became the hand that saved a suffering nation, because God had not yet decided
            to blot out its name.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Think of the last real win you had. Ask honestly whether it has quietly lifted your heart into a fight
            you were never actually called to start.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
