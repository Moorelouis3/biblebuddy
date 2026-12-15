import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-chronicles-29-explained", {
  title: "1 Chronicles 29 Explained: David's Last Prayer and Solomon's Second Crowning",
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

export default function OneChroniclesTwentyNineExplainedPage() {
  return (
    <BlogPostShell
      slug="1-chronicles-29-explained"
      title={<>📖 1 Chronicles 29 Explained: David&apos;s Last Prayer and Solomon&apos;s Second Crowning</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>An old king empties his own pockets in front of his whole nation, then kneels down and tells everyone watching that none of it was really his to give.</p>
            <p>
              <strong>1 Chronicles 29 explained</strong> is the last chapter of 1 Chronicles, and it closes David&apos;s
              story the way almost nothing else in the Old Testament does: with a gift, a prayer, a coronation, and a
              death notice, all in thirty verses. David hands over his own personal fortune for the temple, asks the
              nation to match him, prays one of the most quoted prayers in the Bible over the pile of gold they
              bring, and then watches Solomon crowned king a second time before he himself dies in peace.
            </p>
            <p>Maybe you have skimmed this chapter for the numbers and missed the prayer sitting in the middle of it.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does David give his own personal wealth when the temple fund is already full?</li>
            <li>❓ What is David actually praying for in the middle of a building campaign?</li>
            <li>❓ Why does Solomon get crowned a second time, as if the first one did not count?</li>
            <li>❓ And why does David&apos;s whole forty year reign get summed up in five short verses?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>1 Chronicles 29 is David closing out his reign the only way he knows how: giving first,
              praying second, and handing Solomon a kingdom with nothing left undone that he could still do
              himself.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the personal fortune David adds on top of
              everything already gathered, the flood of giving it triggers from the rest of the nation, the prayer
              David prays over the pile, the hard theology buried inside that prayer, Solomon&apos;s second
              coronation, and the five verses that sum up forty years of David&apos;s life.
            </p>
            <p>A chapter that opens with gold and numbers ends up being the most personal prayer David ever prays in public.</p>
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
            <ArticleLink href="/blog/1-chronicles-28-explained">1 Chronicles 28</ArticleLink> gathered every leader
            David had ever appointed into one room so he could publicly confirm Solomon as his successor and hand
            him the temple&apos;s pattern, received &quot;by the spirit,&quot; down to the weight of gold for a
            single lamp.
          </p>
          <p>
            📌 <strong>Chapter 28 handed over the blueprint. Chapter 29 hands over the money to build it, and then
            hands over the throne itself.</strong> Same gathering, same day most likely, but a different kind of
            business. David already told Solomon privately that he could not build the house himself, back in{" "}
            <ArticleLink href="/blog/1-chronicles-22-explained">1 Chronicles 22</ArticleLink>, where the reason given
            was that his hands had shed blood in war. This chapter is where he finishes paying for a house his own
            hands will never touch.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Chronicles 29 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. One Last Gift, and One More Ask (verses 1 to 5)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David opens by naming the problem out loud, in front of the people he is leaving it to.</p>
        </div>
        <VerseQuote
          text="Furthermore David the king said unto all the congregation, Solomon my son, whom alone God hath chosen, is yet young and tender, and the work is great: for the palace is not for man, but for the LORD God."
          reference="1 Chronicles 29:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 David calls his own son &quot;young and tender&quot; in front of the whole assembly, not to shame him,
            but to make the size of the job plain. &quot;The palace is not for man, but for the LORD God&quot; is the
            whole chapter&apos;s argument in one line. No ordinary building fund will do for a house meant for God
            Himself.
          </p>
          <p>David then lists what he has already set aside from the royal treasury.</p>
        </div>
        <VerseQuote
          text="Now I have prepared with all my might for the house of my God the gold for things to be made of gold, and the silver for things of silver, and the brass for things of brass, the iron for things of iron, and wood for things of wood; onyx stones, and stones to be set, glistering stones, and of divers colours, and all manner of precious stones, and marble stones in abundance."
          reference="1 Chronicles 29:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            That is a full national treasury already committed. Verse 3 then adds something that was never required of
            him at all.
          </p>
        </div>
        <VerseQuote
          text="Moreover, because I have set my affection to the house of my God, I have of mine own proper good, of gold and silver, which I have given to the house of my God, over and above all that I have prepared for the holy house, Even three thousand talents of gold, of the gold of Ophir, and seven thousand talents of refined silver, to overlay the walls of the houses withal."
          reference="1 Chronicles 29:3 and 4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;Of mine own proper good&quot; is the detail that turns a king&apos;s budget line into a
            personal gift.</strong> David had already given the nation&apos;s treasury. This gold and silver, three
            thousand talents of gold alone, comes out of his own personal estate, on top of everything the crown had
            already committed. Then, instead of simply announcing his gift and sitting down, he turns it into an
            invitation.
          </p>
        </div>
        <VerseQuote
          text="The gold for things of gold, and the silver for things of silver, and for all manner of work to be made by the hands of artificers. And who then is willing to consecrate his service this day unto the LORD?"
          reference="1 Chronicles 29:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 David does not command anyone to give. He asks a question and waits. &quot;Consecrate his service&quot;
            means setting something apart as holy, filling your own hand with an offering the way a priest&apos;s
            hand was once filled at his ordination. David is not just raising money. He is asking who else wants
            this day to mean something.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Israel Answers the Question (verses 6 to 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The answer to David&apos;s question comes fast, and it comes from everyone he had already organized.</p>
        </div>
        <VerseQuote
          text="Then the chief of the fathers and princes of the tribes of Israel, and the captains of thousands and of hundreds, with the rulers of the king's work, offered willingly,"
          reference="1 Chronicles 29:6"
        />
        <VerseQuote
          text="And gave for the service of the house of God of gold five thousand talents and ten thousand drams, and of silver ten thousand talents, and of brass eighteen thousand talents, and one hundred thousand talents of iron."
          reference="1 Chronicles 29:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The same tribal princes and army captains named across the previous chapter are the ones giving
            here. David spent chapters building a structure of leaders, and the first thing that structure does once
            it is fully assembled is give away a fortune.
          </p>
        </div>
        <VerseQuote
          text="And they with whom precious stones were found gave them to the treasure of the house of the LORD, by the hand of Jehiel the Gershonite."
          reference="1 Chronicles 29:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
Jehiel is identified here as a Gershonite, and <ArticleLink href="/blog/1-chronicles-26-explained">1 Chronicles 26</ArticleLink> already
            named that same Gershonite family line as the one put in charge of the temple treasuries. So even the
            gift itself flows through an office David had already set up rather than through some new arrangement
            improvised for the occasion.
          </p>
        </div>
        <VerseQuote
          text="Then the people rejoiced, for that they offered willingly, because with perfect heart they offered willingly to the LORD: and David the king also rejoiced with great joy."
          reference="1 Chronicles 29:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice what the people rejoice over. Not the amount. The willingness.</strong> The word
            &quot;willingly&quot; appears three times across verses 6 and 9 alone. &quot;With perfect heart&quot; is the same phrase
            David will use about Solomon a few verses later, and it means wholehearted, not flawless. A gift given
            under pressure would have filled the same treasury without producing any of this joy.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. David Blesses the LORD in Front of Everyone (verses 10 to 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Standing over a pile of gold he just helped raise, David does not take credit. He prays.</p>
        </div>
        <VerseQuote
          text="Wherefore David blessed the LORD before all the congregation: and David said, Blessed be thou, LORD God of Israel our father, for ever and ever."
          reference="1 Chronicles 29:10"
        />
        <VerseQuote
          text="Thine, O LORD, is the greatness, and the power, and the glory, and the victory, and the majesty: for all that is in the heaven and in the earth is thine; thine is the kingdom, O LORD, and thou art exalted as head above all."
          reference="1 Chronicles 29:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 David lists five things that belong to God: greatness, power, glory, victory, and majesty. This is the
            same list a much later prayer borrows almost word for word, &quot;for thine is the kingdom, and the
            power, and the glory, for ever,&quot; the line that closes the Lord&apos;s Prayer in Matthew&apos;s
            Gospel. A king giving away a fortune ends up supplying the language Jesus later teaches His own
            disciples to pray.
          </p>
        </div>
        <VerseQuote
          text="Both riches and honour come of thee, and thou reignest over all; and in thine hand is power and might; and in thine hand it is to make great, and to give strength unto all."
          reference="1 Chronicles 29:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>David is the richest man in the room, and the first full sentence out of his mouth is that
            riches themselves come from God.</strong> He is not praising God in spite of his own wealth. He is
            tracing his own wealth back to its actual source before he says anything else.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Everything Comes From Your Hand (verses 14 to 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David then turns the prayer from who God is to what that means for everyone who just gave.</p>
        </div>
        <VerseQuote
          text="But who am I, and what is my people, that we should be able to offer so willingly after this sort? for all things come of thee, and of thine own have we given thee."
          reference="1 Chronicles 29:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>This is the line that reframes the whole chapter.</strong> Every talent of gold just counted
            in verse 7, David&apos;s own three thousand talents included, gets described here as something that was
            already God&apos;s before it was ever given back. Giving, in David&apos;s own words, is returning
            something borrowed, not handing over something owned.
          </p>
        </div>
        <VerseQuote
          text="For we are strangers before thee, and sojourners, as were all our fathers: our days on the earth are as a shadow, and there is none abiding."
          reference="1 Chronicles 29:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 David says this as king, in Jerusalem, in the land God had already given Israel for good. He is not
            describing exile. He is describing how short a human life looks against God&apos;s own permanence, the
            same point Psalm 39 and Hebrews 11 make about every person who has ever lived, David included.
          </p>
        </div>
        <VerseQuote
          text="I know also, my God, that thou triest the heart, and hast pleasure in uprightness. As for me, in the uprightness of mine heart I have willingly offered all these things: and now have I seen with joy thy people, which are present here, to offer willingly unto thee."
          reference="1 Chronicles 29:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Then the prayer narrows from the whole nation down to one specific request.</p>
        </div>
        <VerseQuote
          text="O LORD God of Abraham, Isaac, and of Israel, our fathers, keep this for ever in the imagination of the thoughts of the heart of thy people, and prepare their heart unto thee: And give unto Solomon my son a perfect heart, to keep thy commandments, thy testimonies, and thy statutes, and to do all these things, and to build the palace, for the which I have made provision."
          reference="1 Chronicles 29:18 and 19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>David spent chapter 28 telling Solomon he could not hand him a perfect heart. Here, he does
            the only thing left available to him: he asks God for it instead.</strong> Every treasury, every pattern,
            every officer could be handed to Solomon directly. A perfect heart could only be prayed for.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Solomon Made King a Second Time (verses 20 to 25)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The prayer ends, and the assembly moves straight from giving to worship to feasting to crowning.</p>
        </div>
        <VerseQuote
          text="And David said to all the congregation, Now bless the LORD your God. And all the congregation blessed the LORD God of their fathers, and bowed down their heads, and worshipped the LORD, and the king."
          reference="1 Chronicles 29:20"
        />
        <VerseQuote
          text="And they sacrificed sacrifices unto the LORD, and offered burnt offerings unto the LORD, on the morrow after that day, even a thousand bullocks, a thousand rams, and a thousand lambs, with their drink offerings, and sacrifices in abundance for all Israel: And did eat and drink before the LORD on that day with great gladness. And they made Solomon the son of David king the second time, and anointed him unto the LORD to be the chief governor, and Zadok to be priest."
          reference="1 Chronicles 29:21 and 22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;The second time&quot; is easy to read past, but it is a real detail. Solomon had already been
            anointed once, urgently, while David was still alive but failing, after{" "}
            <ArticleLink href="/blog/1-kings-1-explained">1 Kings 1</ArticleLink> records his brother Adonijah trying
            to seize the throne first. Zadok anointed Solomon at Gihon that day to settle the question fast. This
            second anointing, in front of the whole assembled nation David gathered in this chapter, is the calm,
            public, unhurried version of the same thing.
          </p>
        </div>
        <VerseQuote
          text="Then Solomon sat on the throne of the LORD as king instead of David his father, and prospered; and all Israel obeyed him."
          reference="1 Chronicles 29:23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;The throne of the LORD,&quot; not simply David&apos;s throne.</strong> Chronicles keeps
            reminding its readers that Israel&apos;s king always sat under a greater King. Solomon&apos;s own sons
            and all the surviving mighty men fall in line in the next verse, closing out any question of a divided
            loyalty.
          </p>
        </div>
        <VerseQuote
          text="And the LORD magnified Solomon exceedingly in the sight of all Israel, and bestowed upon him such royal majesty as had not been on any king before him in Israel."
          reference="1 Chronicles 29:25"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;As had not been on any king before him&quot; includes David himself. The chapter that closes
            David&apos;s own reign ends by saying, plainly, that his son&apos;s splendor would outshine his.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The Death of David, and the Record of a Reign (verses 26 to 30)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Forty years of history gets compressed into five short verses.</p>
        </div>
        <VerseQuote
          text="Thus David the son of Jesse reigned over all Israel. And the time that he reigned over Israel was forty years; seven years reigned he in Hebron, and thirty and three years reigned he in Jerusalem."
          reference="1 Chronicles 29:26 and 27"
        />
        <VerseQuote
          text="And he died in a good old age, full of days, riches, and honour: and Solomon his son reigned in his stead."
          reference="1 Chronicles 29:28"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Compare how little this says to how much{" "}
            <ArticleLink href="/blog/1-kings-2-explained">1 Kings 2</ArticleLink> says about the same death.
            Kings records David charging Solomon on his deathbed to deal with Joab for the blood he shed in peacetime
            and with Shimei for cursing him, unfinished business from decades earlier. Chronicles mentions none of
            it. &quot;Full of days, riches, and honour&quot; is the whole verdict this book gives, the same pattern
            already seen in the previous chapter, where the court conflict over the succession never gets named
            either.
          </p>
        </div>
        <VerseQuote
          text="Now the acts of David the king, first and last, behold, they are written in the book of Samuel the seer, and in the book of Nathan the prophet, and in the book of Gad the seer, With all his reign and his might, and the times that went over him, and over Israel, and over all the kingdoms of the countries."
          reference="1 Chronicles 29:29 and 30"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 These three named sources, a book of Samuel, a book of Nathan, and a book of Gad, are not simply the
            books of 1 and 2 Samuel sitting in your Bible today. Scholars take this as a reference to separate
            prophetic court records, now lost, that the biblical historians likely drew from when they wrote the
            books that did survive. The chapter ends by pointing past itself to sources its own first readers could
            still have checked.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Chronicles 29 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>If the temple fund was already full in verse 2, why did David also need to give his own
            personal fortune in verse 3?</strong> What the text says: verse 3 calls it a gift given &quot;because I
            have set my affection to the house of my God,&quot; over and above everything already prepared. How
            this is read: David&apos;s private gift was never about a shortfall. It was about love wanting to give
            more than duty required, the same instinct 2 Corinthians 8 and 9 later describe in the Macedonian
            churches who gave &quot;beyond their power&quot; out of joy rather than obligation.
          </p>
          <p>
            <strong>Why does David call Israel &quot;strangers and sojourners&quot; in verse 15 when they are
            standing in their own promised land?</strong> What the text says: the phrase sits right next to &quot;our
            days on the earth are as a shadow,&quot; a statement about time, not geography. How this is read: the
            land was genuinely Israel&apos;s, settled and secure under David. The point is that no human life,
            however settled, lasts long enough to actually own anything it holds. Hebrews 11:13 later uses nearly
            identical language about believers whose real home was always ahead of them, not behind them.
          </p>
          <p>
            <strong>Was Solomon&apos;s first anointing in 1 Kings 1 somehow invalid, since this chapter makes him
            king &quot;the second time&quot;?</strong> What the text says: verse 22 states plainly that this was the
            second time, with no suggestion the first one failed. How this is read: the first anointing, done in a
            hurry at Gihon to stop Adonijah&apos;s attempted coup, was fully real and fully effective. This second
            one in front of the whole nation was not a correction. It was the public, unrushed version of a crowning
            that first had to happen fast to keep the throne from being stolen.
          </p>
          <p>
            <strong>Why does Chronicles give David&apos;s death five quiet verses when 1 Kings 2 gives it a much
            longer, harder scene?</strong> What the text says: verses 26 to 28 record only his reign&apos;s length
            and that he died &quot;full of days, riches, and honour.&quot; How this is read: Chronicles was written
            for a generation returned from exile, focused on a clean legitimate line from David to the temple to
            the throne, the same priority already seen in{" "}
            <ArticleLink href="/blog/1-chronicles-28-explained">1 Chronicles 28</ArticleLink>&apos;s silence about
            the succession fight. Leaving out Joab and Shimei is not a disagreement with Kings about what happened.
            It is a different book choosing a different ending for the same life.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Chronicles 29
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Chronicles 29:14</h3>
        <VerseQuote
          text="But who am I, and what is my people, that we should be able to offer so willingly after this sort? for all things come of thee, and of thine own have we given thee."
          reference="1 Chronicles 29:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that reframes every offering ever given to God. David gave three thousand talents of his own
          gold and still calls it something he was only handing back.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Chronicles 29:11</h3>
        <VerseQuote
          text="Thine, O LORD, is the greatness, and the power, and the glory, and the victory, and the majesty: for all that is in the heaven and in the earth is thine; thine is the kingdom, O LORD, and thou art exalted as head above all."
          reference="1 Chronicles 29:11"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The oldest words behind the closing line of the Lord&apos;s Prayer, prayed by a king standing over a pile
          of gold he just raised.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Chronicles 29:19</h3>
        <VerseQuote
          text="And give unto Solomon my son a perfect heart, to keep thy commandments, thy testimonies, and thy statutes, and to do all these things, and to build the palace, for the which I have made provision."
          reference="1 Chronicles 29:19"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The one thing in this whole chapter David could not hand to his son directly. Everything else he could
          give. This, he could only ask for.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Chronicles 29:15</h3>
        <VerseQuote
          text="For we are strangers before thee, and sojourners, as were all our fathers: our days on the earth are as a shadow, and there is none abiding."
          reference="1 Chronicles 29:15"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Said by the king of a settled, secure nation in its own land, about how little any human life actually
          holds onto anything for long.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Chronicles 29:28</h3>
        <VerseQuote
          text="And he died in a good old age, full of days, riches, and honour: and Solomon his son reigned in his stead."
          reference="1 Chronicles 29:28"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Forty years, a near-execution of his own son&apos;s rival, a rebellion, a census that cost thousands of
          lives, and this is the sentence Chronicles gives his death.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Chronicles 29
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 1 Chronicles 29 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David gives his own personal fortune toward the temple, the nation matches him willingly, David prays a
          prayer over the gift that credits everything to God, and the chapter ends with Solomon crowned king a
          second time and David&apos;s death after a forty year reign.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How much did David personally give for the temple?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 4 names three thousand talents of gold from Ophir and seven thousand talents of refined silver, on
          top of everything the national treasury had already set aside in verse 2.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was Solomon made king twice?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The first anointing in 1 Kings 1 was rushed, done at Gihon to stop his brother Adonijah from seizing the
          throne while David was still alive. This chapter&apos;s crowning, in front of the whole assembled nation,
          was the calm, public version of the same thing, not a redo of a failed first attempt.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;of thine own have we given thee&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David&apos;s own explanation, in verse 14, for why no one should feel proud of what they just gave. Every
          gift to God, in David&apos;s own words, is simply God&apos;s own property being returned, not a person
          parting with something that was ever truly their own.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Where is the Lord&apos;s Prayer line about the kingdom and the power and the glory first found?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 11 of this chapter is the closest Old Testament source for that language, nearly a thousand years
          before Jesus taught His disciples to pray it in Matthew 6.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How long did David reign as king?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Forty years total, seven of them in Hebron before Jerusalem became his capital and thirty three after,
          exactly as verse 27 records.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why doesn&apos;t this chapter mention Joab or Shimei, if David dealt with them on his deathbed?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          That scene is recorded in 1 Kings 2, not Chronicles. Chronicles consistently leaves out the court conflict
          surrounding David&apos;s final days and succession, the same pattern already seen in the previous chapter,
          choosing instead to end his life with a short, honorable summary.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who were Jehiel the Gershonite and Gad the seer?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jehiel was a Levite from the Gershonite family already responsible for the temple treasuries, named here
          receiving the precious stones given in verse 8. Gad was a prophet who served David for decades, one of
          three named sources, alongside Samuel the seer and Nathan the prophet, for a fuller written record of
          David&apos;s reign that has not survived.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Are the books of Samuel, Nathan, and Gad the same as 1 and 2 Samuel in the Bible today?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Most likely not identical. These appear to be separate prophetic court records, now lost, rather than the
          biblical books that carry Samuel&apos;s name, which were compiled later and cover events after
          Samuel&apos;s own death.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does it mean that Israel were &quot;strangers and sojourners&quot; in their own land?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is a statement about how briefly any human life lasts, not a claim that Israel lacked a real home.
          David says it as king of a secure, settled nation, making the same point Hebrews 11 later makes about
          every believer&apos;s life on earth.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Chronicles 29 closes an entire book, and it closes it on David&apos;s knees, not on his throne.</p>
          <p>
            📌 <strong>Generosity that actually costs something still belongs to God before it is ever given.</strong>{" "}
            David&apos;s own gold, raised from his own estate, gets handed over with the flat statement that none of
            it was his to begin with.
          </p>
          <p>
            📌 <strong>Some things can be built, bought, or organized. A perfect heart can only be prayed for.</strong>{" "}
            David spent two chapters giving Solomon everything a king could hand to a successor. The one thing that
            actually mattered most, he had to ask God for instead.
          </p>
          <p>
            📌 <strong>A life can be summed up honestly without being summed up completely.</strong> Five verses
            cover forty years, &quot;full of days, riches, and honour,&quot; and that is a true verdict on David even
            though it is not the whole story Scripture tells about him elsewhere.
          </p>
          <p>
            You are probably not funding a temple this week. But you likely have something, money, time, a skill,
            that you could either hold onto as yours or hand back as borrowed.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Before you give anything away this week, say David&apos;s own words over it first: of thine own have I
            given thee. See if that changes how tightly you were holding it.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
