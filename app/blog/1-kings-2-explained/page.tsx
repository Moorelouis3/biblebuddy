import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-kings-2-explained", {
  title: "1 Kings 2 Explained: David's Last Words and Solomon's First Judgments",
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

export default function OneKingsTwoExplainedPage() {
  return (
    <BlogPostShell
      slug="1-kings-2-explained"
      title={<>📖 1 Kings 2 Explained: David&apos;s Last Words and Solomon&apos;s First Judgments</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A dying king hands his son a list. Not a list of blessings. A list of unfinished business.</p>
            <p>
              <strong>1 Kings 2 explained</strong> is the chapter where David finally dies, and before he
              does, he tells Solomon exactly who still needs to answer for what: an old general who shed
              blood that was never avenged, a man who cursed David to his face and was never punished for
              it, a family who fed David bread when he had nothing. Then, within the same chapter, Solomon
              carries out almost every piece of it, plus one problem David never saw coming.
            </p>
            <p>Maybe you have inherited a mess someone else created and had to decide what to do with it.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does David wait until he is dying to settle these old scores?</li>
            <li>❓ Why does one request for a servant girl end in an execution?</li>
            <li>❓ Why does grabbing the altar not save Joab, when it saved Adonijah one chapter earlier?</li>
            <li>❓ And why does Solomon let Shimei live for years before finally judging him?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>1 Kings 2 is the chapter where a kingdom built on one king&apos;s unfinished business
              gets handed, cleanly, to the next king, who finishes it.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: David&apos;s charge to Solomon, the three
              names David will not let him forget, David&apos;s death, Adonijah&apos;s second and final mistake,
              Abiathar&apos;s quiet removal, Joab&apos;s last stand at the altar, and Shimei&apos;s three years of borrowed
              time.
            </p>
            <p>Read it slowly. This chapter is Solomon&apos;s first week as king, and it tells you exactly what kind of king he is going to be.</p>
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
            <ArticleLink href="/blog/1-kings-1-explained">1 Kings 1</ArticleLink> ended with a coup stopped in
            a single afternoon. Adonijah had crowned himself while David was still breathing, Nathan and
            Bathsheba moved fast, and David had Solomon anointed king at Gihon before Adonijah&apos;s feast
            even finished eating. Solomon&apos;s very first act as king was mercy: he let Adonijah go home,
            on the condition that he behave.
          </p>
          <p>
            1 Kings 2 picks up almost immediately after that. David is still alive, but not for long, and he
            has one more job left to do before he dies: tell Solomon what he still owes people, and what
            people still owe him.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Kings 2 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. David&apos;s Last Charge to Solomon (verses 1 to 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with David fully aware that his time is almost over.</p>
        </div>
        <VerseQuote
          text="Now the days of David drew nigh that he should die; and he charged Solomon his son, saying,"
          reference="1 Kings 2:1"
        />
        <VerseQuote
          text="I go the way of all the earth: be thou strong therefore, and shew thyself a man;"
          reference="1 Kings 2:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;The way of all the earth&quot; is David&apos;s plain way of saying death comes
            for everyone, kings included.</strong> There is no self pity in the line. He states it and moves
            straight to what Solomon needs to do with the time he has left.
          </p>
          <p>The charge that follows is not about armies or alliances. It is about obedience.</p>
        </div>
        <VerseQuote
          text="And keep the charge of the LORD thy God, to walk in his ways, to keep his statutes, and his commandments, and his judgments, and his testimonies, as it is written in the law of Moses, that thou mayest prosper in all that thou doest, and whithersoever thou turnest thyself:"
          reference="1 Kings 2:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 David does not tell Solomon to be a strong king first and a godly man second. He puts the law
            of Moses ahead of everything else Solomon will need, because every other kind of strength in this
            chapter, Joab&apos;s army command, Adonijah&apos;s birth order, Shimei&apos;s old grudge, turns
            out to matter less than whether a man actually keeps his word before God.
          </p>
          <p>David then repeats the promise that has defined this whole family since before Solomon was born.</p>
        </div>
        <VerseQuote
          text="That the LORD may continue his word which he spake concerning me, saying, If thy children take heed to their way, to walk before me in truth with all their heart and with all their soul, there shall not fail thee (said he) a man on the throne of Israel."
          reference="1 Kings 2:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ The promise of an unbroken line on the throne was never unconditional. It always ran through
            &quot;if.&quot; David had already heard this through the covenant Nathan carried to him years
            earlier, and now he hands the same condition straight to his son, in his own voice, as close to
            a final word as a father gets.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Three Names David Will Not Let Solomon Forget (verses 5 to 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>After the charge about God comes a shorter, harder list about people.</p>
        </div>
        <VerseQuote
          text="Moreover thou knowest also what Joab the son of Zeruiah did to me, and what he did to the two captains of the hosts of Israel, unto Abner the son of Ner, and unto Amasa the son of Jether, whom he slew, and shed the blood of war in peace, and put the blood of war upon his girdle that was about his loins, and in his shoes that were on his feet."
          reference="1 Kings 2:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;Shed the blood of war in peace&quot; is the charge against Joab in one
            phrase.</strong> He killed <ArticleLink href="/blog/2-samuel-3-explained">Abner</ArticleLink> and{" "}
            <ArticleLink href="/blog/2-samuel-20-explained">Amasa</ArticleLink> during times of truce, not
            battle, using the trust of a handshake or an embrace to get close enough to strike. David never
            punished him for either killing while he lived. That bloodguilt is still sitting on the
            family&apos;s account, unpaid, when this chapter opens.
          </p>
        </div>
        <VerseQuote
          text="Do therefore according to thy wisdom, and let not his hoar head go down to the grave in peace."
          reference="1 Kings 2:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 David does not order an execution outright. He hands Solomon a principle, &quot;according to
            thy wisdom,&quot; and trusts him to apply it. The next charge is the opposite kind entirely.
          </p>
        </div>
        <VerseQuote
          text="But shew kindness unto the sons of Barzillai the Gileadite, and let them be of those that eat at thy table: for so they came to me when I fled because of Absalom thy brother."
          reference="1 Kings 2:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Barzillai was the old man who brought David food and supplies at the Jordan during{" "}
            <ArticleLink href="/blog/2-samuel-17-explained">Absalom&apos;s rebellion</ArticleLink>, then turned
            down David&apos;s offer to live in the palace once the king returned, choosing to go home and die
            near his own family&apos;s grave instead. David never forgets a debt either direction. Joab gets
            judgment. Barzillai&apos;s sons get a permanent seat at the king&apos;s table.
          </p>
          <p>The third name is the most complicated of the three.</p>
        </div>
        <VerseQuote
          text="And, behold, thou hast with thee Shimei the son of Gera, a Benjamite of Bahurim, which cursed me with a grievous curse in the day when I went to Mahanaim: but he came down to meet me at Jordan, and I sware to him by the LORD, saying, I will not put thee to death with the sword."
          reference="1 Kings 2:8"
        />
        <VerseQuote
          text="Now therefore hold him not guiltless: for thou art a wise man, and knowest what thou oughtest to do unto him; but his hoar head bring thou down to the grave with blood."
          reference="1 Kings 2:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>David keeps the letter of his own oath and still asks Solomon to finish what the oath
            left open.</strong> He swore not to kill Shimei himself, by his own hand, with the sword, during
            that one meeting at the Jordan. He never swore Shimei would go unpunished forever, and he never
            swore Solomon to anything.{" "}
            <ArticleLink href="/blog/2-samuel-16-explained">Shimei had cursed David and thrown stones at him</ArticleLink>{" "}
            while he fled his own capital barefoot and weeping. David did not forget that walk.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. David Dies, and Solomon&apos;s Throne Is Established (verses 10 to 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The transition from one reign to the next happens in three short verses.</p>
        </div>
        <VerseQuote
          text="So David slept with his fathers, and was buried in the city of David."
          reference="1 Kings 2:10"
        />
        <VerseQuote
          text="And the days that David reigned over Israel were forty years: seven years reigned he in Hebron, and thirty and three years reigned he in Jerusalem."
          reference="1 Kings 2:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Forty years on the throne, split between the smaller southern capital where he started and the
            Jerusalem he took and built up afterward.
            &quot;Slept with his fathers&quot; is Scripture&apos;s plain way of recording a peaceful death,
            not a violent one, which is worth noticing after everything that almost went wrong in the chapter
            right before this one.
          </p>
        </div>
        <VerseQuote
          text="Then sat Solomon upon the throne of David his father; and his kingdom was established greatly."
          reference="1 Kings 2:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>That verse sounds final, and the rest of the chapter proves it is not finished at
            all.</strong> &quot;Established greatly&quot; is the writer&apos;s summary. What it took to get
            there, settling every name David named and one David never mentioned, is what fills the next
            thirty four verses.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Adonijah Asks for Abishag, and It Costs Him His Life (verses 13 to 25)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Adonijah, spared one chapter earlier, goes straight to Solomon&apos;s mother with a request.</p>
        </div>
        <VerseQuote
          text="And he said, Thou knowest that the kingdom was mine, and that all Israel set their faces on me, that I should reign: howbeit the kingdom is turned about, and is become my brother's: for it was his from the LORD."
          reference="1 Kings 2:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Adonijah states the outcome correctly, the kingdom was his brother&apos;s &quot;from the
            LORD,&quot; and then asks for the one thing most likely to undo that outcome anyway.
          </p>
        </div>
        <VerseQuote
          text="And he said, Speak, I pray thee, unto Solomon the king, (for he will not say thee nay,) that he give me Abishag the Shunammite to wife."
          reference="1 Kings 2:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Abishag was the young woman brought to warm the dying David in the opening verses of 1 Kings 1,
            never taken as David&apos;s wife. In the ancient world, marrying a former king&apos;s woman was a public
            way of asserting a claim to that king&apos;s throne, which is exactly how Solomon hears it.
          </p>
        </div>
        <VerseQuote
          text="And king Solomon answered and said unto his mother, And why dost thou ask Abishag the Shunammite for Adonijah? ask for him the kingdom also; for he is mine elder brother; even for him, and for Abiathar the priest, and for Joab the son of Zeruiah."
          reference="1 Kings 2:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Solomon hears the request and names the exact three men behind it in the same
            breath.</strong> Adonijah, Abiathar, and Joab were the three who backed the first coup attempt.
            Solomon treats this as the same conspiracy trying again under a quieter cover.
          </p>
        </div>
        <VerseQuote
          text="Now therefore, as the LORD liveth, which hath established me, and set me on the throne of David my father, and who hath made me an house, as he promised, Adonijah shall be put to death this day."
          reference="1 Kings 2:24"
        />
        <VerseQuote
          text="And king Solomon sent by the hand of Benaiah the son of Jehoiada; and he fell upon him that he died."
          reference="1 Kings 2:25"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Solomon&apos;s mercy in the previous chapter was never unconditional, and this is the
            condition breaking. Adonijah had been sent home on the understanding that he prove himself a
            worthy man. Reaching for David&apos;s former companion, while his own brother Benaiah still
            stood ready to carry out the king&apos;s word, proved the opposite.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Abiathar Loses the Priesthood, Not His Life (verses 26 and 27)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The second name on Solomon&apos;s list gets a different sentence entirely.</p>
        </div>
        <VerseQuote
          text="And unto Abiathar the priest said the king, Get thee to Anathoth, unto thine own fields; for thou art worthy of death: but I will not at this time put thee to death, because thou barest the ark of the LORD God before David my father, and because thou hast been afflicted in all wherein my father was afflicted."
          reference="1 Kings 2:26"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Solomon names Abiathar &quot;worthy of death&quot; and then spares him anyway, for a
            reason that has nothing to do with this chapter.</strong> Abiathar had carried the ark for David
            and shared his hardest years, back when David was running from Saul and then from Absalom. Past
            loyalty buys him his life, even though it cannot buy him his office.
          </p>
        </div>
        <VerseQuote
          text="So Solomon thrust out Abiathar from being priest unto the LORD; that he might fulfil the word of the LORD, which he spake concerning the house of Eli in Shiloh."
          reference="1 Kings 2:27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Abiathar descended from Eli, the priest whose sons&apos; corruption{" "}
            <ArticleLink href="/blog/1-samuel-2-explained">God condemned generations earlier</ArticleLink>,
            promising the line would eventually lose the priesthood for good. Solomon removing Abiathar for
            backing Adonijah is also, without anyone in the chapter saying so directly, the moment that old
            sentence finally lands. Zadok, already serving David loyally, becomes the sole high priest from here on.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Joab Runs to the Altar, and It Does Not Save Him (verses 28 to 35)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Joab hears what has happened to Adonijah and Abiathar and knows exactly what it means for him.</p>
        </div>
        <VerseQuote
          text="Then tidings came to Joab: for Joab had turned after Adonijah, though he turned not after Absalom. And Joab fled unto the tabernacle of the LORD, and caught hold on the horns of the altar."
          reference="1 Kings 2:28"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The text pauses to clarify something easy to miss. Joab had stayed loyal to David during
            Absalom&apos;s uprising, years earlier. He only backed Adonijah this one time. Loyalty on one occasion does not cancel the
            unpaid bloodguilt from Abner and Amasa that David named back in verse five. Joab grabs the altar
            the exact way Adonijah did in the previous chapter, hoping for the same outcome.
          </p>
        </div>
        <VerseQuote
          text="Then Solomon sent Benaiah the son of Jehoiada, saying, Go, fall upon him."
          reference="1 Kings 2:29"
        />
        <VerseQuote
          text="And Benaiah came to the tabernacle of the LORD, and said unto him, Thus saith the king, Come forth. And he said, Nay; but I will die here. And Benaiah brought the king word again, saying, Thus said Joab, and thus he answered me."
          reference="1 Kings 2:30"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The altar protected Adonijah. It does not protect Joab, and the chapter explains
            exactly why.</strong> The law of Moses never treated the altar as cover for a man guilty of
            premeditated murder: &quot;if a man come presumptuously upon his neighbour, to slay him with
            guile; thou shalt take him from mine altar, that he may die&quot; (Exodus 21:14). Adonijah&apos;s
            crime was ambition. Joab&apos;s was two killings in cold blood that were never answered for.
          </p>
        </div>
        <VerseQuote
          text="And the king said unto him, Do as he hath said, and fall upon him, and bury him; that thou mayest take away the innocent blood, which Joab shed, from me, and from the house of my father."
          reference="1 Kings 2:31"
        />
        <VerseQuote
          text="Their blood shall therefore return upon the head of Joab, and upon the head of his seed for ever: but upon David, and upon his seed, and upon his house, and upon his throne, shall there be peace for ever from the LORD."
          reference="1 Kings 2:33"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Solomon states the purpose out loud. This is not revenge for its own sake. It is removing
            bloodguilt that had sat on David&apos;s household for decades, so that the line now carries only
            Joab&apos;s punishment, not his crime.
          </p>
        </div>
        <VerseQuote
          text="So Benaiah the son of Jehoiada went up, and fell upon him, and slew him: and he was buried in his own house in the wilderness."
          reference="1 Kings 2:34"
        />

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. Shimei&apos;s Three Years Run Out (verses 36 to 46)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The last name on David&apos;s list gets the most patient treatment of any of them.</p>
        </div>
        <VerseQuote
          text="And the king sent and called for Shimei, and said unto him, Build thee an house in Jerusalem, and dwell there, and go not forth thence any whither."
          reference="1 Kings 2:36"
        />
        <VerseQuote
          text="For it shall be, that on the day thou goest out, and passest over the brook Kidron, thou shalt know for certain that thou shalt surely die: thy blood shall be upon thine own head."
          reference="1 Kings 2:37"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Solomon gives Shimei a clear boundary and a clear consequence, stated to his face,
            years before anything happens.</strong> This is not a trap sprung without warning. Shimei agrees
            to it willingly.
          </p>
        </div>
        <VerseQuote
          text="And Shimei said unto the king, The saying is good: as my lord the king hath said, so will thy servant do. And Shimei dwelt in Jerusalem many days."
          reference="1 Kings 2:38"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Three years pass without incident, and then Shimei breaks the one rule he was given.</p>
        </div>
        <VerseQuote
          text="And it came to pass at the end of three years, that two of the servants of Shimei ran away unto Achish son of Maachah king of Gath. And they told Shimei, saying, Behold, thy servants be in Gath."
          reference="1 Kings 2:39"
        />
        <VerseQuote
          text="And Shimei arose, and saddled his ass, and went to Gath to Achish to seek his servants: and Shimei went, and brought his servants from Gath."
          reference="1 Kings 2:40"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Gath lay west of Jerusalem, so the trip required crossing the Kidron that Solomon had named
            specifically. Retrieving runaway servants is an understandable errand. It is still the one errand
            Shimei had already agreed would cost him his life.
          </p>
        </div>
        <VerseQuote
          text="The king said moreover to Shimei, Thou knowest all the wickedness which thine heart is privy to, that thou didst to David my father: therefore the LORD shall return thy wickedness upon thine own head;"
          reference="1 Kings 2:44"
        />
        <VerseQuote
          text="So the king commanded Benaiah the son of Jehoiada; which went out, and fell upon him, that he died. And the kingdom was established in the hand of Solomon."
          reference="1 Kings 2:46"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The chapter&apos;s final sentence answers its own earlier line. Verse twelve said Solomon&apos;s
            kingdom &quot;was established greatly&quot; the moment he sat down. Verse forty six says it is
            &quot;established in the hand of Solomon&quot; only after every name on David&apos;s list has
            been dealt with. A throne and a settled throne are not the same thing.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Kings 2 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Was it fair for Solomon to kill Adonijah just for asking for Abishag?</strong> What the
            text says: verse 22 has Solomon treat the request as equal to asking for the kingdom itself,
            naming Adonijah, Abiathar, and Joab together as one ongoing threat. How this is read: most readers
            take the request in its ancient context, where marrying a former king&apos;s woman openly signaled
            a claim on the throne, which makes this read as a second attempt at the crown rather than an
            innocent favor. The text gives no sign Solomon acted on suspicion alone; it ties the sentence
            directly to Adonijah breaking the condition on his earlier pardon.
          </p>
          <p>
            <strong>Was David asking Solomon to commit murder, or to deliver justice?</strong> What the text
            says: verse 5 frames Joab&apos;s killings of Abner and Amasa as unavenged bloodguilt, and verse 9
            asks Solomon to hold Shimei &quot;not guiltless&quot; rather than ordering a specific punishment.
            How this is read: most readers separate this from a personal grudge because the law of Moses
            treated bloodguilt from murder as something that had to be answered, not forgiven by royal
            silence. David is handing Solomon unfinished legal business, not a hit list, even though the
            result for both men is death.
          </p>
          <p>
            <strong>Why did grabbing the altar save Adonijah in chapter 1 but not Joab here?</strong> What the
            text says: both men catch hold of the same altar&apos;s horns. Solomon spares one and has the
            other killed there. How this is read: the law never treated the altar as protection for every
            kind of guilt. Exodus 21:14 specifically excludes a premeditated killer from that protection.
            Adonijah&apos;s offense was ambition under a condition of mercy; Joab&apos;s was deliberate
            bloodshed that the law never allowed sanctuary to cover.
          </p>
          <p>
            <strong>Was it just to execute Shimei years after he had already been pardoned the first
            time?</strong> What the text says: 2 Samuel 19 records David swearing not to kill Shimei with the
            sword, and 1 Kings 2:8 and 9 show David later telling Solomon to hold him accountable anyway.
            How this is read: most readers see David&apos;s oath as narrowly worded, covering only his own
            hand and that one moment at the Jordan, which left Solomon free to set new terms. Shimei agreed
            to those terms himself in verse 38 and broke them only through his own choice to leave the city.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Kings 2
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Kings 2:2 and 3</h3>
        <VerseQuote
          text="I go the way of all the earth: be thou strong therefore, and shew thyself a man; And keep the charge of the LORD thy God, to walk in his ways, to keep his statutes, and his commandments, and his judgments, and his testimonies, as it is written in the law of Moses, that thou mayest prosper in all that thou doest, and whithersoever thou turnest thyself:"
          reference="1 Kings 2:2 and 3"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A dying father&apos;s real final word to his son, obedience first, before any charge about enemies or armies.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Kings 2:9</h3>
        <VerseQuote
          text="Now therefore hold him not guiltless: for thou art a wise man, and knowest what thou oughtest to do unto him; but his hoar head bring thou down to the grave with blood."
          reference="1 Kings 2:9"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          David handing Solomon an old, unpaid debt instead of carrying it to the grave unanswered.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Kings 2:12</h3>
        <VerseQuote
          text="Then sat Solomon upon the throne of David his father; and his kingdom was established greatly."
          reference="1 Kings 2:12"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse the rest of the chapter quietly argues with, a throne that looked settled long before it actually was.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Kings 2:33</h3>
        <VerseQuote
          text="Their blood shall therefore return upon the head of Joab, and upon the head of his seed for ever: but upon David, and upon his seed, and upon his house, and upon his throne, shall there be peace for ever from the LORD."
          reference="1 Kings 2:33"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Solomon stating plainly why Joab had to die, not for revenge, but so his father&apos;s house no longer carried someone else&apos;s guilt.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Kings 2:46</h3>
        <VerseQuote
          text="So the king commanded Benaiah the son of Jehoiada; which went out, and fell upon him, that he died. And the kingdom was established in the hand of Solomon."
          reference="1 Kings 2:46"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The chapter&apos;s true ending, a kingdom that is only finally settled once every piece of old business is closed.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Kings 2
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 1 Kings 2?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David gives Solomon a final charge to obey God and settle old debts, then dies after reigning forty
          years. Solomon then executes Adonijah for claiming Abishag, removes Abiathar from the priesthood,
          has Joab killed at the altar for old bloodguilt, and finally executes Shimei after he breaks the
          terms of his pardon, closing with the kingdom fully established in Solomon&apos;s hand.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was David&apos;s final charge to Solomon?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David told Solomon first to keep God&apos;s law as written through Moses, then gave him specific
          instructions about three men: judgment for Joab, kindness for Barzillai&apos;s sons, and
          accountability for Shimei. Obedience to God came before any of the political business that followed.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did David want Joab punished?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Joab had murdered Abner and Amasa during times of peace, using trust to get close enough to kill
          them, and David never punished him for either death during his own reign. David handed that unpaid
          bloodguilt to Solomon rather than letting it go unanswered.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Barzillai, and why does David mention him?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Barzillai was an elderly Gileadite who supplied David with food during Absalom&apos;s rebellion,
          then declined David&apos;s offer of a home in the palace. David repaid that kindness by asking
          Solomon to give Barzillai&apos;s sons a permanent place at the royal table.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Solomon execute Adonijah over Abishag?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Asking to marry a former king&apos;s woman was understood as a claim to that king&apos;s throne,
          not a personal romantic request. Solomon treated it as Adonijah breaking the condition of good
          behavior attached to his earlier pardon, backed by the same men who supported his first coup attempt.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why wasn&apos;t Abiathar killed along with Joab?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Solomon called him worthy of death but spared him because of his years of loyalty carrying the ark
          for David. He lost his position as priest instead of his life, and the chapter ties that removal to
          an old prophecy against Eli&apos;s priestly line.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why didn&apos;t the altar protect Joab the way it protected Adonijah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The law of Moses never granted sanctuary at the altar to a deliberate murderer. Adonijah&apos;s
          offense was a political claim under a condition of mercy, while Joab&apos;s was premeditated
          killing that the altar was never meant to cover.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Solomon wait years to execute Shimei?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Solomon set a clear condition, stay in Jerusalem or die, and Shimei agreed to it and kept it for
          three years. The execution only followed once Shimei chose to leave the city on his own, breaking
          terms he had accepted in his own words.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How many years did David reign?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Forty years total, seven as king in Hebron over Judah alone and thirty three more as king in
          Jerusalem over the whole united kingdom.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does 1 Kings 2 end?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It ends with Shimei&apos;s execution and the summary line that the kingdom was established in
          Solomon&apos;s hand, a deliberate echo and correction of the earlier verse that called the kingdom
          established the moment Solomon sat down.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Kings 2 is not a pleasant chapter, but it is an honest one about what settling a kingdom actually costs.</p>
          <p>
            📌 <strong>A last word still carries weight long after the person who said it is gone.</strong>{" "}
            David spoke once, about obedience and about three names, and Solomon spent his first days as king
            acting on every part of it.
          </p>
          <p>
            📌 <strong>Mercy with a condition attached is not the same as mercy with no limits.</strong>{" "}
            Adonijah and Shimei were both spared once. Both lost that mercy the moment they broke the
            specific term it was built on.
          </p>
          <p>
            📌 <strong>Unanswered guilt does not disappear just because no one brings it up.</strong>{" "}
            Joab&apos;s crimes sat unpunished for years under David. They did not stay buried under Solomon.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Think of one piece of unfinished business you have been letting sit, a debt, a grudge, a promise
            half kept. David did not leave his for someone else to stumble onto. Name it plainly, the way he did, before you hand it off.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
