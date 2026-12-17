import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-7-explained", {
  title: "2 Chronicles 7 Explained: Fire Falls and God Answers Solomon",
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

export default function TwoChroniclesSevenExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-7-explained"
      title={<>📖 2 Chronicles 7 Explained: Fire Falls and God Answers Solomon</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Solomon is still on his knees. He has not even finished the last word of his prayer.</p>
            <p>
              <strong>2 Chronicles 7 explained</strong> is the chapter where God answers out loud, in fire, in front
              of the entire nation. The sacrifice disappears in flame before anyone can light it. The glory that
              once drove the priests out of the house in chapter 5 fills it again, this time with all Israel watching
              from outside. Then, once the feast ends and the crowd goes home, God speaks to Solomon alone, at night,
              and gives him the most quoted promise and the most overlooked warning in the whole book.
            </p>
            <p>Maybe you have heard verse 14 quoted by itself more times than you have ever read verses 19 through 22.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why did the fire fall before Solomon even stood up from praying?</li>
            <li>❓ Did Solomon keep the feast for fourteen days or twenty three?</li>
            <li>❓ Who is &quot;my people, which are called by my name&quot; actually talking about?</li>
            <li>❓ And why does God warn about losing the temple the same night he promises to bless it?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>God answers the public prayer with public fire, then answers the private request with a
              private, conditional promise.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the fire and the glory, the sacrifice too large for
              the altar that was built for it, the feast and its exact calendar, and the night conversation where God
              answers Solomon&apos;s prayer point by point, then tells him plainly what could undo everything he just
              built.
            </p>
            <p>Read it slowly. The warning at the end is doing just as much work as the promise everyone remembers.</p>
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
            <ArticleLink href="/blog/2-chronicles-6-explained">2 Chronicles 6</ArticleLink> ended with Solomon still
            kneeling on his bronze platform, closing his long prayer of dedication with words that echo Psalm 132:
            &quot;arise, O LORD God, into thy resting place... let thy priests be clothed with salvation.&quot; He
            had just asked God to hear Israel&apos;s prayers from heaven, forgive their sin, and remember his mercy
            toward David.
          </p>
          <p>
            📌 <strong>Chapter 6 ends with a request. Chapter 7 opens with the answer, and it does not wait for
            Solomon to say amen first.</strong>
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 7 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Fire Falls and the Glory Fills the House Again (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens mid motion, before Solomon has even risen from his knees.</p>
        </div>
        <VerseQuote
          text="Now when Solomon had made an end of praying, the fire came down from heaven, and consumed the burnt offering and the sacrifices; and the glory of the LORD filled the house."
          reference="2 Chronicles 7:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>The timing is the point.</strong> There is no gap between Solomon finishing his prayer and
            fire falling from heaven. God&apos;s answer is immediate, visible, and impossible to miss, the same kind
            of fire that fell on Mount Carmel generations later when a different prophet needed Israel to know
            exactly who was God and who was not.
          </p>
          <p>
            That fire does something practical first. It finishes the sacrifice, and it also finishes the moment
            chapter 5 had left unresolved.
          </p>
        </div>
        <VerseQuote
          text="And the priests could not enter into the house of the LORD, because the glory of the LORD had filled the LORD's house."
          reference="2 Chronicles 7:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            This is the second time in two chapters a priest gets shut out of the building by God&apos;s own glory.
            In <ArticleLink href="/blog/2-chronicles-5-explained">2 Chronicles 5</ArticleLink>, the cloud stopped the
            priests from standing to minister the moment the music became one unified sound. Here the fire and glory
            stop them again, this time with the whole nation standing outside watching it happen.
          </p>
        </div>
        <VerseQuote
          text="And when all the children of Israel saw how the fire came down, and the glory of the LORD upon the house, they bowed themselves with their faces to the ground upon the pavement, and worshipped, and praised the LORD, saying, For he is good; for his mercy endureth for ever."
          reference="2 Chronicles 7:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Every single person in that crowd sees the same fire land on the same altar.</strong> There is
            no private vision here, no single witness anyone could later doubt. The line they say back, &quot;he is
            good, his mercy endureth for ever,&quot; is the same refrain the Levites sang in chapter 5. Israel
            answers fire from heaven with a worship line they already knew by heart.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. A Sacrifice Too Large for the Altar It Was Built For (verses 4 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Once the fire falls, the actual dedication offerings begin, and the numbers are enormous.</p>
        </div>
        <VerseQuote
          text="Then the king and all the people offered sacrifices before the LORD. And king Solomon offered a sacrifice of twenty and two thousand oxen, and an hundred and twenty thousand sheep: so the king and all the people dedicated the house of God."
          reference="2 Chronicles 7:4 and 5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Twenty two thousand oxen and a hundred and twenty thousand sheep, offered in a matter of days, is more
            animals than the bronze altar{" "}
            <ArticleLink href="/blog/2-chronicles-4-explained">Solomon built in chapter 4</ArticleLink> was ever
            designed to hold. The text does not hide that problem. It states it outright.
          </p>
        </div>
        <VerseQuote
          text="Moreover Solomon hallowed the middle of the court that was before the house of the LORD: for there he offered burnt offerings, and the fat of the peace offerings, because the brasen altar which Solomon had made was not able to receive the burnt offerings, and the meat offerings, and the fat."
          reference="2 Chronicles 7:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Solomon does not shrink the offering to fit the altar. He expands the sacred ground instead
            and hallows the whole middle courtyard to hold what the people actually brought.</strong> The dedication
            was planned generously, and when it outgrew the one piece of furniture built for it, the solution was
            to make more room, not to turn worshippers away.
          </p>
          <p>Verse 6 adds one more detail about who was doing what during all of this.</p>
        </div>
        <VerseQuote
          text="And the priests waited on their offices: the Levites also with instruments of musick of the LORD, which David the king had made to praise the LORD, because his mercy endureth for ever, when David praised by their ministry; and the priests sounded trumpets before them, and all Israel stood."
          reference="2 Chronicles 7:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The instruments being used are specifically the ones David made, not new ones built for the occasion.
            The temple is brand new. The worship running inside it is inherited, carried over from a king who never
            lived to see this day.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A Feast With an Exact Calendar (verses 8 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Chronicles is unusually precise here about how long everything actually took.</p>
        </div>
        <VerseQuote
          text="Also at the same time Solomon kept the feast seven days, and all Israel with him, a very great congregation, from the entering in of Hamath unto the river of Egypt."
          reference="2 Chronicles 7:8"
        />
        <VerseQuote
          text="And in the eighth day they made a solemn assembly: for they kept the dedication of the altar seven days, and the feast seven days."
          reference="2 Chronicles 7:9"
        />
        <VerseQuote
          text="And on the three and twentieth day of the seventh month he sent the people away into their tents, glad and merry in heart for the goodness that the LORD had shewed unto David, and to Solomon, and to Israel his people."
          reference="2 Chronicles 7:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Two separate seven day periods sit back to back here, not one.</strong> Seven days dedicated
            the altar itself, then the regular Feast of Tabernacles ran its own seven days, with an eighth day
            solemn assembly on top of that, exactly as Moses had already prescribed for that feast generations
            earlier. The crowd does not go home until the twenty third day of the seventh month.
          </p>
          <p>
            The crowd itself is worth noticing too. &quot;From the entering in of Hamath unto the river of
            Egypt&quot; names the full north to south stretch of the land, Israel at its widest possible reach,
            gathered in one place for one dedication.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The House Is Finished, and God Appears to Solomon by Night (verses 11 and 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With the crowd sent home, the chapter shifts from public celebration to a private night conversation.</p>
        </div>
        <VerseQuote
          text="Thus Solomon finished the house of the LORD, and the king's house: and all that came into Solomon's heart to make in the house of the LORD, and in his own house, he prosperously effected."
          reference="2 Chronicles 7:11"
        />
        <VerseQuote
          text="And the LORD appeared to Solomon by night, and said unto him, I have heard thy prayer, and have chosen this place to myself for an house of sacrifice."
          reference="2 Chronicles 7:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 This is not the first time God has spoken to Solomon by night.{" "}
            <ArticleLink href="/blog/2-chronicles-1-explained">2 Chronicles 1</ArticleLink> records God appearing to
            him at Gibeon the same way, offering him anything he wanted, and Solomon asking for wisdom instead of
            riches. Years later, the same kind of night appearance now answers the prayer Solomon prayed as a grown
            king standing in a finished temple.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. God Answers the Prayer, Point by Point (verses 13 to 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            What God says next directly answers the list of disasters Solomon prayed over in{" "}
            <ArticleLink href="/blog/2-chronicles-6-explained">chapter 6</ArticleLink>.
          </p>
        </div>
        <VerseQuote
          text="If I shut up heaven that there be no rain, or if I command the locusts to devour the land, or if I send pestilence among my people;"
          reference="2 Chronicles 7:13"
        />
        <VerseQuote
          text="If my people, which are called by my name, shall humble themselves, and pray, and seek my face, and turn from their wicked ways; then will I hear from heaven, and will forgive their sin, and will heal their land."
          reference="2 Chronicles 7:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Verse 14 is one of the most quoted verses in the entire Old Testament, and it is a direct
            answer to a direct question.</strong> Solomon asked God to hear and forgive when drought, famine, or
            defeat hit Israel because of their sin. God answers with the exact same categories: no rain, locusts,
            pestilence, and the same four step response he asks for in return: humble themselves, pray, seek his
            face, turn from their wicked ways.
          </p>
          <p>Verse 15 ties the promise back to the specific request Solomon made on his bronze platform.</p>
        </div>
        <VerseQuote
          text="Now mine eyes shall be open, and mine ears attent unto the prayer that is made in this place."
          reference="2 Chronicles 7:15"
        />
        <VerseQuote
          text="For now have I chosen and sanctified this house, that my name may be there for ever: and mine eyes and mine heart shall be there perpetually."
          reference="2 Chronicles 7:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Solomon had asked, in chapter 6, &quot;that thine eyes may be open upon this house day and night.&quot;
            God&apos;s answer repeats his own words back almost exactly. This is not a generic blessing. It is a
            direct, line by line reply to what Solomon actually prayed.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. A Promise With a Condition, and a Warning With Teeth (verses 17 to 22)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Then God turns from the nation to Solomon personally, and the promise comes with an &quot;if&quot; attached.</p>
        </div>
        <VerseQuote
          text="And as for thee, if thou wilt walk before me, as David thy father walked, and do according to all that I have commanded thee, and shalt observe my statutes and my judgments; Then will I stablish the throne of thy kingdom, according as I have covenanted with David thy father, saying, There shall not fail thee a man to be ruler in Israel."
          reference="2 Chronicles 7:17 and 18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The throne promised to David is still conditioned on Solomon&apos;s own obedience.</strong>{" "}
            The dynasty is secure in God&apos;s covenant with David, but Solomon&apos;s own place in it is not a
            blank check. Walking as David walked is the standard, not being born a son of David.
          </p>
          <p>Then the warning arrives, and it is aimed at the whole nation, not Solomon alone.</p>
        </div>
        <VerseQuote
          text="But if ye turn away, and forsake my statutes and my commandments, which I have set before you, and shall go and serve other gods, and worship them; Then will I pluck them up by the roots out of my land which I have given them; and this house, which I have sanctified for my name, will I cast out of my sight, and will make it to be a proverb and a byword among all nations."
          reference="2 Chronicles 7:19 and 20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>The same house God just said his eyes and heart would be in perpetually, he now says he will
            cast out of his sight.</strong> Chosen and sanctified does not mean untouchable. The temple&apos;s
            standing rests on the same condition the throne does.
          </p>
        </div>
        <VerseQuote
          text="And this house, which is high, shall be an astonishment to every one that passeth by it; so that he shall say, Why hath the LORD done thus unto this land, and unto this house? And it shall be answered, Because they forsook the LORD God of their fathers, which brought them forth out of the land of Egypt, and laid hold on other gods, and worshipped them, and served them: therefore hath he brought all this evil upon them."
          reference="2 Chronicles 7:21 and 22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 God even scripts the conversation strangers will have about the ruins, centuries before anyone asks
            the question. Chronicles was written for readers who had already watched Jerusalem fall and the temple
            burn. This warning was not a vague possibility to its first audience. It was their own recent history,
            explained in advance.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 7 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Did Solomon keep the feast for fourteen days, or twenty three?</strong> What the text says: 2
            Chronicles 7:9 and 10 describe seven days dedicating the altar, then seven more days for the Feast of
            Tabernacles with an eighth day solemn assembly, and the crowd going home on the twenty third day of the
            seventh month. <ArticleLink href="/blog/1-kings-8-explained">1 Kings 8:65 and 66</ArticleLink> only says
            Solomon held a feast of &quot;seven days and seven days, even fourteen days&quot; and sent the people
            away &quot;on the eighth day.&quot; How this is read: the two accounts are not describing different
            events. Most readers take Kings as summarizing the total span loosely, fourteen days of feasting across
            two linked weeks, while Chronicles gives the fuller calendar, including the eighth day solemn assembly
            required by the law in Leviticus 23, and the actual date the crowd finally left. One book compressing a
            timeline the other spells out in full is not the same as the books disagreeing about what happened.
          </p>
          <p>
            <strong>Does 2 Chronicles 7:14 promise that any nation today can heal itself by prayer and
            repentance?</strong> What the text says: God is answering Solomon&apos;s specific prayer about &quot;my
            people, which are called by my name,&quot; the covenant nation of Israel, tied to the land he had given
            them and the house just dedicated to his name. How this is read: many Christians today apply verse 14 to
            their own country, as a call to national repentance and revival, and the four step pattern, humble,
            pray, seek, turn, genuinely does describe what repentance looks like for anyone. But the verse&apos;s own
            words, &quot;my people&quot; and &quot;their land,&quot; are addressed to Israel under its covenant with
            God, not to any other nation by name. Reading the pattern of repentance as a timeless principle is
            different from reading the specific promise as a guarantee made to a country that is not Israel.
          </p>
          <p>
            <strong>How can God say his eyes and heart will be in this house &quot;perpetually&quot; in verse 16,
            then say he will cast it out of his sight in verse 20?</strong> What the text says: both statements come
            from God in the same night speech, with no gap between them. Verse 16 is unconditional in its wording.
            Verse 20 is explicitly conditional, triggered only &quot;if ye turn away.&quot; How this is read: the
            temple&apos;s sanctification and Israel&apos;s covenant relationship are not the same promise. God
            commits himself fully to the house as long as the relationship holds, but the warning makes clear that
            commitment was never a guarantee that ran independent of the nation&apos;s own obedience. History bore
            this out exactly as warned, when Babylon destroyed the temple generations later.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 7
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 7:14</h3>
        <VerseQuote
          text="If my people, which are called by my name, shall humble themselves, and pray, and seek my face, and turn from their wicked ways; then will I hear from heaven, and will forgive their sin, and will heal their land."
          reference="2 Chronicles 7:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The most quoted verse in the chapter, and a direct reply to Solomon&apos;s own prayer, four specific steps
          answered with three specific promises.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 7:1</h3>
        <VerseQuote
          text="Now when Solomon had made an end of praying, the fire came down from heaven, and consumed the burnt offering and the sacrifices; and the glory of the LORD filled the house."
          reference="2 Chronicles 7:1"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          God&apos;s answer arrives before Solomon even stands up, in front of the entire nation, with nothing left
          to doubt about whose house this actually is.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 7:16</h3>
        <VerseQuote
          text="For now have I chosen and sanctified this house, that my name may be there for ever: and mine eyes and mine heart shall be there perpetually."
          reference="2 Chronicles 7:16"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          God&apos;s own commitment to the temple, stated as plainly as any promise in Chronicles, and the verse the
          warning two sentences later has to be read against.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 7:20</h3>
        <VerseQuote
          text="Then will I pluck them up by the roots out of my land which I have given them; and this house, which I have sanctified for my name, will I cast out of my sight, and will make it to be a proverb and a byword among all nations."
          reference="2 Chronicles 7:20"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The warning side of the same promise, spoken the same night, proving God&apos;s commitment to Israel was
          never separate from Israel&apos;s own obedience.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 7:3</h3>
        <VerseQuote
          text="And when all the children of Israel saw how the fire came down, and the glory of the LORD upon the house, they bowed themselves with their faces to the ground upon the pavement, and worshipped, and praised the LORD, saying, For he is good; for his mercy endureth for ever."
          reference="2 Chronicles 7:3"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          An entire nation watching the same miracle at the same moment, answering it with a worship line they
          already knew by heart.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 7
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 7 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Fire falls from heaven and consumes Solomon&apos;s sacrifice the moment he finishes praying, the glory of
          the LORD fills the temple a second time in front of the whole nation, Israel holds a feast lasting twenty
          three days, and God appears to Solomon by night to answer his prayer and warn him what could undo it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does 2 Chronicles 7:14 mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It is God&apos;s direct answer to Solomon&apos;s prayer in chapter 6, promising that when Israel, &quot;my
          people, which are called by my name,&quot; humbles itself, prays, seeks God, and turns from sin, he will
          hear from heaven, forgive their sin, and heal their land. It is addressed to Israel under its covenant with
          God, not to any other nation by name.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did fire fall from heaven in this chapter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 1 says the fire came down the moment Solomon finished praying, consuming the burnt offering and
          sacrifices as a visible, public sign that God accepted the dedication of the temple. The whole congregation
          saw it happen and worshipped on the spot.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Solomon&apos;s feast last fourteen days or twenty three days?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 9 and 10 describe seven days dedicating the altar, seven more days for the Feast of Tabernacles, an
          eighth day solemn assembly, and the people going home on the twenty third day of the seventh month. 1
          Kings 8 summarizes the same event more loosely as fourteen days total.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why couldn&apos;t the priests enter the temple again?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 2 says the glory of the LORD had filled the house, the same reason the priests could not stand to
          minister in 2 Chronicles 5. It happens twice in consecutive chapters, each time stopping the regular
          service cold.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was the altar too small for?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 7 says the bronze altar Solomon built could not hold the volume of burnt offerings, meat offerings,
          and fat from twenty two thousand oxen and a hundred and twenty thousand sheep, so Solomon hallowed the
          entire middle of the court to make room for the sacrifices.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is the promise in verse 18 unconditional?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. Verse 17 attaches an explicit condition, that Solomon walk before God as David did and keep his
          statutes and judgments, before the promise to establish his throne in verse 18 follows. The dynasty is
          secured in God&apos;s covenant with David, but Solomon&apos;s own share in it depends on his obedience.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does God warn about the temple being destroyed right after blessing it?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 19 through 22 warn that if Israel forsakes God and worships other gods, the temple he just
          sanctified will be cast out of his sight and become an astonishment to other nations. Chronicles was
          written for readers who had already lived through exactly that, so the warning reads as explained history,
          not an empty threat.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens after this chapter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          2 Chronicles 8 opens twenty years later, after the temple and Solomon&apos;s own house are both finished,
          describing the cities he built, the people he put to forced labor, and the regular pattern of worship he
          established in the temple he had just dedicated.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 7 answers a prayer out loud, then hands Solomon a warning in the same breath.</p>
          <p>
            📌 <strong>God answered the public prayer publicly, and the private prayer privately.</strong> Fire fell
            in front of the whole nation. The night conversation about the throne and the warning came to Solomon
            alone.
          </p>
          <p>
            📌 <strong>Verse 14 was never written as a blank check for any nation that quotes it.</strong> It is
            God&apos;s specific answer to Israel&apos;s specific covenant, and the pattern of repentance inside it
            still applies to anyone, even where the exact promise does not.
          </p>
          <p>
            📌 <strong>A promise and a warning can both be true at the same time.</strong> God&apos;s eyes and heart
            were in that house perpetually, and that house still fell, because the warning was never a separate
            clause from the promise.
          </p>
          <p>You probably are not waiting on fire to fall from heaven this week. But you likely already know which half of this chapter, the promise or the warning, your own life needs to hear right now.</p>
          <p>So here is your one next step.</p>
          <p>Read verse 14 again, but do not stop there. Read it next to verse 20, and let both verses shape how you pray.</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
