import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-samuel-23-explained", {
  title: "2 Samuel 23 Explained: David's Last Words and His Mighty Men",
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

export default function TwoSamuelTwentyThreeExplainedPage() {
  return (
    <BlogPostShell
      slug="2-samuel-23-explained"
      title={<>📖 2 Samuel 23 Explained: David&apos;s Last Words and His Mighty Men</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Thirty seven names fill the back half of this chapter, and you will not recognize most of them.</p>
            <p>That is the point.</p>
            <p>
              <strong>2 Samuel 23 explained</strong> falls into two halves that barely look related. The
              first seven verses are called &quot;the last words of David,&quot; a short, difficult poem
              about a king who rules like sunrise and a covenant that does not depend on his own house
              getting everything right. The second half drops the poetry completely and reads like a roll
              call, one mighty man after another, three who did something close to impossible and thirty
              more who stood behind them, ending on a name you have already heard in a story that had
              nothing to do with heroism.
            </p>
            <p>Maybe you have done something hard for someone who never once said your name out loud for it.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ What does it mean to call this David&apos;s &quot;last words,&quot; when he keeps speaking after this chapter?</li>
            <li>❓ Why wouldn&apos;t David drink water three of his men nearly died getting for him?</li>
            <li>❓ Who were &quot;the three,&quot; and how were they different from &quot;the thirty&quot;?</li>
            <li>❓ And why does Uriah the Hittite&apos;s name show up on this list at all?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter spends seven verses on a king&apos;s final testimony, and thirty
              two verses on the men who made his reign possible and mostly got one line each.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: David&apos;s last words, the
              covenant that outlasts his failures, the three who broke every rule of survival, the water
              poured out instead of drunk, two more men honored just below the top three, and the full
              roster of the thirty, name by name.
            </p>
            <p>Read the names slowly near the end. Most of this book forgets men like these. This chapter refuses to.</p>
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
            <ArticleLink href="/blog/2-samuel-22-explained">2 Samuel 22</ArticleLink> closed David&apos;s
            long song of deliverance on a promise bigger than his own lifetime, mercy to his anointed
            and to his seed for evermore. That song looked back over decades of being hunted, first by
            Saul and then by enemy after enemy, and praised God for rescuing him through every one of
            them.
          </p>
          <p>
            2 Samuel 23 opens in a completely different register. Instead of a song sung to God, verses 1
            to 7 read like a formal testimony about David&apos;s kingship, spoken almost in the third
            person. Then, with no transition at all, the chapter changes shape entirely and spends the
            rest of its length naming the men who actually fought beside him.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Samuel 23 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. David&apos;s Last Words, and Why That Title Is Bigger Than It Sounds (verses 1 to 3)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with a formal heading, almost like a signature at the bottom of a letter.</p>
        </div>
        <VerseQuote
          text="Now these be the last words of David. David the son of Jesse said, and the man who was raised up on high, the anointed of the God of Jacob, and the sweet psalmist of Israel, said,"
          reference="2 Samuel 23:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>&quot;Last words&quot; here does not mean David never speaks again.</strong> He still
            gives instructions about the temple, about Solomon, and about several old scores from his
            years at <ArticleLink href="/blog/1-samuel-22-explained">the cave of Adullam</ArticleLink> all
            the way through his dying charge in 1 Kings 2. This heading marks a formal, final testimony,
            the same kind of label Scripture attaches to Jacob&apos;s blessing over his sons and to
            Moses&apos; song before Israel entered the land. It is a title for a type of speech, not a
            claim that no words followed it.
          </p>
          <p>Notice how David names himself before the actual testimony even begins.</p>
          <p>
            📌 <strong>Son of Jesse, raised up on high, anointed, the sweet psalmist of
            Israel.</strong> Four identities stacked in one sentence, the shepherd&apos;s son and the
            anointed king and the songwriter, all claimed at once before a single word of the testimony
            itself.
          </p>
        </div>
        <VerseQuote
          text="The Spirit of the LORD spake by me, and his word was in my tongue."
          reference="2 Samuel 23:2"
        />
        <VerseQuote
          text="The God of Israel said, the Rock of Israel spake to me, He that ruleth over men must be just, ruling in the fear of God."
          reference="2 Samuel 23:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 David claims these are not his own political opinions about kingship. He states plainly
            that the Spirit spoke through him, and the content is a single, simple standard: a king must
            rule justly, in the fear of God. After a reign that included murder, adultery, and two civil
            wars, David is stating the standard he was supposed to meet, not claiming he always met it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. A King Like Morning Light, and a Covenant Not Built on a Perfect House (verses 4 and 5)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Verse 4 pictures what that kind of rule looks like, and it borrows entirely from nature.</p>
        </div>
        <VerseQuote
          text="And he shall be as the light of the morning, when the sun riseth, even a morning without clouds; as the tender grass springing out of the earth by clear shining after rain."
          reference="2 Samuel 23:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            A just king is compared to a clear sunrise and fresh grass after rain, growth and light with
            nothing blocking either one. It is the picture of a reign where nothing gets in the way of the
            good it is supposed to produce.
          </p>
          <p>Then verse 5 turns, and the Hebrew behind it is some of the hardest in the whole book to render.</p>
        </div>
        <VerseQuote
          text="Although my house be not so with God; yet he hath made with me an everlasting covenant, ordered in all things, and sure: for this is all my salvation, and all my desire, although he make it not to grow."
          reference="2 Samuel 23:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ The King James reads this as David admitting his own house falls short of the sunrise
            picture, and resting on the covenant anyway. The same Hebrew clause can also carry the sense of
            a confident question, closer to asking whether his house is not indeed secure with God. Either
            reading lands on the same ground: whatever David&apos;s own household actually looked like,
            after years of division inside his own family, the covenant God made with him did not depend
            on his house earning it first.
          </p>
          <p>
            📌 <strong>The promise holds the man up. The man does not hold up the promise.</strong> That
            order matters for anyone who has watched their own life fall well short of sunrise and still
            wondered whether God keeps His word anyway.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Thorns Fit Only for Burning (verses 6 and 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The testimony closes with a short, violent image aimed at anyone who rules the other way.</p>
        </div>
        <VerseQuote
          text="But the sons of Belial shall be all of them as thorns thrust away, because they cannot be taken with hands:"
          reference="2 Samuel 23:6"
        />
        <VerseQuote
          text="But the man that shall touch them must be fenced with iron and the staff of a spear; and they shall be utterly burned with fire in the same place."
          reference="2 Samuel 23:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Belial</strong> means worthless, and &quot;sons of Belial&quot; is Scripture&apos;s
            label for wicked, useless men. Thorns cannot be gathered bare handed without getting cut, so
            the picture is of men who cannot be dealt with gently. Anyone who touches them has to come
            armored, and the only real end for them is fire.
          </p>
          <p>💡 David&apos;s testimony ends where it began, on the gap between just rule and worthless rule. Seven verses, and the poetry simply stops.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Three Men Who Stood When an Army Ran (verses 8 to 12)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Verse 8 announces the shift from testimony to roll call with one plain sentence.</p>
        </div>
        <VerseQuote
          text="These be the names of the mighty men whom David had: The Tachmonite that sat in the seat, chief among the captains; the same was Adino the Eznite: he lift up his spear against eight hundred, whom he slew at one time."
          reference="2 Samuel 23:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            One man, eight hundred enemies, in a single engagement. The text states it as plainly as
            David&apos;s own fight with <ArticleLink href="/blog/1-samuel-17-explained">Goliath</ArticleLink>{" "}
            was once told, with no extra embellishment added to make the number land harder.
          </p>
        </div>
        <VerseQuote
          text="And after him was Eleazar the son of Dodo the Ahohite, one of the three mighty men with David, when they defied the Philistines that were there gathered together to battle, and the men of Israel were gone away: He arose, and smote the Philistines until his hand was weary, and his hand clave unto the sword: and the LORD wrought a great victory that day; and the people returned after him only to spoil."
          reference="2 Samuel 23:9 and 10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;The men of Israel were gone away.&quot;</strong> Eleazar did not fight
            alongside an army that broke under pressure. He fought after the army had already run, alone,
            until his hand would not let go of the sword.
          </p>
        </div>
        <VerseQuote
          text="And after him was Shammah the son of Agee the Hararite. And the Philistines were gathered together into a troop, where was a piece of ground full of lentiles: and the people fled from the Philistines. But he stood in the midst of the ground, and defended it, and slew the Philistines: and the LORD wrought a great victory."
          reference="2 Samuel 23:11 and 12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ A field of lentiles is an odd thing to die defending. Shammah was not holding a fortress or a
            city gate. He stood in the middle of a food crop while everyone around him ran, the same kind
            of single stand made against{" "}
            <ArticleLink href="/blog/2-samuel-21-explained">the Philistine giants of Gath</ArticleLink>{" "}
            just two chapters earlier, and the text credits the victory to the LORD, not to Shammah&apos;s
            own strength.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The Water David Would Not Drink (verses 13 to 17)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>This episode is the most quoted part of the chapter, and it earns it.</p>
        </div>
        <VerseQuote
          text="And three of the thirty chief went down, and came to David in the harvest time unto the cave of Adullam: and the troop of the Philistines pitched in the valley of Rephaim."
          reference="2 Samuel 23:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The cave of Adullam is where this same group of men first gathered years earlier, while David
            was still a fugitive. By this point it is a staging ground against an occupying army, not a
            hideout for a man on the run.
          </p>
        </div>
        <VerseQuote
          text="And David longed, and said, Oh that one would give me drink of the water of the well of Bethlehem, which is by the gate!"
          reference="2 Samuel 23:15"
        />
        <VerseQuote
          text="And the three mighty men brake through the host of the Philistines, and drew water out of the well of Bethlehem, that was by the gate, and took it, and brought it to David: nevertheless he would not drink thereof, but poured it out unto the LORD."
          reference="2 Samuel 23:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            David says one offhand sentence about missing home, and three men hear it as worth risking
            their lives over. They break through an enemy camp for a cup of water from his own hometown
            well. Then David refuses to drink it.
          </p>
        </div>
        <VerseQuote
          text="And he said, Be it far from me, O LORD, that I should do this: is not this the blood of the men that went in jeopardy of their lives? therefore he would not drink it. These things did these three mighty men."
          reference="2 Samuel 23:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>David treats the water as equal to blood, because it nearly cost blood to
            get.</strong> Pouring it out to the LORD instead of drinking it turns an ordinary cup of water
            into an offering, the only response David thinks is big enough for what it actually cost.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Honored Among the Thirty, but Never Among the Three (verses 18 to 23)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Two more men get full treatment before the list of names begins, and the text is careful about rank.</p>
        </div>
        <VerseQuote
          text="And Abishai, the brother of Joab, the son of Zeruiah, was chief among three. And he lifted up his spear against three hundred, and slew them, and had the name among three."
          reference="2 Samuel 23:18"
        />
        <VerseQuote
          text="Was he not most honourable of three? therefore he was their captain: howbeit he attained not unto the first three."
          reference="2 Samuel 23:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Abishai kills three hundred men and still only ranks as captain of a second tier, not one of
            the three named in verses 8 to 12. The chapter is tracking a real hierarchy, not handing out
            praise evenly.
          </p>
        </div>
        <VerseQuote
          text="And Benaiah the son of Jehoiada, the son of a valiant man, of Kabzeel, who had done many acts, he slew two lionlike men of Moab: he went down also and slew a lion in the midst of a pit in time of snow: And he slew an Egyptian, a goodly man: and the Egyptian had a spear in his hand; but he went down to him with a staff, and plucked the spear out of the Egyptian's hand, and slew him with his own spear."
          reference="2 Samuel 23:20 and 21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Benaiah fights a lion alone in a pit, in snow, the kind of footing that makes a fair fight
            nearly impossible, then disarms a trained soldier with nothing but a walking staff. He later
            becomes commander of David&apos;s whole army under Solomon, and this chapter is the record of
            exactly why that trust was earned.
          </p>
        </div>
        <VerseQuote
          text="He was more honourable than the thirty, but he attained not to the first three. And David set him over his guard."
          reference="2 Samuel 23:23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Three clear ranks sit inside this one chapter: the three, a tier just below them
            holding Abishai and Benaiah, and the thirty.</strong> Even in a list meant to honor everyone
            named in it, exact rank still matters enough to state plainly.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. The Thirty, Named One by One, Including a Name You Already Know (verses 24 to 39)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes with the longest unbroken list of names in 2 Samuel, one more man after another with barely a detail attached to most of them.</p>
        </div>
        <VerseQuote
          text="Ira an Ithrite, Gareb an Ithrite, Uriah the Hittite: thirty and seven in all."
          reference="2 Samuel 23:38 and 39"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The very last name on the list is Uriah the Hittite.</strong> This is the same Uriah
            David had killed in{" "}
            <ArticleLink href="/blog/2-samuel-11-explained">the Bathsheba affair</ArticleLink>, listed here
            among the men who fought and risked everything for David&apos;s kingdom. The text does not
            explain the name away or leave it out to spare David. It simply records that Uriah the Hittite
            belonged among the thirty, the same as every other man on this page.
          </p>
          <p>
            ⚠️ Count every individual name across the whole chapter, from the first of the three to the
            last of the thirty, and the total comes to thirty six, not the thirty seven verse 39 states.
            The roster plainly shifted over the years David reigned, men died and were replaced, and
            &quot;the thirty&quot; worked more like the title of an elite company than a headcount that
            stayed fixed at exactly thirty seven living men at any one moment.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Samuel 23 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>What does &quot;my house be not so with God&quot; actually mean in verse 5?</strong>{" "}
            What the text says: the King James renders David&apos;s statement as an admission, his house
            not matching the sunrise picture of a just reign, resting on the covenant anyway. How this is
            read: the underlying Hebrew clause is genuinely difficult, and some readers take the same words
            as a confident question affirming that his house is secure with God rather than a confession
            that it falls short. Both readings land on the same conclusion about the covenant itself: it
            never depended on David&apos;s household getting everything right.
          </p>
          <p>
            <strong>Why does 1 Chronicles 11 record the first mighty man killing three hundred men, when
            2 Samuel 23:8 says eight hundred?</strong> What the text says: 2 Samuel 23:8 gives eight
            hundred for this feat, while the parallel account of the same man in 1 Chronicles 11:11 gives
            three hundred. How this is read: this is one of the clearest number differences between
            matching passages in Samuel and Chronicles, and most readers treat it as a copying difference
            that entered one of the two texts over the centuries of transmission, not as two separate
            events. Either number still describes one man doing something far beyond ordinary combat.
          </p>
          <p>
            <strong>Does listing Uriah the Hittite among David&apos;s mighty men excuse what David did to
            him?</strong> What the text says: 2 Samuel 23 states Uriah&apos;s name with no comment at all,
            the same brief treatment every other name on the list receives. How this is read: nearly every
            reader takes the silence as restraint, not excuse. 2 Samuel 11 already told the full, damning
            account of what David did to Uriah. This chapter is not revisiting that judgment. It is simply
            recording, plainly, that Uriah was one of David&apos;s own best men before David had him
            killed.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Samuel 23
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Samuel 23:3 and 4</h3>
        <VerseQuote
          text="The God of Israel said, the Rock of Israel spake to me, He that ruleth over men must be just, ruling in the fear of God. And he shall be as the light of the morning, when the sun riseth, even a morning without clouds; as the tender grass springing out of the earth by clear shining after rain."
          reference="2 Samuel 23:3 and 4"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The standard David states for every king who rules under God, pictured as sunrise with nothing
          left to block it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Samuel 23:5</h3>
        <VerseQuote
          text="Although my house be not so with God; yet he hath made with me an everlasting covenant, ordered in all things, and sure: for this is all my salvation, and all my desire, although he make it not to grow."
          reference="2 Samuel 23:5"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A covenant that holds regardless of how David&apos;s own household actually turned out, which is
          most of the comfort this chapter has to offer.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Samuel 23:15 and 16</h3>
        <VerseQuote
          text="And David longed, and said, Oh that one would give me drink of the water of the well of Bethlehem, which is by the gate! And the three mighty men brake through the host of the Philistines, and drew water out of the well of Bethlehem, that was by the gate, and took it, and brought it to David: nevertheless he would not drink thereof, but poured it out unto the LORD."
          reference="2 Samuel 23:15 and 16"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Three men risk their lives for a cup of water, and David treats it as too costly to drink,
          pouring it out to God instead.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Samuel 23:39</h3>
        <VerseQuote
          text="Uriah the Hittite: thirty and seven in all."
          reference="2 Samuel 23:39"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The chapter&apos;s final line, naming Uriah the Hittite in the same breath as the closing tally,
          the quietest, most devastating sentence in the whole list.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Samuel 23
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 2 Samuel 23?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David delivers a short, formal testimony called his &quot;last words,&quot; describing a just
          king as sunrise and resting on God&apos;s everlasting covenant. The rest of the chapter lists his
          mighty men: the three who stood alone against armies, the water they risked their lives to bring
          him, two more men honored just below the top rank, and the full roster of the thirty, name by
          name.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;the last words of David&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It marks a formal, final testimony, not a claim that David never spoke again. He gives
          instructions about the temple and Solomon, settles old scores, and delivers a dying charge in
          1 Kings 2, all after this chapter. Scripture uses the same kind of heading for Jacob&apos;s
          blessing over his sons and for Moses&apos; song before Israel entered the land.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who were David&apos;s mighty men?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          An elite group of soldiers who fought beside David from his years as a fugitive onward. They
          were organized in tiers: three men known simply as &quot;the three,&quot; Abishai and Benaiah
          honored just below them, and a wider company of thirty named individually at the end of the
          chapter.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why wouldn&apos;t David drink the water his men risked their lives for?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David said drinking it would be the same as drinking the blood of the men who nearly died
          getting it. Instead of treating the water as a reward, he poured it out to the LORD, turning it
          into an offering rather than a drink.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is the difference between &quot;the three&quot; and &quot;the thirty&quot;?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          &quot;The three&quot; were the top tier named first in verses 8 to 12. Abishai and Benaiah ranked
          just below them, honored above the rest but never counted among the first three. &quot;The
          thirty&quot; was the wider elite company named in verses 24 to 39.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why is Uriah the Hittite on the list of mighty men?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Uriah was one of David&apos;s own best soldiers before David had him killed to cover up the
          affair with Bathsheba. 2 Samuel 23 states his name plainly, with no comment, the same way it
          treats every other name on the roster.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;sons of Belial&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Belial means worthless, so the phrase labels wicked, useless men. David compares them to thorns
          that cannot be handled safely bare handed, needing iron and fire instead.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Does the list of David&apos;s mighty men match 1 Chronicles 11?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Largely, with some differences. The water story at the cave of Adullam reads almost identically
          in both books, but a few names are spelled differently, a handful of extra names appear only in
          Chronicles, and the number for the first mighty man&apos;s feat differs between the two accounts.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is the &quot;everlasting covenant&quot; David mentions in verse 5?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It points back to the covenant God made with David, promising his house and throne would stand
          forever. Near the end of his reign, David rests his whole sense of security on that earlier
          promise rather than on his own household&apos;s record.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does the list of names add up differently than &quot;thirty and seven in all&quot;?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Counting every individual name across the chapter comes to thirty six, one short of the thirty
          seven verse 39 states. &quot;The thirty&quot; most likely worked as the name of an elite company
          whose membership changed over the years David reigned, rather than a number that stayed fixed.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Samuel 23 spends seven verses on the king and thirty two on the men nobody remembers his reign without.</p>
          <p>
            📌 <strong>David&apos;s own house did not have to be perfect for the covenant to hold.</strong>{" "}
            Verse 5 rests everything on a promise made to him, not on a record he could point to and call
            flawless.
          </p>
          <p>
            📌 <strong>Courage in this chapter looks different almost every time it shows up.</strong>{" "}
            Standing alone in a field, breaking through a camp for a cup of water, refusing to drink what
            it cost, each one is its own kind of nerve.
          </p>
          <p>
            📌 <strong>The list ends on a name the text had every reason to erase and did not.</strong>{" "}
            Uriah the Hittite is still counted among the thirty, exactly where he belongs, and the chapter
            never once tries to make that easier to read.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Read through the names in verses 24 to 39 once, slowly, by name. Most will mean nothing to
            you. They meant something to the king who kept the record anyway.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
