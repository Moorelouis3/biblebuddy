import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-kings-22-explained", {
  title: "2 Kings 22 Explained: Josiah Finds the Book of the Law",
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

export default function TwoKingsTwentyTwoExplainedPage() {
  return (
    <BlogPostShell
      slug="2-kings-22-explained"
      title={<>📖 2 Kings 22 Explained: Josiah Finds the Book of the Law</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A crew hired to fix a leaking roof finds something nobody was looking for.</p>
            <p>It is not treasure. It is a scroll, shoved somewhere in the house of the LORD and apparently unread for years.</p>
            <p>
              <strong>2 Kings 22 explained</strong> is the chapter where a scribe reads a few lines
              of that scroll out loud to the king, and the king tears his own robe in front of
              everyone. Nobody threatens Jerusalem in this chapter. No army marches. The thing that
              finally breaks a king is a book his own ancestors had let go missing.
            </p>
            <p>Maybe you have found an old promise, a letter, or your own earlier words, and felt the weight of how far you have drifted from them.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ How does a copy of God&apos;s law go missing inside God&apos;s own temple?</li>
            <li>❓ Why does hearing a few verses read aloud undo a grown king?</li>
            <li>❓ Who is Huldah, and why do the king&apos;s own officials go straight to her?</li>
            <li>❓ If judgment is already decided, what was the point of Josiah tearing his robe at all?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter answers a question Deuteronomy itself left open centuries
              earlier: what happens to the actual scroll Moses handed the priests to keep.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: the repairs that uncover the
              book, the reading that reaches the king, the officials sent to inquire of the LORD,
              Huldah&apos;s answer on God&apos;s behalf, and the one piece of mercy carved out inside
              a verdict that otherwise does not change.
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
            <ArticleLink href="/blog/2-kings-21-explained">2 Kings 21</ArticleLink> covered fifty
            seven combined years of two kings, Manasseh and Amon, undoing everything Hezekiah had
            built. Idols moved into the temple courts. A son was sacrificed to a pagan god.
            Prophets delivered a verdict that Jerusalem would be wiped like a dish, and Amon was
            murdered by his own servants after only two years on the throne. That chapter ended with
            the people crowning an eight year old boy, Josiah, in the wreckage both reigns left
            behind. 2 Kings 22 picks up eighteen years into that boy&apos;s reign, when he is a grown
            man ordering work no one had bothered to order in decades.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Kings 22 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A King Who Inherited Rubble, and Pays to Fix It (verses 1 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with the same one line verdict this book gives most kings, good or bad.</p>
        </div>
        <VerseQuote
          text="Josiah was eight years old when he began to reign, and he reigned thirty and one years in Jerusalem. And his mother's name was Jedidah, the daughter of Adaiah of Boscath."
          reference="2 Kings 22:1"
        />
        <VerseQuote
          text="And he did that which was right in the sight of the LORD, and walked in all the way of David his father, and turned not aside to the right hand or to the left."
          reference="2 Kings 22:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;Turned not aside to the right hand or to the left&quot; is not a throwaway
            compliment. Manasseh reigned fifty five years and never once earns this line. Josiah
            earns it after being crowned at eight, raised by a court that had just lived through a
            palace murder, with no faithful father on the throne to model it for him directly.
          </p>
          <p>The chapter then jumps eighteen years ahead, with no detail given about anything in between.</p>
        </div>
        <VerseQuote
          text="And it came to pass in the eighteenth year of king Josiah, that the king sent Shaphan the son of Azaliah, the son of Meshullam, the scribe, to the house of the LORD, saying, Go up to Hilkiah the high priest, that he may sum the silver which is brought into the house of the LORD, which the keepers of the door have gathered of the people:"
          reference="2 Kings 22:3 and 4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Twenty six years old by this point, Josiah is not reacting to a crisis here. He is
            ordering an audit and a repair project on his own initiative, money already sitting in
            the temple, collected from the people, apparently untouched long enough that someone
            finally needs to count it and put it to use.
          </p>
        </div>
        <VerseQuote
          text="Howbeit there was no reckoning made with them of the money that was delivered into their hand, because they dealt faithfully."
          reference="2 Kings 22:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Set this detail next to{" "}
            <ArticleLink href="/blog/2-kings-20-explained">Hezekiah&apos;s own treasury</ArticleLink>, counted and displayed for foreign envoys only two chapters back.</strong>
            Josiah&apos;s workmen handle money that funds repair, not display, and the text says
            plainly nobody even demanded a receipt from them. The contrast is not stated outright,
            but it sits there for anyone reading the two chapters close together.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The Book Nobody Knew Was Missing (verses 8 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The repair project turns up something nobody sent anyone looking for.</p>
        </div>
        <VerseQuote
          text="And Hilkiah the high priest said unto Shaphan the scribe, I have found the book of the law in the house of the LORD. And Hilkiah gave the book to Shaphan, and he read it."
          reference="2 Kings 22:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;I have found&quot; means it was lost, inside the one building in the kingdom
            built to house it. The text never explains how a copy of the law ended up misplaced in
            its own temple. It does not have to. Fifty seven years of altars for Baal standing in
            the temple courts, under Manasseh and Amon, is more than enough reason a scroll could go
            unread, shoved aside, or simply forgotten by anyone still alive who remembered where it
            was kept.
          </p>
          <p>
            The scroll gets handed up the chain, and the detail of who reads it first, and who reads
            it last, matters.
          </p>
        </div>
        <VerseQuote
          text="And Shaphan the scribe shewed the king, saying, Hilkiah the priest hath delivered me a book. And Shaphan read it before the king."
          reference="2 Kings 22:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Hilkiah reads it first, privately. Shaphan reads it to the king only after reporting
            the money business he was actually sent to handle, almost as an afterthought,
            &quot;Hilkiah the priest hath delivered me a book.&quot; Nobody in this chapter treats
            the discovery as urgent until the words themselves are heard out loud.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A King Tears His Robe Over Words on a Scroll (verses 11 to 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Whatever Shaphan read, it does not take long to land.</p>
        </div>
        <VerseQuote
          text="And it came to pass, when the king had heard the words of the book of the law, that he rent his clothes."
          reference="2 Kings 22:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Josiah tears his own clothes over a reading, not a report of an enemy at the
            gate.</strong> Hezekiah tore his clothes when{" "}
            <ArticleLink href="/blog/2-kings-18-explained">an Assyrian officer stood under Jerusalem&apos;s wall mocking God</ArticleLink>. Josiah tears his over a book that had been sitting, unread, inside
            his own temple the whole time. The threat in this chapter never comes from outside
            Judah at all.
          </p>
          <p>He does not stop at grief. He moves straight to action.</p>
        </div>
        <VerseQuote
          text="And the king commanded Hilkiah the priest, and Ahikam the son of Shaphan, and Achbor the son of Michaiah, and Shaphan the scribe, and Asahiah a servant of the king's, saying, Go ye, enquire of the LORD for me, and for the people, and for all Judah, concerning the words of this book that is found: for great is the wrath of the LORD that is kindled against us, because our fathers have not hearkened unto the words of this book, to do according unto all that which is written concerning us."
          reference="2 Kings 22:12 and 13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Josiah names the problem correctly before anyone tells him what it is. &quot;Our
            fathers have not hearkened&quot; puts the failure where it belongs, on generations who
            had the book and ignored it, not on a king who only just now got to read it for the
            first time in his own life.
          </p>
          <p>
            <ArticleLink href="/blog/deuteronomy-31-explained">Deuteronomy itself records Moses handing this same law to the priests</ArticleLink>, with instructions to read it to the whole nation every
            seven years so no child would grow up not knowing it. Josiah is the generation that
            question was always aimed at protecting, and the protection had already failed by the
            time the scroll reached him.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Huldah the Prophetess (verse 14)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Five royal officials go looking for an answer, and the text names exactly where they take it.</p>
        </div>
        <VerseQuote
          text="So Hilkiah the priest, and Ahikam, and Achbor, and Shaphan, and Asahiah, went unto Huldah the prophetess, the wife of Shallum the son of Tikvah, the son of Harhas, keeper of the wardrobe; (now she dwelt in Jerusalem in the college;) and they communed with her."
          reference="2 Kings 22:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Nobody in this verse hesitates, questions her standing, or looks for a
            male prophet instead.</strong> Five men sent by the king walk straight to a woman&apos;s
            door because she is a prophetess of the LORD, full stop. Scripture had already shown{" "}
            <ArticleLink href="/blog/who-was-deborah">a woman leading all of Israel through Deborah</ArticleLink>, generations earlier, and treats Huldah&apos;s word the same
            way here: not as a secondary opinion, but as the LORD&apos;s own answer.
          </p>
          <p>
            The text pauses to name her husband, his father, and his grandfather, more genealogy than
            most male prophets in this book receive. Whoever recorded this account wanted no doubt
            about exactly which Huldah was meant.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The LORD&apos;s Verdict on Jerusalem (verses 15 to 17)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Huldah does not soften anything the officials came to hear.</p>
        </div>
        <VerseQuote
          text="And she said unto them, Thus saith the LORD God of Israel, Tell the man that sent you to me, Thus saith the LORD, Behold, I will bring evil upon this place, and upon the inhabitants thereof, even all the words of the book which the king of Judah hath read:"
          reference="2 Kings 22:15 and 16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;Tell the man that sent you to me&quot; is a striking way to refer to the king of
            Judah. Huldah speaks for the LORD with enough authority that Josiah, on his own throne,
            is simply &quot;the man&quot; relative to the God she represents.
          </p>
          <p>She then names the exact charge.</p>
        </div>
        <VerseQuote
          text="Because they have forsaken me, and have burned incense unto other gods, that they might provoke me to anger with all the works of their hands; therefore my wrath shall be kindled against this place, and shall not be quenched."
          reference="2 Kings 22:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 &quot;Shall not be quenched&quot; is a hard phrase to read next to a king who just
            tore his own robe in grief. Josiah&apos;s reaction does not buy Jerusalem a reprieve.
            Decades of idolatry, built up long before he was crowned, had already set a result in
            motion that his own obedience arrives too late in the nation&apos;s history to stop.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Mercy for the One Who Listened (verses 18 to 20)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Huldah&apos;s message is not finished. It turns from the nation to the man who sent her the question.</p>
        </div>
        <VerseQuote
          text="But to the king of Judah which sent you to enquire of the LORD, thus shall ye say to him, Thus saith the LORD God of Israel, As touching the words which thou hast heard; Because thine heart was tender, and thou hast humbled thyself before the LORD, when thou heardest what I spake against this place, and against the inhabitants thereof, that they should become a desolation and a curse, and hast rent thy clothes, and wept before me; I also have heard thee, saith the LORD."
          reference="2 Kings 22:18 and 19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;Thine heart was tender&quot; is the one qualifying line in the whole
            verdict, and it changes what Josiah personally will see, without changing what Jerusalem
            will eventually face.</strong> A torn robe and real tears are not treated here as empty
            gestures. They earn Josiah something specific, even while the city&apos;s own sentence
            stands.
          </p>
        </div>
        <VerseQuote
          text="Behold therefore, I will gather thee unto thy fathers, and thou shalt be gathered into thy grave in peace; and thine eyes shall not see all the evil which I will bring upon this place. And they brought the king word again."
          reference="2 Kings 22:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Josiah is promised a death in peace, spared from watching the disaster himself. History
            after this book closes out does not read as gently as that sentence sounds on its own:
            Josiah dies in battle against Egypt at Megiddo, young, well before Jerusalem actually
            falls. Dying before the evil arrives, not dying painlessly, is the mercy the LORD names
            here, and it is the mercy Josiah actually receives.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Kings 22 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>What exactly was &quot;the book of the law&quot; Hilkiah found?</strong> What the
            text says: 2 Kings 22 never names the book beyond that title. How this is read: most
            Bible teachers connect it to Deuteronomy, or a substantial part of it, mainly because the
            reforms Josiah carries out in the very next chapter, tearing down high places, ending
            child sacrifice, centralizing worship at one altar, match Deuteronomy&apos;s specific
            commands point for point. That connection is a strong inference from how Josiah responds,
            not a claim this chapter states outright.
          </p>
          <p>
            <strong>How does a copy of the law simply go missing inside the temple built to house
            it?</strong> What the text says: nothing directly. How this is read: 2 Kings 21 already
            recorded altars for Baal set up in the temple&apos;s own courts under Manasseh, for
            decades, which leaves plenty of room for a scroll to be shoved aside, damaged, or simply
            forgotten by a generation of priests who had stopped treating the building as God&apos;s
            alone. Scripture states the loss as a fact, not a mystery it tries to solve.
          </p>
          <p>
            <strong>If Jerusalem&apos;s judgment was already fixed, what did Josiah&apos;s reform in
            the next chapter actually accomplish?</strong> What the text says: verse 17 promises
            wrath on Jerusalem that &quot;shall not be quenched,&quot; and the very next chapter
            still shows Josiah tearing down every idol in the land anyway. How this is read: the
            reform is never framed here as a bargain to cancel the sentence. It changes what Josiah
            himself sees in his own lifetime, named directly in verse 20, and it gives Judah decades
            more years walking under a king who actually taught them the law, even while the
            sentence on the nation as a whole holds.
          </p>
          <p>
            <strong>Why does the king&apos;s own staff go to a female prophet without question?</strong>{" "}
            What the text says: verse 14 records the visit to Huldah with no comment at all on her
            being a woman, only on her being a prophetess. How this is read: Scripture elsewhere
            places women like Miriam and Deborah in the same kind of role without treating it as
            unusual, and 2 Kings 22 simply continues that pattern at one of the highest moments of
            national decision this book records.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Kings 22
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Kings 22:8</h3>
        <VerseQuote
          text="And Hilkiah the high priest said unto Shaphan the scribe, I have found the book of the law in the house of the LORD. And Hilkiah gave the book to Shaphan, and he read it."
          reference="2 Kings 22:8"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A copy of God&apos;s own law, missing inside God&apos;s own house, long enough that finding
          it counts as news. The whole chapter turns on this one discovery.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Kings 22:11</h3>
        <VerseQuote
          text="And it came to pass, when the king had heard the words of the book of the law, that he rent his clothes."
          reference="2 Kings 22:11"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          No army caused this grief. A reading did. Words a king had simply never heard before land
          harder than any threat an enemy ever shouted at a wall.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Kings 22:13</h3>
        <VerseQuote
          text="Go ye, enquire of the LORD for me, and for the people, and for all Judah, concerning the words of this book that is found: for great is the wrath of the LORD that is kindled against us, because our fathers have not hearkened unto the words of this book."
          reference="2 Kings 22:13"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Josiah names the real failure correctly before any prophet has told him a word. The
          fathers had the book and ignored it. He only just learned it existed.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Kings 22:17</h3>
        <VerseQuote
          text="Because they have forsaken me, and have burned incense unto other gods, that they might provoke me to anger with all the works of their hands; therefore my wrath shall be kindled against this place, and shall not be quenched."
          reference="2 Kings 22:17"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A verdict that does not bend even for a king who grieves it the moment he hears it. Some
          consequences outlive the repentance that finally arrives.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Kings 22:19 and 20</h3>
        <VerseQuote
          text="Because thine heart was tender, and thou hast humbled thyself before the LORD... I also have heard thee, saith the LORD. Behold therefore, I will gather thee unto thy fathers, and thou shalt be gathered into thy grave in peace; and thine eyes shall not see all the evil which I will bring upon this place."
          reference="2 Kings 22:19 and 20"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The one piece of mercy carved out of an otherwise unmoved sentence. A tender heart changes
          what one man is spared from seeing, even while the nation&apos;s own verdict stands.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Kings 22
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 2 Kings 22?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          King Josiah orders repairs to the temple, and the high priest Hilkiah finds a lost copy
          of the book of the law inside it. When the king hears it read aloud, he tears his clothes
          and sends five officials to inquire of the LORD. They go to Huldah the prophetess, who
          says judgment is coming on Jerusalem for its idolatry, but that Josiah himself will die in
          peace, before he has to see it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Josiah in the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Josiah became king of Judah at eight years old, after his father Amon was assassinated,
          and reigned thirty one years. 2 Kings 22 and 23 record him as one of the most faithful
          kings this book ever names, discovering the law and leading the last major reform before
          Judah&apos;s exile.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was the book of the law found in the temple?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          2 Kings 22 never names it directly. Most Bible teachers connect it to Deuteronomy, since
          the specific reforms Josiah carries out right after this chapter, removing high places,
          ending child sacrifice, and centralizing worship, match Deuteronomy&apos;s commands closely.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did the law go missing in the first place?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Scripture does not explain the mechanism, only the discovery. The decades of idolatry
          under Manasseh and Amon, including altars set up inside the temple itself, give an obvious
          window for a scroll to be neglected, damaged, or forgotten by priests who had stopped
          treating the building as God&apos;s house alone.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Huldah the prophetess?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Huldah was a prophetess living in Jerusalem, married to a man named Shallum, consulted
          directly by the king&apos;s own officials when they needed to inquire of the LORD. The
          text treats her word as the LORD&apos;s own answer, with no comment on her being a woman.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Josiah tear his clothes?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He tore his robe after hearing the words of the newly found book of the law read aloud,
          grieving over how far the nation, including generations before him, had drifted from
          commands he was only now hearing for the first time in his own life.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Josiah&apos;s repentance stop the judgment on Jerusalem?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. Huldah&apos;s message states plainly that the LORD&apos;s wrath against Jerusalem would
          not be quenched. Josiah&apos;s tender heart changed what he himself would live to see,
          named directly in verse 20, but it did not cancel the nation&apos;s own sentence.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What did it mean that Josiah would die in peace?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It meant he would not live to see the disaster coming on Jerusalem, not that his own death
          would be easy. Josiah actually died young, in battle against Egypt at Megiddo, before
          Jerusalem&apos;s fall, which still fits the specific promise Huldah gave him.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is this the same event as 2 Chronicles 34?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. 2 Chronicles 34 records the same discovery and the same visit to Huldah, while also
          filling in that Josiah had already begun seeking God and removing idols years before this
          particular scroll was ever found.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Kings 22 does not end with a rescue. It ends with a king spared one specific thing, inside a verdict that otherwise holds.</p>
          <p>
            📌 <strong>A forgotten word can undo you faster than a loud threat.</strong> Nothing
            attacked Jerusalem in this chapter. A few verses, read out loud after years of silence,
            did more to Josiah than any army ever managed to do to his father or grandfather.
          </p>
          <p>
            📌 <strong>Tearing your robe does not erase the years before you were the one
            tearing it.</strong> Josiah&apos;s grief was real and it was heard, but it arrived after
            decades of damage his own obedience could not undo for the whole nation.
          </p>
          <p>
            📌 <strong>Mercy can be specific instead of total.</strong> Huldah did not tell Josiah
            Jerusalem would be spared. She told him he personally would not have to watch it fall.
            Sometimes that is the exact shape the answer takes.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Find something you have not actually read in years, a promise, a verse, a commitment you
            once made, and read it out loud to yourself the way Shaphan read that scroll to Josiah.
            Let it land before you decide it does not apply to you.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
