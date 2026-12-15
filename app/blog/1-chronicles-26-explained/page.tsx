import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-chronicles-26-explained", {
  title: "1 Chronicles 26 Explained: Gatekeepers and a Blessed House",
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

export default function OneChroniclesTwentySixExplainedPage() {
  return (
    <BlogPostShell
      slug="1-chronicles-26-explained"
      title={<>📖 1 Chronicles 26 Explained: Gatekeepers and a Blessed House</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>One family in this chapter is famous for one thing only: they said yes to housing something nobody else wanted in their home.</p>
            <p>
              <strong>1 Chronicles 26 explained</strong> is the chapter where David finishes staffing the house of
              the LORD. The musicians already have their twenty four courses from the last chapter. Now the
              gatekeepers get theirs, a family that once took in the ark of God when David was too afraid to, and
              whose household is still being counted as blessed for it decades later. Treasurers get named next,
              men in charge of gold and silver that soldiers from three very different reigns all gave to the
              same God. And the chapter closes far outside Jerusalem, with officers governing tribes on the other
              side of the Jordan in the fortieth year of David&apos;s reign.
            </p>
            <p>Maybe you have read a list of gatekeepers and skipped straight to the next chapter.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does the text call a Korahite gatekeeper one of &quot;the sons of Asaph&quot;?</li>
            <li>❓ Is the Obededom in this chapter really the same man who once kept the ark in his own house?</li>
            <li>❓ Why does a younger son end up as chief over his own older brothers?</li>
            <li>❓ And how did spoils dedicated by men who hated each other end up in the very same treasury?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>1 Chronicles 26 is David making sure the gates, the gold, and the government outside
              Jerusalem all get the same careful attention the music and the priesthood just received.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: the Korahite family guarding the gates, the
              household that is still called blessed for something it did long before this chapter opens, a son
              made chief ahead of his own older brothers, the lot that assigned every single gate, the treasurers
              who kept gold given by men who were anything but friends, and a closing list of officers governing
              territory David&apos;s own capital never touched.
            </p>
            <p>A list of names turns out to hold one of the clearest pictures of a promise paying off generations after it was made.</p>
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
            <ArticleLink href="/blog/1-chronicles-25-explained">1 Chronicles 25</ArticleLink> set apart three
            musical families, Asaph, Heman, and Jeduthun, then scheduled two hundred eighty eight trained
            musicians into twenty four courses by lot, with no advantage given to the teacher over his own
            student.
          </p>
          <p>
            📌 <strong>1 Chronicles 26 moves to the next job the temple still needs staffed: who stands at the
            gates, who watches the money, and who governs the people living too far from Jerusalem to be
            organized by a single building at all.</strong> Music alone does not secure a house or guard its
            treasures. This chapter is David making sure both of those jobs are filled before he is gone.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Chronicles 26 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Korahite Family Guards the Gates (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens on the first of the gatekeeping families, naming the father before the sons.</p>
        </div>
        <VerseQuote
          text="Concerning the divisions of the porters: Of the Korhites was Meshelemiah the son of Kore, of the sons of Asaph."
          reference="1 Chronicles 26:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;Porters&quot; here simply means gatekeepers, the Levites who controlled who and what came
            in and out of the house of God. Meshelemiah is a Korahite, a descendant of Korah, the same family
            name behind the rebellion that opened the earth in
            {" "}<ArticleLink href="/blog/numbers-16-explained">Numbers 16</ArticleLink>.
          </p>
          <p>
            💡 Korah himself died that day, but his sons did not. &quot;Notwithstanding the children of Korah
            died not&quot; is the one line Numbers gives their family afterward, and this chapter is proof of
            exactly how far that spared line went: all the way to a position of trust at the gates of the house
            of the LORD, generations later.
          </p>
          <p>
            ⚠️ Calling Meshelemiah &quot;of the sons of Asaph&quot; sounds, at first glance, like it should tie
            him to the famous musician Asaph from the last chapter. It does not. More on that below.
          </p>
          <p>Seven sons follow, named in order: Zechariah, Jediael, Zebadiah, Jathniel, Elam, Jehohanan, and Elioenai.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Obededom&apos;s Household, and Why the Text Stops to Say God Blessed Him (verses 4 to 8)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The second gatekeeping family gets a longer introduction, and the text interrupts its own list to explain why.</p>
        </div>
        <VerseQuote
          text="Moreover the sons of Obededom were, Shemaiah the firstborn, Jehozabad the second, Joah the third, and Sacar the fourth, and Nethaneel the fifth, Ammiel the sixth, Issachar the seventh, Peulthai the eighth: for God blessed him."
          reference="1 Chronicles 26:4 and 5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Eight sons, and the verse closes the list with four plain words: &quot;for God blessed
            him.&quot;</strong> That is not a stray comment. This Obededom is almost certainly the same man
            {" "}<ArticleLink href="/blog/2-samuel-6-explained">2 Samuel 6</ArticleLink> names as the one David
            trusted with the ark after Uzzah died touching it, the man whose entire household was blessed during
            the three months the ark sat in his house.
          </p>
        </div>
        <VerseQuote
          text="And the ark of the LORD continued in the house of Obededom the Gittite three months: and the LORD blessed Obededom, and all his household."
          reference="2 Samuel 6:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Other men were struck down for mishandling the ark that same year. Obededom simply opened his
            house to it, and decades later this chapter is still describing his family in those terms, eight
            sons and a houseful of capable men, every one of them traced straight back to that one act of
            welcome.
          </p>
          <p>The chapter keeps going through Obededom&apos;s household before giving the family its total.</p>
        </div>
        <VerseQuote
          text="All these of the sons of Obededom: they and their sons and their brethren, able men for strength for the service, were threescore and two of Obededom."
          reference="1 Chronicles 26:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;Threescore and two&quot; is old English for sixty two. One blessed household, three
            generations in, had grown into sixty two able men serving at the gates. Verse 6 adds one more detail
            along the way: Obededom&apos;s own firstborn, Shemaiah, had sons of his own who &quot;ruled throughout
            the house of their father,&quot; called &quot;mighty men of valour&quot; in verse 7. The blessing did
            not stop with Obededom. It kept multiplying through his children&apos;s children.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A Younger Son Made Chief, and a Third Family Named (verses 9 to 11)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Meshelemiah&apos;s own household gets its headcount first, then a third gatekeeping family appears with an unusual detail about leadership.</p>
        </div>
        <VerseQuote
          text="And Meshelemiah had sons and brethren, strong men, eighteen."
          reference="1 Chronicles 26:9"
        />
        <VerseQuote
          text="Also Hosah, of the children of Merari, had sons; Simri the chief, (for though he was not the firstborn, yet his father made him the chief;) Hilkiah the second, Tebaliah the third, Zechariah the fourth: all the sons and brethren of Hosah were thirteen."
          reference="1 Chronicles 26:10 and 11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The parenthesis in verse 10 is doing real work: &quot;for though he was not the firstborn,
            yet his father made him the chief.&quot;</strong> Scripture does not always treat birth order as
            fixed. Hosah himself chose Simri over whichever son actually came first, and the text says so
            plainly instead of quietly skipping past it.
          </p>
          <p>
            💡 That is a different kind of fairness than the lot you just watched decide everything in the
            last chapter. There, no father or teacher could pick a favorite; the draw settled it. Here, a father&apos;s own judgment
            settles it, and the chapter treats both methods as legitimate ways of assigning a position of trust.
          </p>
          <p>Hosah&apos;s family brings a third Levite branch, Merari, into a gatekeeping roster that already included Korah&apos;s line through Meshelemiah and now Obededom&apos;s household as well.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Lots Cast for Every Single Gate (verses 12 to 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With three families and their numbers established, the chapter explains how the actual gate assignments were made.</p>
        </div>
        <VerseQuote
          text="Among these were the divisions of the porters, even among the chief men, having wards one against another, to minister in the house of the LORD. And they cast lots, as well the small as the great, according to the house of their fathers, for every gate."
          reference="1 Chronicles 26:12 and 13"
        />
        <VerseQuote
          text="And the lot eastward fell to Shelemiah. Then for Zechariah his son, a wise counsellor, they cast lots; and his lot came out northward. To Obededom southward; and to his sons the house of Asuppim. To Shuppim and Hosah the lot came forth westward, with the gate Shallecheth, by the causeway of the going up, ward against ward."
          reference="1 Chronicles 26:14 to 16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Four directions, four separate draws. East went to Shelemiah, almost certainly the same man as
            Meshelemiah from verse 1, the spelling simply shifts across the chapter. North went to his son
            Zechariah, called &quot;a wise counsellor&quot; in his own right. South went to Obededom&apos;s
            family. West went to Shuppim and Hosah, at a gate with its own name, Shallecheth, &quot;by the
            causeway of the going up.&quot;
          </p>
          <p>Verses 17 and 18 then staff every gate with an exact daily headcount.</p>
        </div>
        <VerseQuote
          text="Eastward were six Levites, northward four a day, southward four a day, and toward Asuppim two and two. At Parbar westward, four at the causeway, and two at Parbar."
          reference="1 Chronicles 26:17 and 18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Counted out one gate at a time, that is six men east, four north, four south, four at
            Asuppim, and six more split between the Parbar causeway and Parbar itself: twenty four men standing
            guard every single day.</strong> The same number, twenty four, that organized the priests in
            {" "}<ArticleLink href="/blog/1-chronicles-24-explained">1 Chronicles 24</ArticleLink> and the
            musicians in chapter 25 shows up again here, this time as a daily watch instead of a rotating
            course.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Treasurers Over Gold That Came From Three Different Reigns (verses 20 to 28)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter turns from the gates to the gold, naming the Levites trusted with the house of God&apos;s own treasury.</p>
        </div>
        <VerseQuote
          text="And Shebuel the son of Gershom, the son of Moses, was ruler of the treasures."
          reference="1 Chronicles 26:24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 This is the same man {" "}<ArticleLink href="/blog/1-chronicles-23-explained">1 Chronicles 23</ArticleLink> already
            named as Shebuel, chief son of Moses&apos; son Gershom, and the same household
            {" "}<ArticleLink href="/blog/1-chronicles-24-explained">1 Chronicles 24</ArticleLink> carried forward
            a generation under the slightly different spelling Shubael. Moses&apos; own descendants never held the
            priesthood, but here one of them is given direct charge of the treasures of the house of the LORD,
            a real position of trust even without the office his uncle Aaron&apos;s family kept forever.
          </p>
          <p>Verses 26 to 28 then explain exactly where a large share of that treasure came from.</p>
        </div>
        <VerseQuote
          text="Which Shelomith and his brethren were over all the treasures of the dedicated things, which David the king, and the chief fathers, the captains over thousands and hundreds, and the captains of the host, had dedicated. Out of the spoils won in battles did they dedicate to maintain the house of the LORD. And all that Samuel the seer, and Saul the son of Kish, and Abner the son of Ner, and Joab the son of Zeruiah, had dedicated; and whosoever had dedicated any thing, it was under the hand of Shelomith, and of his brethren."
          reference="1 Chronicles 26:26 to 28"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Four names sit in that one sentence who never once sat peacefully in the same room:
            Samuel, who anointed and then rejected Saul; Saul himself; Abner, Saul&apos;s own general; and Joab,
            the man who later murdered Abner in revenge for his own brother&apos;s death.</strong> Whatever war
            each of them fought, and whatever they thought of each other, their dedicated spoils all ended up
            under the same hand, in the same treasury, serving the same God.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Officers Far Beyond Jerusalem, in David&apos;s Fortieth Year (verses 29 to 32)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes by moving past the temple entirely, to Levites governing land the building itself would never reach.</p>
        </div>
        <VerseQuote
          text="Among the Hebronites was Jerijah the chief, even among the Hebronites, according to the generations of his fathers. In the fortieth year of the reign of David they were sought for, and there were found among them mighty men of valour at Jazer of Gilead."
          reference="1 Chronicles 26:31"
        />
        <VerseQuote
          text="And his brethren, men of valour, were two thousand and seven hundred chief fathers, whom king David made rulers over the Reubenites, the Gadites, and the half tribe of Manasseh, for every matter pertaining to God, and affairs of the king."
          reference="1 Chronicles 26:32"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The Reubenites, Gadites, and half tribe of Manasseh lived east of the Jordan, outside the land
            most of this book&apos;s story happens in. Two thousand seven hundred Hebronite chief fathers were
            placed there as rulers &quot;for every matter pertaining to God, and affairs of the king,&quot;
            civil and spiritual oversight handled by the same men.
          </p>
          <p>
            📌 <strong>&quot;In the fortieth year of the reign of David&quot; is the one exact date anywhere in
            this whole stretch of organizing chapters.</strong> It lines up with 1 Kings 2:11&apos;s statement
            that David reigned forty years total, which means this search for capable men at Jazer of Gilead
            happened right at the very end of his life, the same season chapter 23 already described as David
            being &quot;old and full of days.&quot;
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Chronicles 26 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Is the Meshelemiah of verse 1, called one of &quot;the sons of Asaph,&quot; related to the
            musician Asaph from chapter 25?</strong> What the text says: verse 1 calls Meshelemiah a Korahite,
            &quot;the son of Kore, of the sons of Asaph.&quot; How this is read: 1 Chronicles 9:19 describes this
            exact same gatekeeping family in fuller form, &quot;Shallum the son of Kore, the son of Ebiasaph, the
            son of Korah... the Korahites,&quot; which shows &quot;Asaph&quot; here is almost certainly a
            shortened form of Ebiasaph, one more generation back in Korah&apos;s own line. The musician Asaph,
            by contrast, is traced in 1 Chronicles 6:39 and 43 through an entirely different ancestor, Gershom,
            making him a Gershonite, not a descendant of Kohath and Korah at all. Two men with the same
            shortened name, from two different branches of Levi, serving in two different roles the same
            generation, not one man doing both jobs.
          </p>
          <p>
            <strong>Is this really the same Obededom who kept the ark in 2 Samuel 6?</strong> What the text
            says: 1 Chronicles 26:4 and 5 names Obededom&apos;s eight sons and closes the list with &quot;for
            God blessed him,&quot; without retelling the story behind it. How this is read: the detail only
            makes sense as a callback. 2 Samuel 6:11 and 12 already used the identical language, that the LORD
            blessed Obededom and his household, for the three months the ark sat in his house after Uzzah died
            touching it. The text does not need to repeat the ark story here because the first readers already
            knew it. A man who took a risk nobody else wanted to take is still, generations later, remembered by
            the one sentence that mattered most about him.
          </p>
          <p>
            <strong>How could spoils dedicated by Samuel, Saul, Abner, and Joab all end up in the same single
            treasury?</strong> What the text says: verses 27 and 28 name all four men together as people whose
            dedicated war spoils were kept &quot;under the hand of Shelomith, and of his brethren,&quot; with no
            separate account for each donor. How this is read: Samuel rejected Saul as king; Saul spent years
            hunting David; Abner served Saul&apos;s house against David before switching sides; Joab murdered
            Abner for it. Scripture never pretends these men got along. But what each of them dedicated to God
            was treated as holy regardless of who gave it or how they felt about the others who also gave. The
            treasury did not sort gifts by the giver&apos;s politics.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Chronicles 26
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Chronicles 26:5</h3>
        <VerseQuote
          text="And Sacar the fourth, and Nethaneel the fifth, Ammiel the sixth, Issachar the seventh, Peulthai the eighth: for God blessed him."
          reference="1 Chronicles 26:5"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A household still described by the one act of welcome it showed God&apos;s ark decades earlier, proof
          that a blessing accepted once can keep showing up in a family&apos;s record long after the moment itself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Chronicles 26:8</h3>
        <VerseQuote
          text="All these of the sons of Obededom: they and their sons and their brethren, able men for strength for the service, were threescore and two of Obededom."
          reference="1 Chronicles 26:8"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          One man&apos;s willingness to take in the ark grew, three generations later, into sixty two capable
          men serving at the gates of God&apos;s own house.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Chronicles 26:13</h3>
        <VerseQuote
          text="And they cast lots, as well the small as the great, according to the house of their fathers, for every gate."
          reference="1 Chronicles 26:13"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The same even handed method chapters 24 and 25 already used for priests and musicians, applied once
          more so that no gatekeeping family could claim the easier post for itself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Chronicles 26:24</h3>
        <VerseQuote
          text="And Shebuel the son of Gershom, the son of Moses, was ruler of the treasures."
          reference="1 Chronicles 26:24"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Moses&apos; own line never held the priesthood, yet one of his descendants was still trusted with
          direct oversight of the treasures of the house of the LORD.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Chronicles 26:28</h3>
        <VerseQuote
          text="And all that Samuel the seer, and Saul the son of Kish, and Abner the son of Ner, and Joab the son of Zeruiah, had dedicated; and whosoever had dedicated any thing, it was under the hand of Shelomith, and of his brethren."
          reference="1 Chronicles 26:28"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Four men who were rivals, enemies, or worse, all represented in the exact same treasury, because what
          each of them gave to God was never measured by what they thought of each other.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Chronicles 26
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 1 Chronicles 26 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David organizes the Levites who guard the temple gates by casting lots for every gate, names the
          treasurers over the house of God&apos;s gold and dedicated war spoils, and lists officers governing
          Israelite tribes living east of the Jordan in the fortieth year of his reign.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Who were the gatekeepers in 1 Chronicles 26?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Three Levite families: Meshelemiah&apos;s household, descended from Korah; Obededom&apos;s household;
          and Hosah&apos;s household, from the line of Merari. Together they were assigned by lot to guard the
          east, north, south, and west gates of the house of the LORD.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Is the Obededom in this chapter the same man who kept the ark of the covenant?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Almost certainly yes. Verse 5 says plainly that God blessed him, the same language 2 Samuel 6:11 and
          12 use for the Obededom who housed the ark for three months after Uzzah died touching it. This chapter
          shows that blessing still visible in his family generations later.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does verse 1 call a Korahite gatekeeper one of &quot;the sons of Asaph&quot;?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          This is almost certainly a shortened spelling of Ebiasaph, an ancestor further back in Korah&apos;s own
          line, named in full in 1 Chronicles 9:19. It is not a reference to Asaph the musician, whose family
          came through a completely different branch of Levi, Gershom rather than Kohath.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why was Simri made chief even though he was not Hosah&apos;s firstborn?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 10 states it directly: his own father made that choice. Unlike the lots that decided the gate
          assignments, leadership inside a single household in this chapter was sometimes settled by a
          father&apos;s own judgment rather than birth order or a draw.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          How many Levites guarded the temple gates each day?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 17 and 18 count twenty four: six at the east gate, four north, four south, four toward Asuppim,
          and six more split between the Parbar causeway and Parbar itself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Who was Shebuel, and why does his role matter?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Shebuel was a grandson of Moses, through his son Gershom, already named in 1 Chronicles 23 and 24. He
          never had access to the priesthood his cousin Aaron&apos;s descendants held, but verse 24 names him
          ruler over the treasures of the house of the LORD, a real position of trust in its own right.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Whose war spoils ended up funding the temple treasury?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 28 names Samuel the seer, Saul, his general Abner, and David&apos;s general Joab, men whose
          relationships with each other ranged from strained to openly violent. Their dedicated spoils were all
          kept under the same treasurers regardless.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What happened &quot;in the fortieth year of the reign of David&quot;?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 31 says capable men were sought out and found among the Hebronites at Jazer of Gilead that year.
          It is the only exact date given anywhere in this stretch of organizing chapters, and it lines up with
          1 Kings 2:11&apos;s statement that David&apos;s whole reign lasted forty years.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Chronicles 26 reads like a staffing list, and underneath the list is proof that a single act of faith can outlast the moment it happened in.</p>
          <p>
            📌 <strong>A blessing accepted once can still be visible generations later.</strong> Obededom opened
            his house to the ark for three months. Decades after, his family is still being counted, named, and
            described as blessed because of it.
          </p>
          <p>
            📌 <strong>What you give to God is not measured by who else gave, or how you felt about them.</strong>{" "}
            Samuel, Saul, Abner, and Joab never trusted each other, yet their dedicated spoils sat in the exact
            same treasury, under the exact same hand.
          </p>
          <p>
            📌 <strong>Fairness does not always look identical.</strong> A lot decided the gates. A father&apos;s
            own judgment decided Hosah&apos;s household. Scripture treats both as legitimate ways of placing
            someone in a position of trust.
          </p>
          <p>
            You are probably not guarding a temple gate or counting dedicated silver this week. But you likely
            have had a moment, small or costly, where you said yes to something nobody else wanted to take on.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Think back to one such moment in your own life, and ask honestly whether you have let it keep
            shaping how you live now, the way Obededom&apos;s whole family let one three month season shape
            generations.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
