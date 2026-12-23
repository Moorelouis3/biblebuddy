import Link from "next/link";
import BlogPostShell from "@/components/blog/BlogPostShell";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("who-was-king-david", {
  title: "Who Was King David? The Man After God's Own Heart",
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

export default function WhoWasKingDavidPage() {
  return (
    <BlogPostShell
      slug="who-was-king-david"
      title={<>📖 Who Was King David? The Man After God&apos;s Own Heart</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Nobody thought to call him in from the field.</p>
            <p>
              A prophet was standing in his own house, looking for the next king of Israel, and his
              father did not even think his youngest son was worth bringing inside.
            </p>
            <p>Maybe you know what that feels like.</p>
            <p>Passed over. Counted out. The one nobody puts first on the list.</p>
            <p>
              📌 <strong>That is exactly where King David&apos;s story starts, and it is exactly
              where yours might feel stuck right now.</strong>
            </p>
            <p>
              David is the most written about person in the Old Testament. Shepherd, giant killer,
              fugitive, king, worshiper, adulterer, murderer, grieving father. All one man.
            </p>
            <p>
              And here is the question this article has to answer honestly: how does God call a man
              who did what David did &quot;a man after his own heart&quot;?
            </p>
            <p>
              This is his full story, from the sheep pen to his deathbed, straight from the text, with
              nothing softened and nothing skipped.
            </p>
            <p>
              You will meet the boy nobody called in, the shepherd who stood down a giant, the
              fugitive who refused to take a shortcut, the king who took what was not his, and the
              father who wept for a son who had tried to kill him.
            </p>
            <p>Let&apos;s look at who he really was.</p>
          </div>
        </>
      }
    >
      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🕰️ Who King David Was</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David was the youngest son of Jesse, a farmer from Bethlehem in the tribe of Judah.</p>
          <p>He spent his early years keeping his father&apos;s sheep in the hills around the town.</p>
          <p>
            📌 His story runs from <strong>1 Samuel 16</strong> all the way to <strong>1 Kings
            2</strong>, more space than any other person in the Old Testament gets.
          </p>
          <p>He became the second king of Israel, reigning roughly forty years, around 1010 to 970 BC.</p>
          <p>He reigned about seven and a half years over just the tribe of Judah before the rest of Israel accepted him as king over the whole nation.</p>
          <p>
            He wrote dozens of the psalms, built the kingdom&apos;s capital at Jerusalem, and is the
            ancestor through whom God promised a king would reign forever.
          </p>
          <p>His closest friend was Jonathan, Saul&apos;s own son, who loved David even while his father hunted him, a friendship that cost Jonathan any claim to his father&apos;s throne.</p>
          <p>
            💡 Keep this in view as you read: Scripture never hides his worst moment to protect his
            reputation. It records both the triumph and the wreckage, because the point of his story
            was never that David was good enough. It was that God kept His word anyway.
          </p>
          <p>Now here is how it actually went.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 The Life of King David
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. The Shepherd Boy Nobody Called In
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            God sent the prophet Samuel to Bethlehem with a hard assignment: anoint the next king from
            Jesse&apos;s sons, because Saul had already been rejected.
          </p>
          <p>Jesse paraded seven sons in front of Samuel.</p>
          <p>Samuel looked at the oldest, Eliab, tall and impressive, and assumed that was the one.</p>
          <p>God said no.</p>
        </div>
        <VerseQuote
          text="But the LORD said unto Samuel, Look not on his countenance, or on the height of his stature; because I have refused him: for the LORD seeth not as man seeth; for man looketh on the outward appearance, but the LORD looketh on the heart."
          reference="1 Samuel 16:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Seven sons went by. None of them was chosen.</p>
          <p>Samuel finally asked Jesse if that was really all his sons.</p>
          <p>
            There was one more, Jesse said. The youngest. Out with the sheep. Nobody had bothered to
            send for him.
          </p>
          <p>
            📌 <strong>The future king of Israel was not even on the list his own father thought
            to bring inside.</strong>
          </p>
          <p>They sent for him anyway. Samuel anointed him on the spot, in front of his brothers.</p>
          <p>
            ❓ Think about the people God has passed over before, by the world&apos;s standards. He
            was already doing it to the one who would write half the Psalms.
          </p>
          <p>Nothing changed that day on the outside. David went back out with the sheep the next morning.</p>
          <p>💡 Being chosen by God and being recognized by people are two different timelines.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. One Stone, One Giant, One God</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Years later, David was still a shepherd, running food to his older brothers in Saul&apos;s
            army, when he heard a giant named Goliath shouting threats at the whole line of Israel.
          </p>
          <p>Nobody else would fight him. Forty days of taunting, and no one moved.</p>
          <p>David asked a simple question: who is this uncircumcised Philistine, that he should defy the armies of the living God?</p>
          <p>Saul tried to armor him up. The armor did not fit a shepherd. David set it aside.</p>
          <p>He walked out with a sling, five stones, and this:</p>
        </div>
        <VerseQuote
          text="Then said David to the Philistine, Thou comest to me with a sword, and with a spear, and with a shield: but I come to thee in the name of the LORD of hosts, the God of the armies of Israel, whom thou hast defied."
          reference="1 Samuel 17:45"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>David did not fight Goliath to prove himself. He fought him because God&apos;s
            name was on the line, and somebody had to say so out loud.</strong>
          </p>
          <p>One stone. One sling. One shot.</p>
        </div>
        <VerseQuote
          text="So David prevailed over the Philistine with a sling and with a stone, and smote the Philistine, and slew him; but there was no sword in the hand of David."
          reference="1 Samuel 17:50"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Notice what Scripture bothers to point out: no sword in David&apos;s hand.</p>
          <p>⚠️ Victory that day did not come from skill or weaponry. It came from the God David said he was fighting for.</p>
          <p>
            If fear has ever talked you out of standing up for something, you already understand the
            gap David closed that afternoon better than you think. Read{" "}
            <ArticleLink href="/blog/what-does-the-bible-say-about-fear">
              what the Bible says about fear
            </ArticleLink>{" "}
            and you will find the same God on both sides of it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Running From Saul, Refusing to Kill Him
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Goliath made David famous. Fame made Saul jealous. Within a few chapters, the king who
            once loved David was throwing a spear at him.
          </p>
          <p>David spent the next several years running. Caves, deserts, enemy territory, anywhere Saul&apos;s army was not.</p>
          <p>
            One person stayed loyal through all of it: Saul&apos;s own son Jonathan, who made a
            covenant with David and warned him every time his father&apos;s anger turned deadly,
            even though David&apos;s rise meant Jonathan would never be king himself.
          </p>
          <p>
            💡 David was not completely alone in the wilderness years. God gave him one faithful
            friend even in the middle of the hardest season of his life.
          </p>
          <p>Twice, Scripture records, David had a clean, private shot at killing the man hunting him.</p>
          <p>
            Once in a cave, where he crept close enough to cut a piece off Saul&apos;s robe and his
            own men whispered that this was the moment God had promised. David refused.
          </p>
        </div>
        <VerseQuote
          text="And he said unto his men, The LORD forbid that I should do this thing unto my master, the LORD's anointed, to stretch forth mine hand against him, seeing he is the anointed of the LORD."
          reference="1 Samuel 24:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The second time, David walked into Saul&apos;s own camp at night while every soldier slept, and his nephew Abishai begged to end it with one spear thrust.</p>
        </div>
        <VerseQuote
          text="And David said to Abishai, Destroy him not: for who can stretch forth his hand against the LORD's anointed, and be guiltless?"
          reference="1 Samuel 26:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>📌 <strong>Twice David had the power to end his own suffering by force, and twice he chose to wait on God instead.</strong></p>
          <p>⚠️ Remember that restraint. It makes what happens later with Bathsheba and Uriah so much harder to explain away.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. The Crown, the Ark, and God&apos;s Covenant
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Saul eventually died in battle. David was anointed king, first over Judah, then over all Israel, years after that first anointing in Bethlehem.</p>
          <p>He captured Jerusalem and made it his capital.</p>
          <p>
            He brought the ark of the covenant, Israel&apos;s most sacred object, into the city with
            worship so unguarded that he danced in the streets in front of everyone.
          </p>
        </div>
        <VerseQuote
          text="And David danced before the LORD with all his might; and David was girded with a linen ephod."
          reference="2 Samuel 6:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Then came the promise that outgrows everything else in his life. David wanted to build God a house, a temple. God turned it around.</p>
        </div>
        <VerseQuote
          text="And thine house and thy kingdom shall be established for ever before thee: thy throne shall be established for ever."
          reference="2 Samuel 7:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>📌 <strong>David offered God a building. God answered with an everlasting throne.</strong></p>
          <p>
            That covenant is the reason his son{" "}
            <ArticleLink href="/blog/who-was-king-solomon">King Solomon</ArticleLink> inherited the
            kingdom, and the reason the New Testament will not stop mentioning David&apos;s name
            centuries later.
          </p>
          <p>At this point David had everything. And that is exactly where the fall begins.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Bathsheba and Uriah: The Sin Scripture Does Not Soften
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>It is springtime, the season kings go to war. David stays home.</p>
          <p>From his rooftop he sees a woman bathing.</p>
        </div>
        <VerseQuote
          text="And it came to pass in an eveningtide, that David arose from off his bed, and walked upon the roof of the king's house: and from the roof he saw a woman washing herself; and the woman was very beautiful to look upon."
          reference="2 Samuel 11:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>He finds out her name is Bathsheba, and that she is married to Uriah, one of his own soldiers, away fighting David&apos;s war.</p>
          <p>He sends for her anyway.</p>
        </div>
        <VerseQuote
          text="And David sent messengers, and took her; and she came in unto him, and he lay with her; for she was purified from her uncleanness: and she returned unto her house."
          reference="2 Samuel 11:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>The text does not call this a love story. It is a king using his power to
            take another man&apos;s wife.</strong> Scripture lays the weight of it on David, the one
            with the authority to send for her in the first place.
          </p>
          <p>She becomes pregnant. David tries to cover it up, first by bringing Uriah home from the battlefield hoping he will sleep with his own wife.</p>
          <p>Uriah will not. He sleeps at the door of the palace instead, saying he cannot enjoy comfort while his fellow soldiers are camped in open fields. A man David was actively betraying, behaving with more integrity than the king.</p>
          <p>So David writes a letter, and sends it by Uriah&apos;s own hand, to the commander of the army.</p>
        </div>
        <VerseQuote
          text="And he wrote in the letter, saying, Set ye Uriah in the forefront of the hottest battle, and retire ye from him, that he may be smitten, and die."
          reference="2 Samuel 11:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Uriah dies exactly as ordered. David marries Bathsheba once the mourning period ends.</p>
          <p>One sentence closes the chapter, and it is the only verdict that matters:</p>
        </div>
        <VerseQuote
          text="And when the mourning was past, David sent and fetched her to his house, and she became his wife, and bare him a son. But the thing that David had done displeased the LORD."
          reference="2 Samuel 11:27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>📌 <strong>Adultery, deception, and a murder arranged by letter, from the same man who twice refused to lift a hand against his own enemy.</strong></p>
          <p>
            ⚠️ Nobody falls this far in a single step. He let his eyes linger, then his feet stay
            home, then his power do what his conscience should have stopped. The fall is usually
            slower than the headline.
          </p>
          <p>If you want to read the rest of what happened to Bathsheba herself, in her own right, her story is told in full at <ArticleLink href="/blog/who-was-bathsheba">Who Was Bathsheba in the Bible</ArticleLink>.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. &quot;Thou Art the Man&quot;
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>For about a year, nothing happens on the outside. David says nothing. The baby is born. Life goes on.</p>
          <p>Then God sends the prophet Nathan with a story about a rich man who steals a poor man&apos;s only lamb.</p>
          <p>David, still not seeing himself in it, is furious and declares the rich man deserves to die.</p>
          <p>Nathan&apos;s answer is four words that undo everything.</p>
        </div>
        <VerseQuote
          text="And Nathan said to David, Thou art the man. Thus saith the LORD God of Israel, I anointed thee king over Israel, and I delivered thee out of the hand of Saul;"
          reference="2 Samuel 12:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Nathan does not stop there. He names the exact crimes.</p>
        </div>
        <VerseQuote
          text="Wherefore hast thou despised the commandment of the LORD, to do evil in his sight? thou hast killed Uriah the Hittite with the sword, and hast taken his wife to be thy wife, and hast slain him with the sword of the children of Ammon."
          reference="2 Samuel 12:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Here is where David&apos;s story turns from a warning into the reason he is still called a man after God&apos;s own heart.</p>
          <p>He does not argue. He does not blame Bathsheba. He does not point to his crown or his record. Six words.</p>
        </div>
        <VerseQuote
          text="And David said unto Nathan, I have sinned against the LORD. And Nathan said unto David, The LORD also hath put away thy sin; thou shalt not die."
          reference="2 Samuel 12:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Saul made excuses when he was confronted. David confessed the moment he was
            confronted.</strong> That contrast is the whole difference between the two kings, and it
            is why one lost the kingdom and the other kept the promise.
          </p>
          <p>
            This is the moment David wrote Psalm 51, a prayer honest enough that we still pray it
            today. He asked God for the thing he could not earn back himself.
          </p>
        </div>
        <VerseQuote
          text="Create in me a clean heart, O God; and renew a right spirit within me."
          reference="Psalm 51:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 If guilt has ever made you want to manage your image instead of telling God the truth,
            David&apos;s confession is the better way out. <ArticleLink href="/blog/what-is-repentance">
            What repentance actually is
            </ArticleLink> starts exactly where David started: not with fixing the damage, but with
            telling God the truth about it.
          </p>
          <p>And if you have ever wondered whether what you have done is past what God forgives, read{" "}
          <ArticleLink href="/blog/can-god-forgive-what-ive-done">
            can God forgive what I&apos;ve done
          </ArticleLink>. David&apos;s answer is still yes.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. The Consequences That Still Followed Him Home
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Forgiveness did not erase what the sin had already set in motion. Nathan told David
            plainly that the baby born to Bathsheba would die, and within days he did.
          </p>
          <p>David fasted and prayed for the child for seven days, then got up, washed, and worshiped once the child was gone, confusing everyone around him.</p>
          <p>⚠️ Being forgiven and being spared the consequences are not the same thing. David learned that the hard way, and so will we.</p>
          <p>
            It did not stop there. Nathan had also warned that the sword would never leave David&apos;s
            house. His son Amnon violated his own half sister. His son Absalom murdered Amnon for it,
            then turned the kingdom against his own father.
          </p>
          <p>
            Absalom spent years quietly winning people over at the city gate before he ever raised an
            army.
          </p>
        </div>
        <VerseQuote
          text="And on this manner did Absalom to all Israel that came to the king for judgment: so Absalom stole the hearts of the men of Israel."
          reference="2 Samuel 15:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>David had to flee his own capital, the same city he once danced into, this time running from his own son&apos;s rebellion.</p>
          <p>Absalom was killed in the battle that followed, and when David heard, the king who once refused to kill Saul could not stop grieving the son who had tried to kill him.</p>
        </div>
        <VerseQuote
          text="And the king was much moved, and went up to the chamber over the gate, and wept: and as he went, thus he said, O my son Absalom, my son, my son Absalom! would God I had died for thee, O Absalom, my son, my son!"
          reference="2 Samuel 18:33"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>One private sin, kept secret for a year, unfolded into rape, murder, and
            civil war inside his own household.</strong> That is not God punishing David twice for
            the same sin. It is simply what sin actually plants, even sin that has already been
            forgiven.
          </p>
          <p>
            David lived to be an old man. His last recorded words to Solomon before he died were a
            charge to be strong and to keep walking with God, the same instruction he had been given
            as a young man on that hillside in Bethlehem.
          </p>
        </div>
        <VerseQuote
          text="I go the way of all the earth: be thou strong therefore, and shew thyself a man;"
          reference="1 Kings 2:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            And a thousand years later, Matthew opens the New Testament with a sentence that would
            have meant nothing without David&apos;s whole complicated story behind it.
          </p>
        </div>
        <VerseQuote
          text="The book of the generation of Jesus Christ, the son of David, the son of Abraham."
          reference="Matthew 1:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>💡 Jesus is not called the son of Solomon, or the son of the ark, or the son of the covenant. He is called the son of David, by name, in the very first line.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          💡 Lessons From King David&apos;s Life
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. God sees what people pass over</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David&apos;s own father did not think to bring him inside the house.</p>
          <p>God had already chosen him in the field.</p>
          <p>Nobody applauded that decision. It happened quietly, with sheep still waiting for him outside.</p>
          <p>❓ Where do you feel passed over right now, that God may already be watching closely?</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Courage comes from who you fight for</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David did not walk toward Goliath because he was fearless.</p>
          <p>He walked toward him because God&apos;s name was being mocked, and that mattered more than his own safety.</p>
          <p>💡 Fight the battles that are actually about God&apos;s name, not just your own pride.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Restraint when you have power is its own kind of faith</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Twice David could have ended his suffering with one strike against Saul.</p>
          <p>Twice he trusted God with the timing instead of taking it into his own hands.</p>
          <p>⚠️ The same man forgot that lesson completely when it came to Bathsheba. Having the principle once does not mean you will not need it again.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Confession, not image management, is what restores you</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David had a crown, an army, and every reason to control the story.</p>
          <p>He confessed instead of covering, the moment Nathan named it.</p>
          <p>He could have had Nathan silenced. He had already proven he was willing to arrange a death to protect himself.</p>
          <p>📌 That single choice is the difference between David and Saul, and it is still the difference today.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Forgiven sin can still leave consequences</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>God put away David&apos;s sin. The child still died. The sword still did not leave his house.</p>
          <p>Grace covers your guilt before God. It does not always undo what you already set moving.</p>
          <p>David spent the rest of his reign dealing with a fractured family, and he never once blamed God for it.</p>
          <p>✅ That is not a reason for despair. It is a reason to take sin seriously before it has the chance to plant anything.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Key Verses From King David&apos;s Story
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Samuel 16:7</h3>
        <VerseQuote
          text="But the LORD said unto Samuel, Look not on his countenance, or on the height of his stature; because I have refused him: for the LORD seeth not as man seeth; for man looketh on the outward appearance, but the LORD looketh on the heart."
          reference="1 Samuel 16:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The verse that explains why an overlooked shepherd ended up anointed king.</p>
          <p>Samuel had already assumed the oldest, tallest brother was the obvious choice, the same way most people would have guessed.</p>
          <p>God stopped him before he could finish that assumption.</p>
          <p>💡 People rank you by what shows. God never has.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Samuel 17:45</h3>
        <VerseQuote
          text="Then said David to the Philistine, Thou comest to me with a sword, and with a spear, and with a shield: but I come to thee in the name of the LORD of hosts, the God of the armies of Israel, whom thou hast defied."
          reference="1 Samuel 17:45"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Goliath brought weapons. David brought a name.</p>
          <p>Every other soldier in Israel&apos;s army measured the fight by the size of the giant.</p>
          <p>David measured it by the size of the God he was speaking for.</p>
          <p>📌 Whatever giant you are facing, the question is still whose name you are standing on.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Samuel 7:16</h3>
        <VerseQuote
          text="And thine house and thy kingdom shall be established for ever before thee: thy throne shall be established for ever."
          reference="2 Samuel 7:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>David offered God a building. God answered with a throne that never ends.</p>
          <p>David wanted to build God a house out of gratitude for everything he had already been given.</p>
          <p>God turned the offer around and promised to build David a house instead, a dynasty that would outlast every stone temple ever built.</p>
          <p>💡 God&apos;s promises usually outgrow what we ask Him for.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Samuel 12:7</h3>
        <VerseQuote
          text="And Nathan said to David, Thou art the man. Thus saith the LORD God of Israel, I anointed thee king over Israel, and I delivered thee out of the hand of Saul;"
          reference="2 Samuel 12:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Four words that end a year of silence.</p>
          <p>Nathan did not storm in accusing David outright. He told a story first, and let David condemn the sin before he realized whose sin it was.</p>
          <p>Then he said it plainly, with no room left to misunderstand.</p>
          <p>⚠️ Sin hidden long enough starts to feel normal. It is never actually hidden from God.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Psalm 51:10</h3>
        <VerseQuote
          text="Create in me a clean heart, O God; and renew a right spirit within me."
          reference="Psalm 51:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>David did not ask God to help him do better. He asked for a new heart entirely.</p>
          <p>He had already tried managing the damage himself for nearly a year, and it had only made things worse.</p>
          <p>By the time he wrote this psalm, he knew the problem was not just what he had done. It was what he was.</p>
          <p>📌 Real repentance asks for more than a cleanup. It asks for a change.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About King David
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was King David a real historical person?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. His life is recorded across 1 Samuel, 2 Samuel, 1 Kings, and 1 Chronicles, and an
          inscription discovered at Tel Dan in 1993 refers to the &quot;House of David,&quot; giving
          archaeological evidence for his dynasty outside the Bible itself. The biblical account
          treats him as a datable king, not a legend. His reign is placed by most scholars in the
          tenth century BC, and the detail packed into his story, political failures included, reads
          like real history rather than a flattering myth a kingdom would invent about its own founder.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does God call David &quot;a man after his own heart&quot; when he sinned so badly?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          That phrase was spoken in 1 Samuel 13:14, before Bathsheba ever happened, in contrast to
          Saul&apos;s disobedience. It was never a claim that David was sinless. It describes a heart
          that, when confronted with sin, turned back to God honestly instead of making excuses. The
          same contrast is repeated in Acts 13:22, where Paul says God &quot;found David... a man
          after mine own heart, which shall fulfil all my will.&quot; Saul kept the form of obedience
          while quietly disobeying God&apos;s actual instructions, and when confronted he blamed the
          people around him. David, faced with a far worse sin, did the opposite: he owned it fully
          the moment Nathan named it, with no one else to blame.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How did David become king?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Samuel anointed him privately as a teenager in 1 Samuel 16, years before he ever sat on a
          throne. After killing Goliath and years of fleeing from a jealous King Saul, David was
          crowned king over Judah following Saul&apos;s death, then king over all Israel seven years
          later once the other tribes accepted him. There was no coup and no battle for the crown
          itself. He simply waited out the years between the anointing and the throne, trusting God
          with the timing rather than forcing the outcome himself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What did David do to Bathsheba and Uriah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David saw Bathsheba bathing, sent for her while her husband Uriah was away at war, and got
          her pregnant. When his cover up attempts failed, he arranged for Uriah to be placed in the
          heaviest fighting and then abandoned, so he would be killed. He then married Bathsheba.
          Scripture states plainly that &quot;the thing that David had done displeased the
          LORD&quot; (2 Samuel 11:27).
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did God forgive David for murder?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. When the prophet Nathan confronted him, David confessed immediately, and Nathan told
          him &quot;the LORD also hath put away thy sin; thou shalt not die&quot; (2 Samuel 12:13).
          Forgiveness did not cancel every consequence of what he had done, but it was real and it
          was immediate.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What happened to the child born from David and Bathsheba?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Nathan told David the child would die as a consequence of the sin. David fasted and prayed
          for seven days while the baby was sick, and the child died on the seventh day. David and
          Bathsheba later had another son together, Solomon, who became king after David.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why didn&apos;t David kill Saul when he had the chance?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David had two clear opportunities to kill Saul while Saul was actively hunting him, once in
          a cave and once in Saul&apos;s own camp. Both times David refused, saying he would not
          raise his hand against &quot;the LORD&apos;s anointed&quot; (1 Samuel 24:6, 26:9). He chose
          to let God remove Saul in God&apos;s own timing rather than take the crown by force.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How is David connected to Jesus?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          God promised David in 2 Samuel 7 that his throne would be established forever. Matthew
          opens the New Testament by calling Jesus &quot;the son of David&quot; (Matthew 1:1), and
          Jesus is repeatedly identified throughout the Gospels as the long promised &quot;Son of
          David&quot; who fulfills that covenant. Crowds in the Gospels call out to Him by that exact
          title, and both Matthew and Luke trace His genealogy back through David by name, tying the
          covenant made a thousand years earlier directly to the child born in David&apos;s own town
          of Bethlehem.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How many psalms did David write?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David is named as the author in the headings of 73 of the 150 psalms, including Psalm 51,
          which he wrote after Nathan confronted him. Many other psalms are unattributed and may also
          be his, but Scripture only credits him by name with those 73. His psalms cover the full
          range of his life, raw fear while running from Saul, celebration when the ark came home,
          and the broken honesty of Psalm 51, which is part of why they still speak to people in
          every kind of season today.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          What can we learn from David&apos;s failures today?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          That no amount of past faithfulness makes you safe from a sudden fall, that confession the
          moment you are confronted matters more than how far you have fallen, and that forgiveness is
          real even when the consequences of sin are not erased. His story holds both truths without
          flinching from either one. It also shows that the fall usually starts somewhere small and
          private, long before it ever becomes the thing everyone can see, so the moment to deal with
          it honestly is always earlier than you think.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David&apos;s story will not let you pick only the part you like.</p>
          <p>You cannot have the shepherd who faced Goliath without also facing the king who had Uriah killed.</p>
          <p>And you cannot have the king who had Uriah killed without also facing the man who said six honest words to Nathan: I have sinned against the LORD.</p>
          <p>
            📌 <strong>That is the whole point of his story. Not that David deserved the title man
            after God&apos;s own heart. That God kept covenant with him anyway, all the way down to
            a manger in Bethlehem a thousand years later.</strong>
          </p>
          <p>❓ Maybe you have already failed in a way you think disqualifies you.</p>
          <p>David&apos;s psalm after his worst sin was not an excuse. It was a prayer. And God answered it.</p>
          <p>Notice what God did not do. He did not pretend the sin never happened, and He did not throw the man away either.</p>
          <p>He kept the covenant, carried the consequences alongside David, and still wrote David&apos;s name into the line that leads to Christ.</p>
          <p>That door is still open to you right now, whatever it is you have been carrying alone.</p>
          <p>There is room for you.</p>
          <p>Start studying by clicking the button below. 👇</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
