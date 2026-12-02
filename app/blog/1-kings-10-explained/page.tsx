import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-kings-10-explained", {
  title: "1 Kings 10 Explained: The Queen of Sheba and Solomon's Gold",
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

export default function OneKingsTenExplainedPage() {
  return (
    <BlogPostShell
      slug="1-kings-10-explained"
      title={<>📖 1 Kings 10 Explained: The Queen of Sheba and Solomon&apos;s Gold</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>One queen crosses a continent to test a rumor. Six hundred sixty six talents of gold arrive in a single year. Two hundred shields are made for a war that never comes.</p>
            <p>
              <strong>1 Kings 10 explained</strong> is the chapter where Solomon&apos;s fame finally
              reaches someone far enough away, and skeptical enough, to come check it in person.
              The queen of Sheba shows up with hard questions and a caravan of spices. She leaves
              convinced, and richer for having given Solomon gifts rather than the other way
              around. Then the chapter widens into an inventory of everything Solomon owns: gold by
              the talent, an ivory throne guarded by lions, a navy that only sails once every three
              years because the round trip takes that long.
            </p>
            <p>Maybe you have met someone whose life sounded too good to be true, and gone to see for yourself.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Who was the queen of Sheba, and why did she travel so far?</li>
            <li>❓ What were the hard questions she asked Solomon?</li>
            <li>❓ Does the six hundred sixty six talents of gold in verse 14 mean anything?</li>
            <li>❓ And why does a chapter full of wealth end with horses bought from Egypt?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>1 Kings 10 reads like the high point of Solomon&apos;s reign, and it is, but
              the last few verses quietly set up everything that goes wrong in the very next
              chapter.</strong>
            </p>
            <p>
              This walkthrough moves through the chapter in order: the queen&apos;s visit, her hard
              questions, the gifts exchanged between two monarchs, the exact weight of gold
              Solomon took in every year, the gold furniture, the trading navy, and the chariots
              and horses that close the chapter.
            </p>
            <p>Read it slowly. A chapter about wealth is also a chapter about what wealth starts to cost.</p>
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
            <ArticleLink href="/blog/1-kings-9-explained">1 Kings 9</ArticleLink> closed with the
            temple and the palace both finished, a warning from God attached to the whole project,
            and a navy setting sail from Ezion-geber. That navy returned with four hundred and
            twenty talents of gold from a place called Ophir, the very last detail of the previous
            chapter.
          </p>
          <p>
            1 Kings 10 opens as if the ink on that report has not even dried. The same ships, the
            same route, and a great deal more cargo keep showing up through this whole chapter.
            Word of what all that gold has built has clearly traveled further than Jerusalem&apos;s
            own borders, far enough to reach a queen who decides to see it for herself.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Kings 10 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. The Queen of Sheba Comes to Test Solomon (verses 1 to 5)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens by naming exactly what brought her, and it was not gossip about gold.</p>
        </div>
        <VerseQuote
          text="And when the queen of Sheba heard of the fame of Solomon concerning the name of the LORD, she came to prove him with hard questions. And she came to Jerusalem with a very great train, with camels that bare spices, and very much gold, and precious stones: and when she was come to Solomon, she communed with him of all that was in her heart."
          reference="1 Kings 10:1 and 2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Sheba sat far south of Israel, most likely in the region that is now Yemen on the
            southern tip of Arabia, a kingdom that grew wealthy controlling the trade routes for
            spices and incense. A journey from there to Jerusalem would have taken weeks across
            desert, and verse 1 says what sent her on it: not stories of Solomon&apos;s riches, but
            reports tied specifically to the name of the LORD. She came to test, not to admire.
          </p>
          <p>She brought a caravan heavy enough to match the size of the trip.</p>
        </div>
        <VerseQuote
          text="And when the queen of Sheba had seen all Solomon's wisdom, and the house that he had built, And the meat of his table, and the sitting of his servants, and the attendance of his ministers, and their apparel, and his cupbearers, and his ascent by which he went up unto the house of the LORD; there was no more spirit in her."
          reference="1 Kings 10:4 and 5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice how long this list runs before it even gets to a verdict.</strong> The
            table, the servants, the ministers, their clothing, the cupbearers, the stairway up to
            the temple. None of these were the wisdom she came to test, yet they all mattered to
            her, because a kingdom this orderly down to the servants&apos; clothing was itself a kind
            of evidence. &quot;There was no more spirit in her&quot; is the text&apos;s way of saying
            the sight of it left her stunned.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The Half Was Not Told Me (verses 6 to 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>She says out loud what the whole visit has already proven.</p>
        </div>
        <VerseQuote
          text="And she said to the king, It was a true report that I heard in mine own land of thy acts and of thy wisdom. Howbeit I believed not the words, until I came, and mine eyes had seen it: and, behold, the half was not told me: thy wisdom and prosperity exceedeth the fame which I heard."
          reference="1 Kings 10:6 and 7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>She had heard a true report and still doubted it.</strong> Fame about
            Solomon had traveled all the way to Sheba accurately, and she still needed to see it
            before she would trust it. &quot;The half was not told me&quot; admits the rumor had
            actually undersold the reality, which almost never happens with rumors about a king.
          </p>
          <p>Then she does something the text takes care to record in full.</p>
        </div>
        <VerseQuote
          text="Blessed be the LORD thy God, which delighted in thee, to set thee on the throne of Israel: because the LORD loved Israel for ever, therefore made he thee king, to do judgment and justice."
          reference="1 Kings 10:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 A foreign queen with no covenant with Israel&apos;s God blesses the LORD by name and
            names exactly why He made Solomon king: to do judgment and justice, the same wisdom she
            came to test in the first place. The chapter does not say whether she worshiped the
            LORD going forward. What it does say is that she recognized where Solomon&apos;s wisdom
            actually came from, and said so before she ever left the room.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Gifts Exchanged, and Almug Trees From the Same Navy (verses 10 to 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Admiration turns into an actual exchange of wealth, in both directions.</p>
        </div>
        <VerseQuote
          text="And she gave the king an hundred and twenty talents of gold, and of spices very great store, and precious stones: there came no more such abundance of spices as these which the queen of Sheba gave to king Solomon."
          reference="1 Kings 10:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            One hundred twenty talents of gold is the exact amount Hiram sent Solomon as a gift back
            in <ArticleLink href="/blog/1-kings-9-explained">1 Kings 9</ArticleLink>, after Solomon
            handed over the twenty cities Hiram disliked. Two very different relationships, the same
            round number, both recorded without comment.
          </p>
          <p>The next verse circles back to a detail that got left out of the previous chapter.</p>
        </div>
        <VerseQuote
          text="And the navy also of Hiram, that brought gold from Ophir, brought in from Ophir great plenty of almug trees, and precious stones. And the king made of the almug trees pillars for the house of the LORD, and for the king's house, harps also and psalteries for singers: there came no such almug trees, nor were seen unto this day."
          reference="1 Kings 10:11 and 12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 This is the same voyage already mentioned at the very end of{" "}
            <ArticleLink href="/blog/1-kings-9-explained">1 Kings 9</ArticleLink>, which only
            reported the four hundred twenty talents of gold. Here the account fills in the rest of
            the cargo: almug trees, a fragrant wood almost nobody can identify with certainty today,
            used for pillars in the temple and the palace, and for harps and psalteries for the
            temple singers. The wood that eventually became music had first crossed the sea sitting
            next to a shipment of gold.
          </p>
          <p>The queen&apos;s visit closes the way most royal visits in this era did.</p>
        </div>
        <VerseQuote
          text="And king Solomon gave unto the queen of Sheba all her desire, whatsoever she asked, beside that which Solomon gave her of his royal bounty. So she turned and went to her own country, she and her servants."
          reference="1 Kings 10:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            She came to test Solomon, and left having been given more than she asked for. The text
            never claims she stayed, converted, or ruled any differently once home. It leaves her at
            the border, turned toward her own country, having said what she came to say.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Six Hundred Sixty Six Talents in One Year (verses 14 and 15)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter pulls back from one visit to the whole kingdom&apos;s income.</p>
        </div>
        <VerseQuote
          text="Now the weight of gold that came to Solomon in one year was six hundred threescore and six talents of gold, Beside that he had of the merchantmen, and of the traffick of the spice merchants, and of all the kings of Arabia, and of the governors of the country."
          reference="1 Kings 10:14 and 15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Six hundred threescore and six is six hundred sixty six, and this figure is
            not the same gold already mentioned in 1 Kings 9.</strong> That was one shipment from
            one voyage to Ophir. This is Solomon&apos;s total yearly income from every source at
            once: merchants, spice traders, the kings of Arabia, and the governors who ran his own
            provinces. The number is large because it is adding up an entire economy, not a single
            delivery.
          </p>
          <p>
            A century and a half later, Revelation 13:18 uses the same number for the mark of the
            beast. The two passages are not describing the same thing, and nothing in either text
            connects them to each other. The shared number is worth noticing. It is not evidence of
            a hidden link between a wealthy king and an end times beast.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Golden Shields and an Ivory Throne (verses 16 to 21)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The gold stopped being income and started becoming furniture.</p>
        </div>
        <VerseQuote
          text="And king Solomon made two hundred targets of beaten gold: six hundred shekels of gold went to one target. And he made three hundred shields of beaten gold; three pound of gold went to one shield: and the king put them in the house of the forest of Lebanon."
          reference="1 Kings 10:16 and 17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Targets and shields were two different pieces of armor, a larger body shield and a
            smaller one, and the text measures them in two different units, shekels for one and
            pounds for the other, so it does not hand you a clean way to compare the two weights
            directly. What it does make plain is where they ended up: not on a battlefield, but
            hung in{" "}
            <ArticleLink href="/blog/1-kings-7-explained">
              the house of the forest of Lebanon
            </ArticleLink>
            , the same hall Solomon built earlier for his own palace complex. Five hundred shields
            of gold were made for display, not defense.
          </p>
          <p>Then comes a piece of furniture the text lingers over longer than almost anything else in the chapter.</p>
        </div>
        <VerseQuote
          text="Moreover the king made a great throne of ivory, and overlaid it with the best gold. The throne had six steps, and the top of the throne was round behind: and there were stays on either side on the place of the seat, and two lions stood beside the stays. And twelve lions stood there on the one side and on the other upon the six steps: there was not the like made in any kingdom."
          reference="1 Kings 10:18 to 20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Fourteen lions in total, two guarding the armrests and twelve more lining
            six steps, turned a simple seat into something nobody could mistake for ordinary
            furniture.</strong> Ivory was already a luxury import on its own. Overlaying it with gold
            and surrounding it with carved lions, a symbol tied to the tribe of Judah, made the
            throne itself a kind of sermon about who sat on it and why.
          </p>
          <p>The last line of this section is almost an afterthought, and that is exactly the point.</p>
        </div>
        <VerseQuote
          text="And all king Solomon's drinking vessels were of gold, and all the vessels of the house of the forest of Lebanon were of pure gold; none were of silver: it was nothing accounted of in the days of Solomon."
          reference="1 Kings 10:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Silver had become so common that it was not worth using for the king&apos;s own cups.
            Earlier generations would have called silver vessels a treasure. In Solomon&apos;s
            house, they were not even accounted of, a phrase that means nobody bothered to count
            them as valuable anymore.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. A Navy That Sails Once Every Three Years (verse 22)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>One verse explains how all of this kept arriving.</p>
        </div>
        <VerseQuote
          text="For the king had at sea a navy of Tharshish with the navy of Hiram: once in three years came the navy of Tharshish, bringing gold, and silver, ivory, and apes, and peacocks."
          reference="1 Kings 10:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Tharshish was a byword in the ancient world for long distance sea trade, so
            a navy of Tharshish likely describes the type of oceangoing ship rather than one
            fixed destination. A three year round trip tells you how far these voyages actually
            went, and the cargo list tells you how wide Solomon&apos;s trading network had become.
            Gold and silver were expected. Ivory, apes, and peacocks were not goods Israel grew or
            mined. They came from trading partners far enough away that bringing home a live
            peacock was worth the space it took on the ship.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. Chariots, Horsemen, and Horses Bought From Egypt (verses 23 to 29)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter names the scale it has been building toward.</p>
        </div>
        <VerseQuote
          text="So king Solomon exceeded all the kings of the earth for riches and for wisdom. And all the earth sought to Solomon, to hear his wisdom, which God had put in his heart."
          reference="1 Kings 10:23 and 24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The queen of Sheba was one visit out of what verse 24 calls all the earth
            seeking Solomon.</strong> Her story was not an isolated event. It was the pattern of this
            whole stretch of his reign, told once in detail because it happened to be the most
            memorable version of something that kept repeating.
          </p>
          <p>Then the chapter turns to military buildup, and the numbers keep climbing.</p>
        </div>
        <VerseQuote
          text="And Solomon gathered together chariots and horsemen: and he had a thousand and four hundred chariots, and twelve thousand horsemen, whom he bestowed in the cities for chariots, and with the king at Jerusalem."
          reference="1 Kings 10:26"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The chapter closes on where the horses actually came from.
          </p>
        </div>
        <VerseQuote
          text="And Solomon had horses brought out of Egypt, and linen yarn: the king's merchants received the linen yarn at a price. And a chariot came up and went out of Egypt for six hundred shekels of silver, and an horse for an hundred and fifty: and so for all the kings of the Hittites, and for the kings of Syria, did they bring them out by their means."
          reference="1 Kings 10:28 and 29"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Egypt is the one detail in this entire wealthy chapter that should make you
            sit up.</strong> Solomon was not only buying horses for himself. His merchants were
            reselling Egyptian chariots and horses on to the kings of the Hittites and Syria, making
            Israel the middleman in a trade route running straight back to the nation Israel had
            once been slaves in. The chapter ends on that detail, and the very next chapter opens
            with the reason it mattered.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Kings 10 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Did Solomon break God&apos;s own law for Israel&apos;s king by multiplying gold
            and horses from Egypt?</strong> What the text says: 1 Kings 10:14 reports six hundred
            sixty six talents of gold in one year, and verses 28 and 29 say Solomon&apos;s horses
            came out of Egypt. The law for Israel&apos;s king had already addressed both.
          </p>
        </div>
        <VerseQuote
          text="But he shall not multiply horses to himself, nor cause the people to return to Egypt, to the end that he should multiply horses: forasmuch as the LORD hath said unto you, Ye shall henceforth return no more that way. Neither shall he multiply wives to himself, that his heart turn not away: neither shall he greatly multiply to himself silver and gold."
          reference="Deuteronomy 17:16 and 17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            How this is read: most readers line up{" "}
            <ArticleLink href="/blog/deuteronomy-17-explained">
              the king&apos;s law in Deuteronomy 17
            </ArticleLink>{" "}
            against this chapter and find all three warnings landing at once, horses from Egypt,
            multiplied silver and gold, and the opening verse of the next chapter adding multiplied
            wives on top of it. 1 Kings 10 never states that Solomon is sinning. It simply records
            the numbers, and the law written centuries earlier already told Israel what those
            numbers would cost.
          </p>
          <p>
            <strong>Who was the queen of Sheba, and where was Sheba located?</strong> What the text
            says: 1 Kings 10:1 only names her title and her reason for coming, with no personal
            name given. How this is read: most scholars place Sheba in the region of modern Yemen,
            on the southern end of the Arabian peninsula, a civilization known from other ancient
            sources for controlling the spice and incense trade. A smaller number of scholars argue
            for a location in the Horn of Africa instead. The text itself settles neither debate,
            only her title and her mission.
          </p>
          <p>
            <strong>Does the six hundred sixty six talents of gold in verse 14 connect to the six
            hundred sixty six in Revelation 13:18?</strong> What the text says: 1 Kings 10:14
            reports a yearly income figure for one ancient king, written centuries before
            Revelation existed. How this is read: the shared number is a genuine coincidence worth
            noting, but no serious interpreter treats Solomon&apos;s gold as a hidden prophecy
            about the beast. The two passages share nothing else, no shared symbol, no shared
            context, and nothing in either text points the reader toward the other.
          </p>
          <p>
            <strong>Why does the chapter list such exact numbers for gold, shields, and
            chariots?</strong> What the text says: 1 Kings repeatedly states specific counts, talents
            of gold, shekels per shield, number of chariots and horsemen. How this is read: royal
            court records in the ancient Near East commonly tracked exact figures like these, and
            many scholars think 1 Kings is drawing on real administrative records from Solomon&apos;s
            own government. The precision reads less like legend and more like an accountant&apos;s
            ledger folded into a history book.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Kings 10
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Kings 10:6 and 7</h3>
        <VerseQuote
          text="And she said to the king, It was a true report that I heard in mine own land of thy acts and of thy wisdom. Howbeit I believed not the words, until I came, and mine eyes had seen it: and, behold, the half was not told me: thy wisdom and prosperity exceedeth the fame which I heard."
          reference="1 Kings 10:6 and 7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A skeptic&apos;s honest admission, kept in Scripture word for word, that what she found
          exceeded even the report that had already impressed her.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Kings 10:9</h3>
        <VerseQuote
          text="Blessed be the LORD thy God, which delighted in thee, to set thee on the throne of Israel: because the LORD loved Israel for ever, therefore made he thee king, to do judgment and justice."
          reference="1 Kings 10:9"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A foreign queen names exactly where Solomon&apos;s wisdom came from, and why he was made
          king in the first place, out loud and on the record.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Kings 10:14 and 15</h3>
        <VerseQuote
          text="Now the weight of gold that came to Solomon in one year was six hundred threescore and six talents of gold, Beside that he had of the merchantmen, and of the traffick of the spice merchants, and of all the kings of Arabia, and of the governors of the country."
          reference="1 Kings 10:14 and 15"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The single number most readers remember from this chapter, and a snapshot of just how
          many income streams were feeding Solomon&apos;s kingdom at once.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Kings 10:21</h3>
        <VerseQuote
          text="And all king Solomon's drinking vessels were of gold, and all the vessels of the house of the forest of Lebanon were of pure gold; none were of silver: it was nothing accounted of in the days of Solomon."
          reference="1 Kings 10:21"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          One sentence that measures an entire economy, not by what it had, but by what it no
          longer bothered to count as valuable.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Kings 10:28 and 29</h3>
        <VerseQuote
          text="And Solomon had horses brought out of Egypt, and linen yarn: the king's merchants received the linen yarn at a price. And a chariot came up and went out of Egypt for six hundred shekels of silver, and an horse for an hundred and fifty: and so for all the kings of the Hittites, and for the kings of Syria, did they bring them out by their means."
          reference="1 Kings 10:28 and 29"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The last verse of a chapter about wealth quietly points back to the nation Israel had
          been rescued from, setting up a warning the next chapter spells out in full.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Kings 10
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 1 Kings 10?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The queen of Sheba visits Solomon to test his wisdom with hard questions, is overwhelmed
          by what she sees, and blesses the LORD for making him king. The chapter then lists
          Solomon&apos;s annual gold income, his gold shields and ivory throne, a trading navy, and
          the chariots, horsemen, and horses he gathered, some of them bought from Egypt.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was the queen of Sheba?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          She was the ruler of Sheba, a wealthy trading kingdom, who traveled to Jerusalem after
          hearing that Solomon&apos;s fame was tied to the name of the LORD. The text never gives
          her a personal name, only her title and her reason for coming.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Where was Sheba located?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Most scholars place Sheba in what is now Yemen, on the southern tip of the Arabian
          peninsula. A smaller number argue for a location in the Horn of Africa. The Bible itself
          does not settle the question.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What were the hard questions the queen of Sheba asked Solomon?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          1 Kings 10:1 to 3 never records the actual questions, only that Solomon answered every
          one of them and that nothing was hidden from her. The chapter cares more about her
          response to the answers than the content of the questions themselves.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How much gold did Solomon receive in a year?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Six hundred sixty six talents a year, according to 1 Kings 10:14, drawn from merchants,
          spice traders, the kings of Arabia, and the governors of his own territory, on top of
          anything his trading ships brought in separately.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Does the number 666 in 1 Kings 10:14 relate to 666 in Revelation?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No established connection exists between the two. 1 Kings 10:14 is a historical income
          figure for an ancient king, written centuries before Revelation. The shared number is a
          coincidence, not a hidden link between the two passages.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was Solomon&apos;s ivory throne like?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It was made of ivory overlaid with gold, had six steps, and was flanked by fourteen
          carved lions, two beside the armrests and twelve lining the steps. 1 Kings 10:20 says
          nothing like it existed in any other kingdom.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Solomon break God&apos;s law by multiplying gold and horses?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Deuteronomy 17:16 and 17 told Israel&apos;s king not to multiply horses from Egypt, or
          silver and gold. 1 Kings 10 records Solomon doing exactly both. The chapter does not
          label it sin outright, but the law already on the books makes the pattern hard to miss.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What were almug trees?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          A type of fragrant wood brought back from Ophir by Hiram&apos;s navy, used for temple and
          palace pillars and for musical instruments. 1 Kings 10:12 says nothing like it had been
          seen before or has been seen since.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does 1 Kings 10 connect to Jesus?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jesus later pointed back to this exact visit, calling her the queen of the south who came
          from the uttermost parts of the earth to hear Solomon&apos;s wisdom, and warned that she
          would stand in judgment against people who refused to listen to someone far greater than
          Solomon standing in front of them.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Kings 10 reads like a victory lap, and in every measurable way it is one.</p>
          <p>
            📌 <strong>A skeptic who travels far enough to test the real thing usually finds more
            than she expected.</strong> The queen of Sheba came with hard questions and left
            blessing the LORD by name, a response Solomon could not have manufactured on his own.
          </p>
          <p>
            📌 <strong>Wealth this large does not automatically mean obedience this large.</strong>{" "}
            The same chapter that lists an ivory throne and a navy of Tharshish ends on horses
            bought out of Egypt, the exact thing the king&apos;s own law had warned against, with
            multiplied wives waiting in the very next verse of the very next chapter.
          </p>
          <p>
            📌 <strong>What you are given is never the same test as what you keep multiplying.</strong>{" "}
            Solomon was given wisdom, a temple, and a throne no other kingdom could match. What
            undoes a king, and what the rest of his story will show undoing this one, is not the
            gift but what he decides to keep stacking on top of it.
          </p>
          <p>Here is where that leaves you today.</p>
          <p>
            Take an honest look at whatever you have been multiplying lately, and ask whether it is
            building your trust in God or quietly replacing it.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
