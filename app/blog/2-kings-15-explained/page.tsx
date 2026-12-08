import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-kings-15-explained", {
  title: "2 Kings 15 Explained: A Leper King and Four Murdered Kings",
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

export default function TwoKingsFifteenExplainedPage() {
  return (
    <BlogPostShell
      slug="2-kings-15-explained"
      title={<>📖 2 Kings 15 Explained: A Leper King and Four Murdered Kings</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A king who did right in the sight of the LORD still ends up cut off from his own temple for the rest of his life.</p>
            <p>A nation next door burns through five kings while that one king is still reigning, and four of them die by the same kind of hand that put them on the throne.</p>
            <p>
              <strong>2 Kings 15 explained</strong> is the chapter where decades disappear in a single page. Fifty two years of one king in Judah share the same space as five kings in Israel, most of whom never get to grow old on the throne they fought for.
            </p>
            <p>Maybe you have watched one family or one institution hold steady for years while the one right next door falls apart again and again, for reasons nobody around it bothers to explain.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does a king who &quot;did right&quot; end up a leper, shut out of his own temple?</li>
            <li>❓ How does an old prophecy about &quot;four generations&quot; actually come true in this chapter?</li>
            <li>❓ Why does Israel burn through five kings while Judah barely changes hands?</li>
            <li>❓ Who is Pul, and why does his name matter this early in the story?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter is not chaos for its own sake. It is the moment the clock most readers forget is running finally starts to show on the dial.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: a long reigning king struck with disease, a dynasty running out exactly as promised, a reign that lasts barely a month, a massacre paid for with foreign silver, a palace conspiracy, Assyria taking its first bite of the land, and a son who inherits his father&apos;s unfinished obedience.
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
            <ArticleLink href="/blog/2-kings-14-explained">2 Kings 14</ArticleLink> ended with two kings gone within
            a few verses of each other. Amaziah of Judah died by conspiracy at Lachish, and the people crowned his
            sixteen year old son in his place. Up in Israel, Jehoash died a natural death and handed his throne to
            Jeroboam the second, whose forty one evil but militarily successful years restored Israel&apos;s
            borders. 2 Kings 15 now sets that same Judean coronation against the calendar of Jeroboam the
            second&apos;s reign, and then spends the rest of its length racing through every man who takes
            Jeroboam&apos;s throne once he is finally gone.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Kings 15 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A King Struck While Still on the Throne (verses 1 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens in Judah, with the boy crowned at the end of the last chapter now named in full.</p>
        </div>
        <VerseQuote
          text="In the twenty and seventh year of Jeroboam king of Israel began Azariah son of Amaziah king of Judah to reign. Sixteen years old was he when he began to reign, and he reigned two and fifty years in Jerusalem."
          reference="2 Kings 15:1 and 2"
        />
        <VerseQuote
          text="And he did that which was right in the sight of the LORD, according to all that his father Amaziah had done; Save that the high places were not removed: the people sacrificed and burnt incense still on the high places."
          reference="2 Kings 15:3 and 4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Fifty two years is one of the longest reigns in either kingdom, and the verdict on Azariah opens
            exactly like his father&apos;s did in <ArticleLink href="/blog/2-kings-14-explained">2 Kings 14</ArticleLink>:
            right, but with the same unfinished edge every king of Judah this book has praised so far still carries.
            The high places stay standing. Then comes the one sentence this long reign is remembered for.
          </p>
        </div>
        <VerseQuote
          text="And the LORD smote the king, so that he was a leper unto the day of his death, and dwelt in a several house. And Jotham the king's son was over the house, judging the people of the land."
          reference="2 Kings 15:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Kings states the result in one line and moves on. 2 Chronicles 26 tells you why. Once Azariah,
            better known there and elsewhere as Uzziah, grew strong, he walked into the temple to burn incense
            himself, a duty the law reserved for the priests alone.
          </p>
        </div>
        <VerseQuote
          text="And Azariah the priest went in after him, and with him fourscore priests of the LORD, that were valiant men: And they withstood Uzziah the king, and said unto him, It appertaineth not unto thee, Uzziah, to burn incense unto the LORD, but to the priests the sons of Aaron, that are consecrated to burn incense: go out of the sanctuary; for thou hast trespassed."
          reference="2 Chronicles 26:17 and 18"
        />
        <VerseQuote
          text="Then Uzziah was wroth, and had a censer in his hand to burn incense: and while he was wroth with the priests, the leprosy even rose up in his forehead before the priests in the house of the LORD, from beside the incense altar."
          reference="2 Chronicles 26:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>A king who did right his whole reign is undone the moment he decides one job in the
            temple belongs to him instead of to the priesthood God assigned it to.</strong> &quot;A several house&quot;
            means a separate dwelling, kept apart the way{" "}
            <ArticleLink href="/blog/leviticus-13-explained">the law in Leviticus 13 and 14</ArticleLink> required
            for anyone with this disease, so even a king was not exempt from his own nation&apos;s health laws. The
            same disease that struck{" "}
            <ArticleLink href="/blog/2-kings-5-explained">Gehazi after he lied to Elisha for money</ArticleLink>{" "}
            now strikes a king for reaching past a boundary God had drawn around His own house.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The Jehu Dynasty Runs Out Exactly as Promised (verses 8 to 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The chapter turns north, where Jeroboam the second has finally died, and his son takes a throne that
            will not hold him long.
          </p>
        </div>
        <VerseQuote
          text="In the thirty and eighth year of Azariah king of Judah did Zachariah the son of Jeroboam reign over Israel in Samaria six months. And he did that which was evil in the sight of the LORD, as his fathers had done: he departed not from the sins of Jeroboam the son of Nebat, who made Israel to sin."
          reference="2 Kings 15:8 and 9"
        />
        <VerseQuote
          text="And Shallum the son of Jabesh conspired against him, and smote him before the people, and slew him, and reigned in his stead."
          reference="2 Kings 15:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Six months on the throne, and then this line, easy to read past, closes something that began generations earlier.</p>
        </div>
        <VerseQuote
          text="This was the word of the LORD which he spake unto Jehu, saying, Thy sons shall sit on the throne of Israel unto the fourth generation. And so it came to pass."
          reference="2 Kings 15:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Count the names and the promise lands exactly where it was spoken to land.</strong> Jehu,
            then his son Jehoahaz, then Jehoash, then Jeroboam the second, then Zachariah. That is four generations
            of sons after Jehu himself, and when the fourth one falls to an assassin&apos;s hand after six months,
            the dynasty simply stops. God gave{" "}
            <ArticleLink href="/blog/2-kings-10-explained">Jehu this exact promise, with a rebuke attached to it,</ArticleLink>{" "}
            after Jehu tore down Baal worship but kept Jeroboam&apos;s golden calves. A century of history later,
            this one short verse is the proof the word was never forgotten, even while it waited.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A Reign Measured in Weeks (verses 13 to 15)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Shallum&apos;s own hold on the throne turns out to be even shorter than the one he just ended.</p>
        </div>
        <VerseQuote
          text="Shallum the son of Jabesh began to reign in the nine and thirtieth year of Uzziah king of Judah; and he reigned a full month in Samaria."
          reference="2 Kings 15:13"
        />
        <VerseQuote
          text="For Menahem the son of Gadi went up from Tirzah, and came to Samaria, and smote Shallum the son of Jabesh in Samaria, and slew him, and reigned in his stead."
          reference="2 Kings 15:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 A full month is the entire length of Shallum&apos;s reign, the shortest this book has recorded for
            any king in either kingdom. The same method that put him on the throne, a conspirator striking first,
            removes him almost as fast. Nothing about killing a king gave Shallum any special protection from being
            killed the same way. It only handed the method to whoever reached him next.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. A Massacre at Home, and a Price Paid Abroad (verses 16 to 22)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Before Menahem ever sits down to rule, the text records how he announced himself.</p>
        </div>
        <VerseQuote
          text="Then Menahem smote Tiphsah, and all that were therein, and the coasts thereof from Tirzah: because they opened not to him, therefore he smote it; and all the women therein that were with child he ripped up."
          reference="2 Kings 15:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ This is the ugliest single verse in the chapter, and the text does not soften it or explain it away.
            A city that simply would not open its gates to Menahem is punished with a cruelty the Bible records
            without praising. The rest of his reign of ten years gets the same formula every king of Israel in
            this chapter receives.
          </p>
        </div>
        <VerseQuote
          text="And he did that which was evil in the sight of the LORD: he departed not all his days from the sins of Jeroboam the son of Nebat, who made Israel to sin."
          reference="2 Kings 15:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>A new name then enters the story, one that will not leave it again for the rest of this book.</p>
        </div>
        <VerseQuote
          text="And Pul the king of Assyria came against the land: and Menahem gave Pul a thousand talents of silver, that his hand might be with him to confirm the kingdom in his hand."
          reference="2 Kings 15:19"
        />
        <VerseQuote
          text="And Menahem exacted the money of Israel, even of all the mighty men of wealth, of each man fifty shekels of silver, to give to the king of Assyria. So the king of Assyria turned back, and stayed not there in the land."
          reference="2 Kings 15:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Pul is widely identified with Tiglathpileser, the same Assyrian king this chapter names again a
            few verses later under his more common title. Menahem buys his own throne&apos;s safety with a tax
            on every wealthy man in Israel, and it works, for now. This is the first time in Kings that Assyria,
            the empire that will one day end the northern kingdom completely, steps directly into an Israelite
            king&apos;s own story. Menahem is also the only king of Israel named in this entire chapter who does
            not die by an assassin&apos;s hand; he simply &quot;slept with his fathers,&quot; a small, easy to
            miss exception inside a chapter otherwise built out of conspiracies.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Two Years, Then a Conspiracy Inside the Palace (verses 23 to 26)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Menahem&apos;s son inherits the throne, but not for long.</p>
        </div>
        <VerseQuote
          text="In the fiftieth year of Azariah king of Judah Pekahiah the son of Menahem began to reign over Israel in Samaria, and reigned two years. And he did that which was evil in the sight of the LORD: he departed not from the sins of Jeroboam the son of Nebat, who made Israel to sin."
          reference="2 Kings 15:23 and 24"
        />
        <VerseQuote
          text="But Pekah the son of Remaliah, a captain of his, conspired against him, and smote him in Samaria, in the palace of the king's house, with Argob and Arieh, and with him fifty men of the Gileadites: and he killed him, and reigned in his room."
          reference="2 Kings 15:25"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Pekah is not an outsider. He is Pekahiah&apos;s own captain, killing his king inside the palace
            itself with fifty armed men at his back. This is the same shape as Zachariah&apos;s and Shallum&apos;s
            deaths before him: not a foreign invasion ending Israel&apos;s kings, but Israel&apos;s own chain of
            command turning on itself, one link at a time.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Assyria Takes Its First Bite of the Land (verses 27 to 31)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Pekah holds the throne longer than the last three kings combined, but his reign is where the land itself starts to shrink.</p>
        </div>
        <VerseQuote
          text="In the two and fiftieth year of Azariah king of Judah Pekah the son of Remaliah began to reign over Israel in Samaria, and reigned twenty years. And he did that which was evil in the sight of the LORD: he departed not from the sins of Jeroboam the son of Nebat, who made Israel to sin."
          reference="2 Kings 15:27 and 28"
        />
        <VerseQuote
          text="In the days of Pekah king of Israel came Tiglathpileser king of Assyria, and took Ijon, and Abelbethmaachah, and Janoah, and Kedesh, and Hazor, and Gilead, and Galilee, all the land of Naphtali, and carried them captive to Assyria."
          reference="2 Kings 15:29"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Every earlier Assyrian contact in this chapter was a payment to make a threat go away.
            This one is different.</strong> Tiglathpileser does not just take silver. He takes cities, land, and
            people, carrying Israelites out of their own territory into Assyria itself. Whole regions, Gilead,
            Galilee, all of Naphtali, come off the map of Israel in a single verse. It is the first deportation
            this book has recorded, a small, early preview of the much larger fall still ahead for the northern
            kingdom.
          </p>
          <p>Pekah&apos;s own ending follows the same pattern as every king before him in this chapter.</p>
        </div>
        <VerseQuote
          text="And Hoshea the son of Elah made a conspiracy against Pekah the son of Remaliah, and smote him, and slew him, and reigned in his stead, in the twentieth year of Jotham the son of Uzziah."
          reference="2 Kings 15:30"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Hoshea is named here only as the man who killed Pekah. His own reign, Israel&apos;s last, belongs
            to a later chapter, but this verse is where his name first enters the story.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. A Good King Who Still Leaves the High Places Standing (verses 32 to 38)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes back in Judah, with the son who had already been running the household while his father lived apart with his disease.</p>
        </div>
        <VerseQuote
          text="In the second year of Pekah the son of Remaliah king of Israel began Jotham the son of Uzziah king of Judah to reign. Five and twenty years old was he when he began to reign, and he reigned sixteen years in Jerusalem."
          reference="2 Kings 15:32 and 33"
        />
        <VerseQuote
          text="And he did that which was right in the sight of the LORD: he did according to all that his father Uzziah had done. Howbeit the high places were not removed: the people sacrificed and burned incense still in the high places. He built the higher gate of the house of the LORD."
          reference="2 Kings 15:34 and 35"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Jotham repeats his father&apos;s exact pattern, right in word, incomplete in practice,</strong>{" "}
            down to the same unremoved high places that have followed nearly every king of Judah this book has
            called good. He does add one real, physical improvement to the temple itself, a new gate, even while
            leaving the deeper problem in place. The chapter ends by naming the storm already gathering against him.
          </p>
        </div>
        <VerseQuote
          text="In those days the LORD began to send against Judah Rezin the king of Syria, and Pekah the son of Remaliah."
          reference="2 Kings 15:37"
        />
        <VerseQuote
          text="And Jotham slept with his fathers, and was buried with his fathers in the city of David his father: and Ahaz his son reigned in his stead."
          reference="2 Kings 15:38"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Rezin and Pekah together are the same alliance that will press hard on Jotham&apos;s son Ahaz in
            the very next chapter. Jotham dies peacefully in his bed, the one king in this whole chapter who does,
            but the pressure named in his closing verses does not die with him.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Kings 15 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why was Uzziah struck with leprosy for burning incense, when the chapter itself calls him a
            king who did right?</strong> What the text says: 2 Kings 15:5 states only that the LORD struck the
            king, with no reason given in this chapter. How this is read: 2 Chronicles 26 supplies the missing
            detail, that Uzziah entered the sanctuary to burn incense himself, a duty the law reserved for Aaron&apos;s
            priests alone, and was warned by name before the disease appeared. Kings and Chronicles are not in
            tension here. One summarizes a long reign in a sentence, the other narrates the single moment that
            sentence is describing.
          </p>
          <p>
            <strong>Does this chapter mean God directly caused every one of these assassinations?</strong> What
            the text says: verse 12 explicitly calls Zachariah&apos;s death the fulfillment of a specific word
            the LORD spoke to Jehu generations earlier. The deaths of Shallum, Pekahiah, and Pekah receive no
            such explanation; the text simply records who conspired against whom. How this is read: Scripture
            draws a real line between a named, spoken prophecy coming true and a string of further palace coups
            it narrates as plain history without comment. The pattern behind all of it, kings judged for continuing
            Jeroboam&apos;s sin, is theological. The specific hand on any one dagger is not assigned to God by
            the text itself.
          </p>
          <p>
            <strong>Why does Judah stay relatively stable while Israel burns through five kings in the same span
            of years?</strong> What the text says: Azariah reigns fifty two years and Jotham sixteen, while
            Israel&apos;s kings in this same chapter last six months, one month, ten years, two years, and twenty
            years, four of the five removed by conspiracy. How this is read: the text does not spell out the
            contrast directly here, but the rest of Kings already has. God&apos;s promise to David&apos;s house
            was an unconditional covenant about the throne itself, while no such promise was ever made to any
            dynasty in Israel. That difference, not better kings in Judah, is what the book elsewhere credits for
            Jerusalem&apos;s relative stability next to Samaria&apos;s chaos.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Kings 15
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Kings 15:5</h3>
        <VerseQuote
          text="And the LORD smote the king, so that he was a leper unto the day of his death, and dwelt in a several house. And Jotham the king's son was over the house, judging the people of the land."
          reference="2 Kings 15:5"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A reign of fifty two years remembered for the one boundary its king decided did not apply to him. Even a
          king who did right was not exempt from the place God had set apart for Himself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Kings 15:12</h3>
        <VerseQuote
          text="This was the word of the LORD which he spake unto Jehu, saying, Thy sons shall sit on the throne of Israel unto the fourth generation. And so it came to pass."
          reference="2 Kings 15:12"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A promise spoken generations earlier, almost easy to forget by now, lands exactly where it was aimed.
          Nothing in this book&apos;s long silence about it ever meant God had stopped keeping track.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Kings 15:16</h3>
        <VerseQuote
          text="Then Menahem smote Tiphsah, and all that were therein, and the coasts thereof from Tirzah: because they opened not to him, therefore he smote it; and all the women therein that were with child he ripped up."
          reference="2 Kings 15:16"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The ugliest verse in the chapter, recorded without a single word of approval. Scripture does not
          flinch from naming cruelty plainly, even when the man committing it is about to become king.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Kings 15:29</h3>
        <VerseQuote
          text="In the days of Pekah king of Israel came Tiglathpileser king of Assyria, and took Ijon, and Abelbethmaachah, and Janoah, and Kedesh, and Hazor, and Gilead, and Galilee, all the land of Naphtali, and carried them captive to Assyria."
          reference="2 Kings 15:29"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The first time this book records land and people leaving Israel for Assyria, not just silver. A quiet
          preview of the much larger fall still ahead.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Kings 15
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 2 Kings 15?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Azariah, also called Uzziah, reigns fifty two years in Judah but is struck with leprosy after entering
          the temple to burn incense himself, ruling the rest of his life from a separate house. Meanwhile Israel
          burns through five kings: Zachariah, murdered after six months, fulfilling a generations old prophecy
          to Jehu; Shallum, murdered after one month; Menahem, who buys off Assyria with a national tax and dies
          naturally; Pekahiah, murdered by his own captain Pekah; and Pekah, during whose twenty year reign
          Assyria&apos;s Tiglathpileser seizes Israelite territory and carries its people captive. The chapter
          ends with Jotham succeeding his father Uzziah in Judah and dying peacefully, while pressure from Syria
          and Israel already gathers against his son Ahaz.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Azariah, also called Uzziah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He was the son of Amaziah, crowned king of Judah at sixteen and reigning fifty two years, one of the
          longest reigns recorded in either kingdom. The text calls him right in the LORD&apos;s sight, then
          records that he was struck with leprosy and spent the rest of his life in a separate house while his
          son Jotham governed in his place.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Uzziah become a leper?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          2 Kings 15:5 only says the LORD struck him. 2 Chronicles 26 fills in the reason: once Uzziah grew
          powerful, he entered the temple to burn incense himself, a duty reserved for the priests descended
          from Aaron, and was warned against it before the leprosy appeared on his forehead.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;dwelt in a several house&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It means he lived in a separate dwelling, apart from the palace and the public. This matches the
          isolation the law required for anyone with a skin disease classified as leprosy, meaning even a king
          was kept to the same health law as everyone else in Israel.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Pul, the king of Assyria?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Pul is widely identified as another name for Tiglathpileser the third, the same Assyrian king this
          chapter names directly a few verses later. Menahem pays him a thousand talents of silver, raised through
          a tax on Israel&apos;s wealthy men, to keep Assyria from pressing further into the land.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did so many kings of Israel get assassinated in this chapter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text does not give one single cause for every death, but the pattern is consistent: four of the
          five kings of Israel named in this chapter are removed by men already inside their own government, a
          captain or a rival rather than a foreign army. Only Zachariah&apos;s death is directly tied to a named
          prophecy, the one God gave Jehu about a four generation limit on his dynasty.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was the word of the LORD about Jehu&apos;s sons reigning for four generations?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It was a promise given to Jehu after he destroyed Baal worship in Israel, that his descendants would
          hold the throne for four generations. Jehoahaz, Jehoash, Jeroboam the second, and Zachariah are those
          four generations, and Zachariah&apos;s assassination after only six months is this book&apos;s own
          note that the promise had now been kept in full.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Tiglathpileser, and why does he matter in this chapter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He was the king of Assyria who, during Pekah&apos;s reign, captured Israelite cities and carried their
          people captive to Assyria, the first deportation this book records. He is the same empire that will
          return in later chapters to end the northern kingdom completely, making this chapter the moment Assyria
          stops being a distant threat and starts taking Israelite land directly.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Jotham a good king?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text calls him right in the LORD&apos;s sight, matching his father Uzziah&apos;s record exactly,
          including the same unfinished obedience of leaving the high places standing. He did add a new gate to
          the temple, and he is the only king in this chapter, in either kingdom, who simply dies peacefully in
          his own time.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Kings 15 moves fast because it has decades to cover, but it is not just a list of names.</p>
          <p>
            📌 <strong>A boundary God draws does not stop applying to you once you have earned the right to
            ignore it.</strong> Uzziah&apos;s whole reign was marked right, and the leprosy still came the moment
            he reached past the one line that was never his to cross.
          </p>
          <p>
            📌 <strong>A promise spoken once does not need repeating to still be kept.</strong> Generations passed
            between the word God gave Jehu and the six month reign that finally fulfilled it, and the gap in time
            never once put the promise at risk.
          </p>
          <p>
            📌 <strong>Stability is never owed to anyone, in a family or a kingdom, just for showing up next.</strong>{" "}
            Israel&apos;s throne changed hands five times in the space this chapter covers, most of it by violence,
            while Judah&apos;s only real threat came from a disease its own king brought on himself.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Think of one boundary in your own life you have started treating as optional because you have kept it
            successfully for a long time. Go back under it today, before anything forces you to.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
