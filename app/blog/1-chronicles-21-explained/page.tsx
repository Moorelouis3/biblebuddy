import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-chronicles-21-explained", {
  title: "1 Chronicles 21 Explained: The Census That Brought a Plague",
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

export default function OneChroniclesTwentyOneExplainedPage() {
  return (
    <BlogPostShell
      slug="1-chronicles-21-explained"
      title={<>📖 1 Chronicles 21 Explained: The Census That Brought a Plague</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>David counts his army, and seventy thousand of his own people die for it.</p>
            <p>
              <strong>1 Chronicles 21 explained</strong> is the chapter where a king who trusted
              God through wars, giants, and a failed first attempt to move the ark finally trips
              over something that looks completely harmless. He takes a headcount of his own
              soldiers. Joab, of all people, warns him not to. God sends a plague that only stops
              at the threshingfloor of a Jebusite farmer, and that one patch of ground becomes the
              most important real estate in the whole Old Testament.
            </p>
            <p>Maybe you have read this chapter and wondered how counting people could ever be a sin.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why would taking a census make God angry enough to send a plague?</li>
            <li>❓ Did Satan make David do it, or did God?</li>
            <li>❓ Why does David pay full price for land a man offers him for free?</li>
            <li>❓ And why does this one threshingfloor matter for the rest of the Bible?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>1 Chronicles 21 is not really a chapter about math. It is the chapter
              where David learns that trusting his own numbers and trusting God cannot both sit
              on the same throne.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the provocation, Joab&apos;s
              refusal, the tally and the two tribes left out of it, the plague, the three choices
              Gad lays in front of David, the angel standing over Jerusalem with a drawn sword,
              and the purchase that quietly sets up the location of Solomon&apos;s temple.
            </p>
            <p>One number, taken for the wrong reason, costs more than any war in this book so far.</p>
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
            <ArticleLink href="/blog/1-chronicles-20-explained">1 Chronicles 20</ArticleLink>{" "}
            closed out the war years in eight short verses. Rabbah finally fell, David took its
            king&apos;s crown, and three different giants from Gath went down to three different
            soldiers in David&apos;s army. By the end of that chapter, every outside enemy near
            David&apos;s kingdom had been broken, bought off, or buried.
          </p>
          <p>
            📌 <strong>1 Chronicles 21 turns the danger inward.</strong> With no foreign army left
            to measure himself against, David looks at his own kingdom instead and wants to know
            exactly how large it has grown. That single desire, not a war, not a betrayal, is what
            the rest of this chapter has to deal with.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Chronicles 21 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Satan Provokes a King Who Should Know Better (verse 1)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with no warning and no buildup at all.</p>
        </div>
        <VerseQuote text="And Satan stood up against Israel, and provoked David to number Israel." reference="1 Chronicles 21:1" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 This is one of only a handful of places in the Old Testament where Satan is named
            outright as an active force working against God&apos;s people, alongside his role in
            the book of Job. Here the name stands alone, without the title the adversary, which is
            how the same figure usually appears in Job. Many Bible teachers read that small shift as
            Chronicles treating him less like a courtroom accuser and more like a personal enemy,
            already named and already working.
          </p>
          <p>
            ⚠️ <strong>David has already survived temptations far larger than this one.</strong>{" "}
            He turned down a crown offered by jealousy, he turned down revenge more than once
            against Saul, and he had just finished watching God keep every promise from{" "}
            <ArticleLink href="/blog/1-chronicles-17-explained">1 Chronicles 17</ArticleLink>. The
            temptation here is quieter than any of those. It only asks him to find out how strong
            he already is.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Joab Says No, and Gets Overruled Anyway (verses 2 to 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David gives the order to the one man in his kingdom most used to following orders without question.</p>
        </div>
        <VerseQuote
          text="And David said to Joab and to the rulers of the people, Go, number Israel from Beersheba even to Dan; and bring the number of them to me, that I may know it."
          reference="1 Chronicles 21:2"
        />
        <VerseQuote
          text="And Joab answered, The LORD make his people an hundred times so many more as they be: but, my lord the king, are they not all my lord's servants? why then doth my lord require this thing? why will he be a cause of trespass to Israel?"
          reference="1 Chronicles 21:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Joab is not the moral center of this book.</strong> He has killed rivals in
            cold blood and bent David&apos;s battle plans to his own judgment more than once. Yet
            here, the hardened general sees a spiritual danger before the king does, and says so
            plainly to his face.
          </p>
          <p>
            💡 Joab&apos;s objection points straight back to God&apos;s own promise that Israel
            would grow too large to count, the same promise given to{" "}
            <ArticleLink href="/blog/genesis-15-explained">Abraham under the stars</ArticleLink>{" "}
            generations earlier. Putting a number on what God already promised to multiply treats
            a divine promise like a problem that needs confirming.
          </p>
        </div>
        <VerseQuote
          text="Nevertheless the king's word prevailed against Joab. Wherefore Joab departed, and went throughout all Israel, and came to Jerusalem."
          reference="1 Chronicles 21:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ David has heard wise counsel and ignored it before, but this is the first time in
            Chronicles that the warning comes from inside his own camp instead of from an enemy.
            He overrules it anyway, and the census goes forward.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A Tally Cut Short on Purpose (verses 5 and 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The count finally reaches David, and the raw size of the kingdom is staggering.</p>
        </div>
        <VerseQuote
          text="And Joab gave the sum of the number of the people unto David. And all they of Israel were a thousand thousand and an hundred thousand men that drew sword: and Judah was four hundred threescore and ten thousand men that drew sword."
          reference="1 Chronicles 21:5"
        />
        <VerseQuote text="But Levi and Benjamin counted he not among them: for the king's word was abominable to Joab." reference="1 Chronicles 21:6" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 One million one hundred thousand swordsmen in Israel, four hundred seventy thousand
            more in Judah, and still two tribes are missing from the total. Levi never belonged in
            a military census in the first place. The priestly tribe had already been set apart
            from fighting age counts back in the book of Numbers, since its whole work was the
            tabernacle, not the battlefield.
          </p>
          <p>
            📌 <strong>Benjamin is the more telling omission.</strong> A later chapter of this same
            book explains why: Joab began counting that tribe but never finished, because wrath
            had already fallen on Israel before he got there, so the number was never even entered
            into David&apos;s own records. Verse 6 is not describing a careful, completed census.
            It is describing one that God cut off midway through.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. God Strikes, and David Owns It First (verses 7 and 8)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The verse that names what verse 1 only hinted at arrives without delay.</p>
        </div>
        <VerseQuote text="And God was displeased with this thing; therefore he smote Israel." reference="1 Chronicles 21:7" />
        <VerseQuote
          text="And David said unto God, I have sinned greatly, because I have done this thing: but now, I beseech thee, do away the iniquity of thy servant; for I have done very foolishly."
          reference="1 Chronicles 21:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>No prophet has to corner David into this confession.</strong> Compare this
            to how long it took him to admit wrong with Bathsheba in the fuller history Chronicles
            leaves out of its own account of these years. Here, the moment judgment lands, David
            names his own sin before anyone else says a word to him.
          </p>
          <p>
            💡 &quot;I have done very foolishly&quot; is a strange thing to call a national
            census. The foolishness was never the counting itself. It was what counting revealed
            about whose strength David had started trusting.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Three Doors, and the One David Chooses (verses 9 to 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>God answers the confession with an offer, delivered through David&apos;s own seer.</p>
        </div>
        <VerseQuote
          text="So Gad came to David, and said unto him, Thus saith the LORD, Choose thee Either three years' famine; or three months to be destroyed before thy foes, while that the sword of thine enemies overtaketh thee; or else three days the sword of the LORD, even the pestilence, in the land, and the angel of the LORD destroying throughout all the coasts of Israel."
          reference="1 Chronicles 21:11 and 12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Three famine years, three months fleeing enemies, or three days of plague. Every
            option is shaped by the same number, but each one hands control to a different hand:
            nature, hostile armies, or God directly.
          </p>
        </div>
        <VerseQuote
          text="And David said unto Gad, I am in a great strait: let me fall now into the hand of the LORD; for very great are his mercies: but let me not fall into the hand of man."
          reference="1 Chronicles 21:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>David picks the option that looks the most frightening and calls it
            mercy.</strong> Three days of direct judgment sounds worse than three years of hunger,
            but David is not choosing based on which option hurts least. He is choosing based on
            whose hand he would rather be in, even when that hand is actively disciplining him.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The Angel With a Drawn Sword Over Jerusalem (verses 14 to 17)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The three days begin, and the cost becomes real immediately.</p>
        </div>
        <VerseQuote text="So the LORD sent pestilence upon Israel: and there fell of Israel seventy thousand men." reference="1 Chronicles 21:14" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Seventy thousand dead is a heavier loss than any battle recorded in this entire
            book, and it arrives from a sin that never involved a single sword drawn against
            Israel. The chapter does not soften that number or explain it away.
          </p>
        </div>
        <VerseQuote
          text="And God sent an angel unto Jerusalem to destroy it: and as he was destroying, the LORD beheld, and he repented him of the evil, and said to the angel that destroyed, It is enough, stay now thine hand. And the angel of the LORD stood by the threshingfloor of Ornan the Jebusite."
          reference="1 Chronicles 21:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>God stops the plague before Jerusalem itself is struck, and the stopping
            point is not random.</strong> The angel halts at one specific man&apos;s farmland, a
            detail the chapter will spend its second half building on.
          </p>
        </div>
        <VerseQuote
          text="And David lifted up his eyes, and saw the angel of the LORD stand between the earth and the heaven, having a drawn sword in his hand stretched out over Jerusalem. Then David and the elders of Israel, who were clothed in sackcloth, fell upon their faces."
          reference="1 Chronicles 21:16"
        />
        <VerseQuote
          text="And David said unto God, Is it not I that commanded the people to be numbered? even I it is that have sinned and done evil indeed; but as for these sheep, what have they done? let thine hand, I pray thee, O LORD my God, be on me, and on my father's house; but not on thy people, that they should be plagued."
          reference="1 Chronicles 21:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 David asks for the judgment to fall on him personally, not on the people who never
            chose to be counted. The request never gets granted outright in the text, but it shows
            a king thinking like a shepherd again, the same picture he reaches for when he calls
            Israel &quot;these sheep.&quot;
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. A Threshingfloor David Would Not Take for Free (verses 18 to 27)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Gad brings David a specific instruction, pointing straight back to where the angel stopped.</p>
        </div>
        <VerseQuote
          text="Then the angel of the LORD commanded Gad to say to David, that David should go up, and set up an altar unto the LORD in the threshingfloor of Ornan the Jebusite."
          reference="1 Chronicles 21:18"
        />
        <VerseQuote
          text="And Ornan said unto David, Take it to thee, and let my lord the king do that which is good in his eyes: lo, I give thee the oxen also for burnt offerings, and the threshing instruments for wood, and the wheat for the meat offering; I give it all."
          reference="1 Chronicles 21:23"
        />
        <VerseQuote
          text="And king David said to Ornan, Nay; but I will verily buy it for the full price: for I will not take that which is thine for the LORD, nor offer burnt offerings without cost."
          reference="1 Chronicles 21:24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Ornan offers everything for nothing, and David refuses the gift on
            principle.</strong> A sacrifice that costs the worshiper nothing is not really a
            sacrifice at all. David will not let the one place marking God&apos;s mercy also
            become a place built on somebody else&apos;s unpaid generosity.
          </p>
        </div>
        <VerseQuote text="So David gave to Ornan for the place six hundred shekels of gold by weight." reference="1 Chronicles 21:25" />
        <VerseQuote
          text="And David built there an altar unto the LORD, and offered burnt offerings and peace offerings, and called upon the LORD; and he answered him from heaven by fire upon the altar of burnt offering."
          reference="1 Chronicles 21:26"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Fire falling from heaven to accept an offering is a rare, unmistakable sign in
            Scripture, the same kind of answer later given at Solomon&apos;s dedication of the
            temple. God confirms this exact spot is accepted before a word more is said about it.
          </p>
        </div>
        <VerseQuote text="And the LORD commanded the angel; and he put up his sword again into the sheath thereof." reference="1 Chronicles 21:27" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The sword that opened over Jerusalem in verse 16 closes here, and only
            here.</strong> The plague does not simply fade out on its own schedule. It ends the
            moment a sacrifice is offered on the ground God pointed to.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          8. Why Gibeon Was Suddenly Out of Reach (verses 28 to 30)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes with a detail that explains why this new altar mattered so much.</p>
        </div>
        <VerseQuote
          text="For the tabernacle of the LORD, which Moses made in the wilderness, and the altar of the burnt offering, were at that season in the high place at Gibeon."
          reference="1 Chronicles 21:29"
        />
        <VerseQuote text="But David could not go before it to enquire of God: for he was afraid because of the sword of the angel of the LORD." reference="1 Chronicles 21:30" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Israel already had a proper place of worship, Moses&apos; own tabernacle, standing
            at Gibeon. David could not get to it. The angel still stood between him and the normal
            way of approaching God, so God provided a new way to approach him right where David
            already was, on Ornan&apos;s threshingfloor in Jerusalem.
          </p>
          <p>
            📌 <strong>This is the moment Jerusalem itself becomes a place of sacrifice, not just
            a capital city.</strong> The next chapter opens with David already calling this exact
            spot the house of the LORD, and generations later Solomon would build the temple on
            this same ground.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Chronicles 21 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Did Satan provoke David, or did God, since 2 Samuel 24:1 says the LORD moved
            him to number Israel?</strong> What the text says: 1 Chronicles 21:1 names Satan as
            the one who provoked David. How this is read: 2 Samuel&apos;s own account of this same
            event opens differently.
          </p>
          <VerseQuote
            text="And again the anger of the LORD was kindled against Israel, and he moved David against them to say, Go, number Israel and Judah."
            reference="2 Samuel 24:1"
          />
          <p>
            Most Bible teachers read these together rather than against each other. God was
            already angry at Israel for reasons neither book fully explains, and he allowed Satan
            room to provoke David as the means of that judgment, the same pattern Job shows when
            God permits Satan to act within limits God sets.{" "}
            <ArticleLink href="/blog/2-samuel-24-explained">2 Samuel 24</ArticleLink> and this
            chapter are not two different stories. They are the same event described from two
            different angles, one naming the immediate tempter and one naming the ultimate
            sovereign standing behind every event in Israel&apos;s history.
          </p>
          <p>
            <strong>Why do the troop numbers in verse 5 not match 2 Samuel 24:9?</strong> What the
            text says: 1 Chronicles 21:5 gives Israel as one million one hundred thousand
            swordsmen and Judah as four hundred seventy thousand. How this is read: 2 Samuel 24:9
            gives eight hundred thousand for Israel and five hundred thousand for Judah. Large
            totals are the detail most likely to shift across centuries of hand copied
            manuscripts, the same pattern already seen in earlier Chronicles chapters&apos; war
            numbers. One common explanation for part of the gap is that Chronicles may include
            reserve or officer counts that Samuel leaves out, since 1 Chronicles 27 lists twelve
            divisions of twenty four thousand men each on standing duty. Both books agree on the
            main point without any tension: David&apos;s kingdom had grown into a genuinely massive
            fighting force, large enough that counting it felt like something worth boasting about.
          </p>
          <p>
            <strong>Why does David pay six hundred shekels of gold here, when 2 Samuel 24:24 says
            fifty shekels of silver for the same transaction?</strong> What the text says: verse
            25 names gold and a much larger sum. How this is read: 2 Samuel 24:24 states a smaller
            price in silver for the threshingfloor and the oxen alone, the minimum needed for one
            altar and one sacrifice that day. Many readers take 1 Chronicles 21:25 as a separate,
            larger purchase, the full hilltop site around the threshingfloor that David secured
            afterward once he knew this ground would carry a permanent altar and eventually a
            temple. Read that way, both verses are accurate about two different purchases rather
            than two conflicting prices for the same one.
          </p>
          <p>
            <strong>Why was taking a census treated as sin at all, when Moses took several
            censuses in the book of Numbers without any plague following?</strong> What the text
            says: Scripture never states counting people is wrong by itself. How this is read: the
            law Moses received already addressed this exact danger directly.
          </p>
          <VerseQuote
            text="When thou takest the sum of the children of Israel after their number, then shall they give every man a ransom for his soul unto the LORD, when thou numberest them; that there be no plague among them, when thou numberest them."
            reference="Exodus 30:12"
          />
          <p>
            A census ordered by God, for a purpose God set, taken with the ransom money he
            required, carried no danger. See{" "}
            <ArticleLink href="/blog/exodus-30-explained">Exodus 30</ArticleLink> for that full
            requirement. David&apos;s count was none of those things. It was his own idea, for his
            own reassurance, with no ransom paid, and Joab&apos;s warning in verse 3 shows the
            danger was recognizable in the moment, not just in hindsight.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Chronicles 21
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Chronicles 21:13</h3>
        <VerseQuote
          text="And David said unto Gad, I am in a great strait: let me fall now into the hand of the LORD; for very great are his mercies: but let me not fall into the hand of man."
          reference="1 Chronicles 21:13"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Given three hard choices, David picks the one that puts him most directly in God&apos;s
          hands, trusting mercy over every human alternative.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Chronicles 21:17</h3>
        <VerseQuote
          text="And David said unto God, Is it not I that commanded the people to be numbered? even I it is that have sinned and done evil indeed; but as for these sheep, what have they done? let thine hand, I pray thee, O LORD my God, be on me, and on my father's house; but not on thy people, that they should be plagued."
          reference="1 Chronicles 21:17"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king asking judgment to land on himself instead of his people, thinking like a
          shepherd again right in the middle of a national disaster he caused.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Chronicles 21:24</h3>
        <VerseQuote
          text="And king David said to Ornan, Nay; but I will verily buy it for the full price: for I will not take that which is thine for the LORD, nor offer burnt offerings without cost."
          reference="1 Chronicles 21:24"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A principle about worship stated in one sentence: a sacrifice that costs the worshiper
          nothing was never really a sacrifice.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Chronicles 21:8</h3>
        <VerseQuote
          text="And David said unto God, I have sinned greatly, because I have done this thing: but now, I beseech thee, do away the iniquity of thy servant; for I have done very foolishly."
          reference="1 Chronicles 21:8"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          No prophet forces this confession out of David. The moment judgment lands, he names his
          own sin before anyone else speaks a word.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Chronicles 21
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 1 Chronicles 21 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Satan provokes David to count his fighting men against Joab&apos;s warning, God sends a
          plague that kills seventy thousand people, and David buys Ornan&apos;s threshingfloor in
          Jerusalem to build an altar on the spot where the angel of judgment finally stops.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was taking a census a sin?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The problem was not counting itself. Exodus 30:12 already required a ransom payment
          whenever Israel was numbered, to prevent exactly this kind of plague. David&apos;s count
          was his own idea, for his own confidence in his army&apos;s size, with no ransom paid
          and a direct warning from Joab ignored first.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Satan or God cause David to number Israel?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 1 names Satan as the one who provoked David, while 2 Samuel 24:1 says the LORD
          moved him to do it. Most readers take both as true together: God&apos;s anger at Israel
          was the larger reason, and Satan was permitted to work within that as the immediate
          tempter, similar to how Job describes Satan acting within limits God sets.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Joab not count Levi and Benjamin?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Levi was the priestly tribe and was never counted in military censuses in Scripture.
          Benjamin was left out because the counting was cut short once God&apos;s wrath fell on
          Israel, a detail 1 Chronicles 27:24 confirms directly, stating the number was never even
          finished or recorded.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did David refuse Ornan&apos;s offer of free land?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 24 gives David&apos;s own reason. He would not offer a sacrifice to God that had
          cost him nothing. Taking Ornan&apos;s generosity for free would have turned another
          man&apos;s loss into David&apos;s own cheap worship.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happened to the seventy thousand people who died?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 14 states plainly that this many died in the three days of pestilence David chose
          out of Gad&apos;s three options. The text does not soften or explain away the number. It
          stands as the heaviest single loss of life recorded anywhere in Chronicles so far.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does this threshingfloor matter so much later in the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The very next chapter opens with David calling this exact spot the house of the LORD,
          and Solomon later builds the temple on this same ground. Many Bible teachers also
          connect this location to Mount Moriah, the same region where Abraham offered Isaac in{" "}
          <ArticleLink href="/blog/genesis-22-explained">Genesis 22</ArticleLink>, which would
          make this one hillside the setting for two of Scripture&apos;s clearest pictures of
          costly, substitutionary sacrifice.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did fire fall from heaven onto David&apos;s altar?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 26 describes God answering David&apos;s offering with fire from heaven, a rare and
          unmistakable sign of acceptance elsewhere in Scripture. It confirmed, immediately and
          visibly, that this specific site was the one God had chosen, not simply a convenient
          spot David picked on his own.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why could David not just worship at the tabernacle in Gibeon?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 30 says David was too afraid of the angel&apos;s drawn sword to travel there. The
          fear that kept him from the old place of worship is the same reason God opened a new
          one, right where David already stood in Jerusalem.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Chronicles 21 turns on something far smaller than any battle in this book, and costs far more than any of them.</p>
          <p>
            📌 <strong>Trusting your own numbers and trusting God rarely stay in the same place
            for long.</strong> David had just watched God multiply his kingdom past counting. The
            moment he needed to measure that growth for his own confidence, something had already
            shifted.
          </p>
          <p>
            📌 <strong>Confession that comes before correction is worth noticing.</strong> David
            names his own sin in verse 8 before Gad ever brings him the three choices. That order
            matters. He does not wait for consequences to force honesty out of him.
          </p>
          <p>
            📌 <strong>A sacrifice that costs nothing is not really a sacrifice.</strong> David
            says this plainly to Ornan, and it is worth carrying further than one threshingfloor.
            Worship that never costs you anything is worth asking questions about.
          </p>
          <p>
            You are probably not about to order a national census out of pride this week. But the
            same quiet pull, measuring your own strength instead of resting in what God has
            already promised, shows up in smaller ways all the time.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Find one place this week where you have been counting your own resources instead of
            trusting God&apos;s promise over them, and bring that one thing to him honestly, the
            way David finally did in verse 8.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
