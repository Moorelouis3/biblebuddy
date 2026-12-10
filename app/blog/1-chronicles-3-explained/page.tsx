import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-chronicles-3-explained", {
  title: "1 Chronicles 3 Explained: David's Sons and the Line of the Kings",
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

export default function OneChroniclesThreeExplainedPage() {
  return (
    <BlogPostShell
      slug="1-chronicles-3-explained"
      title={<>📖 1 Chronicles 3 Explained: David&apos;s Sons and the Line of the Kings</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Every other genealogy in this book looks backward. This one looks forward.</p>
            <p>
              <strong>1 Chronicles 3 explained</strong> is the chapter that finally reaches the
              king the last two chapters were building toward, and then keeps going. It lists
              David&apos;s nineteen sons by name, follows his throne through the kings of Judah down
              to the day Jerusalem burns, and then does something most readers never expect from a
              list of names: it keeps tracing the family for several more generations after the
              kingdom is already gone.
            </p>
            <p>Maybe you have read a chapter like this and never noticed what it was actually doing.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does David&apos;s second son have one name here and a different name in 2 Samuel?</li>
            <li>❓ How can Jeremiah say Jeconiah would die childless when this chapter names his sons?</li>
            <li>❓ Why does the order Josiah&apos;s sons are listed in not match the order they actually reigned?</li>
            <li>❓ And why does Zerubbabel get a different father here than everywhere else he is named?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter does not stop at the fall of Jerusalem. It keeps writing
              names after the throne is gone, as if the family mattered even once the kingdom
              did not.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: David&apos;s six sons born
              in Hebron, the thirteen more born in Jerusalem, the royal line from Solomon through
              fifteen kings to Josiah, the confusing last years of the monarchy, and the family
              that survives exile and keeps its own record going for generations afterward.
            </p>
            <p>A chapter of names turns out to be tracking something that outlasted the crown itself.</p>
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
            <ArticleLink href="/blog/1-chronicles-2-explained">1 Chronicles 2</ArticleLink> spent
            fifty three verses narrowing Judah&apos;s family down, generation by generation, until
            it finally named David as the seventh son of Jesse and stopped. It never told a single
            story about him. It just pointed at the name and moved on.
          </p>
          <p>
            📌 <strong>1 Chronicles 3 is where the pointing stops and the actual record of David
            begins.</strong> Every genealogy so far in this book has moved backward, chasing one
            name&apos;s ancestors. This is the first one that turns around and starts moving
            forward instead, from David&apos;s own children all the way down to a family still
            alive generations after the kingdom they came from no longer exists.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Chronicles 3 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Six Sons Born During a Civil War (verses 1 to 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The chapter opens in Hebron, where David ruled for years before Jerusalem was even his
            capital.
          </p>
        </div>
        <VerseQuote
          text="Now these were the sons of David, which were born unto him in Hebron; the firstborn Amnon, of Ahinoam the Jezreelitess; the second Daniel, of Abigail the Carmelitess:"
          reference="1 Chronicles 3:1"
        />
        <VerseQuote
          text="The third, Absalom the son of Maachah the daughter of Talmai king of Geshur: the fourth, Adonijah the son of Haggith:"
          reference="1 Chronicles 3:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Look closely at the second son&apos;s name. This chapter calls him Daniel.{" "}
            <ArticleLink href="/blog/2-samuel-3-explained">2 Samuel 3</ArticleLink> names the same
            son, born to the same mother Abigail, as Chileab. The text never explains the
            difference. The most common reading is simply that he carried two names, the same way
            many people in these family records do, not that two different sons are being
            described.
          </p>
          <p>
            Four of these six sons carry real weight later in the story. Amnon and Absalom end up
            dead by each other&apos;s hand. Adonijah tries to grab the throne before David is even
            buried. Only one of the six, none of them, actually becomes the next king.
          </p>
        </div>
        <VerseQuote
          text="The fifth, Shephatiah of Abital: the sixth, Ithream by Eglah his wife."
          reference="1 Chronicles 3:3"
        />
        <VerseQuote
          text="These six were born unto him in Hebron; and there he reigned seven years and six months: and in Jerusalem he reigned thirty and three years."
          reference="1 Chronicles 3:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 That one verse quietly gives David&apos;s whole reign length, seven and a half years
            in Hebron plus thirty three in Jerusalem, forty years total. Six wives, six sons, and
            not one of them is named as David&apos;s heir. The chapter is not finished yet.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Thirteen More Sons in Jerusalem, and a Daughter Named Tamar (verses 5 to 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Once David moves his throne to Jerusalem, the family keeps growing.</p>
        </div>
        <VerseQuote
          text="And these were born unto him in Jerusalem; Shimea, and Shobab, and Nathan, and Solomon, four, of Bathshua the daughter of Ammiel:"
          reference="1 Chronicles 3:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Bathshua here is almost certainly the same woman{" "}
            <ArticleLink href="/blog/2-samuel-5-explained">2 Samuel</ArticleLink> calls Bathsheba,
            the daughter of Eliam. Ammiel and Eliam are built from the same two Hebrew words in
            reverse order, which is a known kind of name variation in these records, not a second
            wife nobody else mentions. Her fourth son here, listed last and almost in passing, is
            Solomon.
          </p>
          <p>Nine more sons follow, two of their names repeated inside the same list:</p>
        </div>
        <VerseQuote
          text="Ibhar also, and Elishama, and Eliphelet,"
          reference="1 Chronicles 3:6"
        />
        <VerseQuote
          text="And Nogah, and Nepheg, and Japhia,"
          reference="1 Chronicles 3:7"
        />
        <VerseQuote
          text="And Elishama, and Eliada, and Eliphelet, nine."
          reference="1 Chronicles 3:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Elishama and Eliphelet each show up twice in these three verses, and the text still
            counts the whole group as nine. Whether that means two sons genuinely shared a name
            inside one family, or a name shifted slightly in transmission the way Chileab and
            Daniel did two sections earlier, the chapter does not say. What it does make clear is
            the total: four named through Bathshua, nine more named here, six more counting back to
            Hebron.
          </p>
        </div>
        <VerseQuote
          text="These were all the sons of David, beside the sons of the concubines, and Tamar their sister."
          reference="1 Chronicles 3:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Nineteen sons named by this one verse&apos;s own count, and the chapter only
            bothers to name a single daughter.</strong> That daughter shares her name with
            David&apos;s own great grandmother in law from Judah&apos;s earlier story, and she is
            the same Tamar whose brother Absalom later avenges her against their own half brother
            Amnon, the firstborn named back in verse one.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Fifteen Kings in Five Verses (verses 10 to 14)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Of all nineteen sons just named, the chapter follows exactly one line forward: the
            throne itself.
          </p>
        </div>
        <VerseQuote
          text="And Solomon's son was Rehoboam, Abia his son, Asa his son, Jehoshaphat his son,"
          reference="1 Chronicles 3:10"
        />
        <VerseQuote
          text="Joram his son, Ahaziah his son, Joash his son,"
          reference="1 Chronicles 3:11"
        />
        <VerseQuote
          text="Amaziah his son, Azariah his son, Jotham his son,"
          reference="1 Chronicles 3:12"
        />
        <VerseQuote
          text="Ahaz his son, Hezekiah his son, Manasseh his son,"
          reference="1 Chronicles 3:13"
        />
        <VerseQuote
          text="Amon his son, Josiah his son."
          reference="1 Chronicles 3:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Count them and it is fifteen kings, Rehoboam through Josiah, in five short verses.
            Azariah in verse 12 is the same king most of the Old Testament calls Uzziah, one more
            name carried two ways in the same record. This is the plainest version of Judah&apos;s
            royal line in the whole Bible, with none of the battles, reforms, or disasters that
            fill up whole chapters in Kings and Chronicles elsewhere. Here it is just father to son,
            fourteen times, with no commentary at all.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Last Kings, Out of Birth Order (verses 15 and 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The clean father to son line breaks down the moment it reaches Josiah&apos;s own sons.
          </p>
        </div>
        <VerseQuote
          text="And the sons of Josiah were, the firstborn Johanan, the second Jehoiakim, the third Zedekiah, the fourth Shallum."
          reference="1 Chronicles 3:15"
        />
        <VerseQuote
          text="And the sons of Jehoiakim: Jeconiah his son, Zedekiah his son."
          reference="1 Chronicles 3:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Notice this is birth order, not reign order.</strong> Shallum, named fourth
            and youngest here, is almost certainly the king{" "}
            <ArticleLink href="/blog/2-kings-24-explained">2 Kings 23</ArticleLink> calls Jehoahaz,
            the son Judah actually crowned first after Josiah died in battle, before Egypt removed
            him within three months and installed his older brother Jehoiakim instead. The throne
            did not pass by age here. It passed by whoever Judah, and then Egypt, and then
            Babylon, chose to put on it.
          </p>
          <p>
            Verse 16 then names a second Zedekiah, son of Jehoiakim, a different man from the king
            Judah&apos;s last chapter already recorded: Josiah&apos;s own youngest son, who took
            the throne by that same name after his nephew Jeconiah was carried to Babylon. Two men
            in the same two verses share one name, one generation apart, and only the surrounding
            history sorts out which Zedekiah is which.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. A Captive&apos;s Sons (verses 17 and 18)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Jeconiah is the king{" "}
            <ArticleLink href="/blog/2-kings-24-explained">2 Kings 24</ArticleLink> shows surrendering
            to Babylon after only three months on the throne, carried off along with Judah&apos;s
            treasure and craftsmen. This chapter picks his family up right where that exile left it.
          </p>
        </div>
        <VerseQuote
          text="And the sons of Jeconiah; Assir, Salathiel his son,"
          reference="1 Chronicles 3:17"
        />
        <VerseQuote
          text="Malchiram also, and Pedaiah, and Shenazar, Jecamiah, Hoshama, and Nedabiah."
          reference="1 Chronicles 3:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Assir is not just a name. In Hebrew it means captive, or bound one.</strong>{" "}
            Whether it was his actual given name or a title that attached itself to him, a man born
            into a king&apos;s family carries, in the very sound of his name, the fact that his
            father spent the rest of his life a prisoner in a foreign empire.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Zerubbabel, and a Father Nobody Else Names (verse 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Two generations past Jeconiah, the exile produces the man who will lead Judah home.</p>
        </div>
        <VerseQuote
          text="And the sons of Pedaiah were, Zerubbabel, and Shimei: and the sons of Zerubbabel; Meshullam, and Hananiah, and Shelomith their sister:"
          reference="1 Chronicles 3:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ❓ Every other place Zerubbabel is named, Ezra, Haggai, and the opening of
            Matthew&apos;s own genealogy of Jesus, calls him the son of Shealtiel, who is this same
            chapter&apos;s Salathiel from verse 17, Jeconiah&apos;s own firstborn. Here he is named
            as Pedaiah&apos;s son, Salathiel&apos;s brother, instead. Scripture never explains the
            gap directly. The most common explanation is that Shealtiel died without an heir and
            Pedaiah, his own brother, fathered Zerubbabel through Shealtiel&apos;s widow, the same
            kind of family duty Judah himself once owed Tamar back in the opening chapters of this
            book. Under that custom Zerubbabel would be counted as Shealtiel&apos;s legal son
            everywhere else, and as Pedaiah&apos;s actual son only here.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. A Family That Keeps Going After the Kingdom Does Not (verses 20 to 24)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Most readers expect a king&apos;s genealogy to stop once the throne is gone. This one does not.</p>
        </div>
        <VerseQuote
          text="And the sons of Hananiah; Pelatiah, and Jesaiah: the sons of Rephaiah, the sons of Arnan, the sons of Obadiah, the sons of Shechaniah."
          reference="1 Chronicles 3:21"
        />
        <VerseQuote
          text="And the sons of Elioenai were, Hodaiah, and Eliashib, and Pelaiah, and Akkub, and Johanan, and Dalaiah, and Anani, seven."
          reference="1 Chronicles 3:24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 From Zerubbabel in verse 19 to Anani in verse 24 is several more generations,
            stretching this family tree well past the actual return from exile that Zerubbabel
            himself led. A list that was supposed to track David&apos;s royal house keeps naming
            his descendants long after there is no throne left for any of them to sit on, which is
            one reason many readers of Chronicles conclude this book reached its final written form
            generations after the exile ended, not right at the moment it did.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Chronicles 3 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does Jeremiah say Jeconiah would be childless when this chapter names his
            sons by name?</strong> What the text says: Jeremiah pronounces this over him by name.
          </p>
        </div>
        <VerseQuote
          text="Thus saith the LORD, Write ye this man childless, a man that shall not prosper in his days: for no man of his seed shall prosper, sitting upon the throne of David, and ruling any more in Judah."
          reference="Jeremiah 22:30"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            How this is read: the same verse immediately explains what it means by childless, no
            descendant of his would ever again sit on David&apos;s throne ruling Judah. It is not a
            claim that he would father no sons. 1 Chronicles 3:17 confirms he did, and history
            confirms his line never again held the actual crown, which is exactly what the
            prophecy named.
          </p>
          <p>
            <strong>Is Daniel in verse 1 really the same son 2 Samuel 3 calls Chileab?</strong> What
            the text says: both name David&apos;s second son in Hebron, born to the same mother,
            Abigail. How this is read: carrying two names was ordinary in this culture, the same
            way Solomon was also called Jedidiah. Nothing in either passage suggests two different
            sons are meant.
          </p>
          <p>
            <strong>Why does the order Josiah&apos;s sons are named in verse 15 not match the
            order they reigned?</strong> What the text says: Johanan, Jehoiakim, Zedekiah, Shallum,
            in that birth order. How this is read: Judah crowned the youngest, Shallum, known
            elsewhere as Jehoahaz, first after Josiah&apos;s death, and Egypt replaced him with the
            older Jehoiakim within three months. This chapter records birth order. It was never
            trying to record the order of the throne.
          </p>
          <p>
            <strong>How can Zerubbabel be Pedaiah&apos;s son here but Shealtiel&apos;s son
            everywhere else?</strong> What the text says: verse 19 names him under Pedaiah, while
            Ezra, Haggai, and Matthew all name him under Shealtiel. How this is read: the most
            widely held explanation is that Pedaiah fathered him on behalf of his brother Shealtiel
            after Shealtiel died without an heir, making Zerubbabel Shealtiel&apos;s legal son
            everywhere else and Pedaiah&apos;s actual son only in this one family record.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Chronicles 3
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Chronicles 3:5</h3>
        <VerseQuote
          text="And these were born unto him in Jerusalem; Shimea, and Shobab, and Nathan, and Solomon, four, of Bathshua the daughter of Ammiel:"
          reference="1 Chronicles 3:5"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Solomon is named last of four full brothers in one plain list, no hint yet that he is
          the son David will choose over all nineteen.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Chronicles 3:9</h3>
        <VerseQuote
          text="These were all the sons of David, beside the sons of the concubines, and Tamar their sister."
          reference="1 Chronicles 3:9"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Nineteen sons get named across nine verses. One daughter gets named at all, and her story
          elsewhere in Scripture is one of the saddest in David&apos;s whole family.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Chronicles 3:17</h3>
        <VerseQuote text="And the sons of Jeconiah; Assir, Salathiel his son," reference="1 Chronicles 3:17" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A name that means captive, sitting inside the family record of a king, long after the
          empire that made him one.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Chronicles 3:19</h3>
        <VerseQuote
          text="And the sons of Pedaiah were, Zerubbabel, and Shimei: and the sons of Zerubbabel; Meshullam, and Hananiah, and Shelomith their sister:"
          reference="1 Chronicles 3:19"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The man who will lead Judah home from exile is named here almost quietly, inside a verse
          whose own wording still puzzles readers of this family tree today.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Chronicles 3
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 1 Chronicles 3 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It names all nineteen of David&apos;s sons, then follows the royal line forward through
          fifteen kings from Rehoboam to Josiah, the confusing final years of the monarchy, and
          several generations of Jeconiah&apos;s family after the exile to Babylon.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How many sons did David have?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          This chapter names nineteen: six born in Hebron, thirteen born in Jerusalem, plus
          unnamed sons by his concubines and one daughter, Tamar. Not all nineteen are mentioned
          elsewhere in Scripture.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does this chapter call Bathsheba Bathshua?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 5 names Solomon&apos;s mother Bathshua, daughter of Ammiel, while 2 Samuel calls
          her Bathsheba, daughter of Eliam. Ammiel and Eliam share the same two Hebrew elements in
          reverse order, which most readers take as the same woman named two ways rather than a
          second wife.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Was Jeconiah really left childless, as Jeremiah said?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Not literally. Jeremiah 22:30 explains its own meaning in the same breath, no descendant
          of his would sit on David&apos;s throne again. He had real sons, listed in verses 17 and
          18, and his line never again held the crown, exactly as the prophecy said.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Zerubbabel&apos;s father?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          This chapter names Pedaiah. Ezra, Haggai, and Matthew&apos;s genealogy of Jesus all name
          Shealtiel, Pedaiah&apos;s brother. The common explanation is that Pedaiah fathered him on
          his brother&apos;s behalf after Shealtiel died without an heir, a practice already seen
          earlier in Judah&apos;s own family history.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why is Azariah in this chapter the same king called Uzziah elsewhere?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Both names belong to the same king of Judah. Kings and Chronicles use Azariah and Uzziah
          in different places for the same man, the same way several names in this chapter appear
          doubled.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Does 1 Chronicles 3 connect to the genealogy of Jesus in Matthew 1?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. Solomon, the kings of Judah through Josiah, Jeconiah, and Zerubbabel all appear in
          this chapter and again in Matthew&apos;s genealogy of Jesus, which follows this exact
          royal line down to Joseph.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does the chapter keep naming generations after the kingdom of Judah ends?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 19 through 24 trace Zerubbabel&apos;s family several generations past the actual
          return from exile. Chronicles was written to show a scattered people exactly who they
          still were, so the family record kept going even after the throne it once served no
          longer existed.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Chronicles 3 looks like a list of kings. It is really the record of a promise surviving its own worst years.</p>
          <p>
            📌 <strong>The throne never passed by birth order alone.</strong> David&apos;s
            firstborn never reigned. Josiah&apos;s youngest reigned first. God&apos;s promise to
            David&apos;s house kept moving through choices nobody would have predicted in advance.
          </p>
          <p>
            📌 <strong>A prophecy of judgment and a family record can both be true at once.</strong>{" "}
            Jeconiah really had sons, and his line really never sat on the throne again. Scripture
            does not need to simplify either fact to make the other one work.
          </p>
          <p>
            📌 <strong>The record kept going after the kingdom did not.</strong> Names kept being
            written down generations past the exile, long after there was no crown left for any of
            them to inherit.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Read verse 17 again, a captive&apos;s son named Assir, and remember that God&apos;s
            promise to David was never resting on any single man staying in power.
          </p>
          <p>It was resting on God, and that line held even through Babylon.</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
