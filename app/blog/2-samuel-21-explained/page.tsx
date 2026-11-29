import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-samuel-21-explained", {
  title: "2 Samuel 21 Explained: Rizpah's Vigil and the Four Giants of Gath",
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

export default function TwoSamuelTwentyOneExplainedPage() {
  return (
    <BlogPostShell
      slug="2-samuel-21-explained"
      title={<>📖 2 Samuel 21 Explained: Rizpah&apos;s Vigil and the Four Giants of Gath</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A famine lasts three years before anyone in the palace thinks to ask God why.</p>
            <p>
              <strong>2 Samuel 21 explained</strong> is the chapter where David finally asks, and the
              answer reaches back past his own reign entirely, into a crime Saul committed years
              earlier against a people most of Israel had forgotten even existed. Settling it costs
              seven lives. One grieving woman spends months guarding their bodies on a bare hill with
              nothing but sackcloth and her own refusal to look away. Then the chapter changes shape
              completely and spends its second half on four separate battles against four separate
              giants, one of whom comes within a breath of killing David himself.
            </p>
            <p>Maybe you have carried a debt that was never yours, left behind by someone else&apos;s choices long before you had any say in them.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does a famine strike Israel for something Saul did, years after Saul is already dead?</li>
            <li>❓ Why does David hand over seven of Saul&apos;s descendants to be executed?</li>
            <li>❓ Why does Rizpah guard their bodies for months instead of burying them?</li>
            <li>❓ And who are these giants showing up one after another in the second half of the chapter?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter pairs an old national debt with four new battlefield threats, and
              both halves ask the same quiet question: what is owed, and who ends up paying it.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: the famine and its cause, the
              Gibeonites&apos; demand, Mephibosheth spared while seven others are not, Rizpah&apos;s long
              watch, the burial of Saul and Jonathan&apos;s bones, and the four fights against the giants
              of Gath that close out the chapter.
            </p>
            <p>Read slowly. One woman in this chapter never says a single word, and her silence does more than most speeches in this book.</p>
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
            <ArticleLink href="/blog/2-samuel-20-explained">2 Samuel 20</ArticleLink> ended with Sheba&apos;s
            rebellion crushed by a wise woman&apos;s words instead of another battle, and with a short
            list of David&apos;s officials confirming his court was stable again. Two civil wars,
            Absalom&apos;s and then Sheba&apos;s, were finally behind him.
          </p>
          <p>
            2 Samuel 21 opens on a kingdom that should be at peace, and instead finds it starving.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Samuel 21 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Three Year Famine, and an Old Debt Comes Due (verses 1 to 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with a crisis David lets run for three full years before he does anything about it.</p>
        </div>
        <VerseQuote
          text="Then there was a famine in the days of David three years, year after year; and David enquired of the LORD. And the LORD answered, It is for Saul, and for his bloody house, because he slew the Gibeonites."
          reference="2 Samuel 21:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>David only asks after three years of famine, not after the first bad
            harvest.</strong> God&apos;s answer points to something Scripture never records happening:
            Saul wiping out Gibeonites somewhere during his reign. The Gibeonites had a centuries old
            treaty with Israel, made back in{" "}
            <ArticleLink href="/blog/joshua-9-explained">Joshua 9</ArticleLink>, promising them
            protection even though they had tricked their way into it.
          </p>
        </div>
        <VerseQuote
          text="And the king called the Gibeonites, and said unto them; (now the Gibeonites were not of the children of Israel, but of the remnant of the Amorites; and the children of Israel had sworn unto them: and Saul sought to slay them in his zeal to the children of Israel and Judah.)"
          reference="2 Samuel 21:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Saul&apos;s motive is described as zeal, not cruelty for its own sake. He likely saw
            wiping out a foreign group living inside Israel&apos;s borders as a way of finishing what
            Joshua&apos;s generation left undone. The problem was never his intention. It was that
            Israel had sworn a binding oath, and breaking a sworn oath carried real weight in the way
            David&apos;s world understood guilt before God.
          </p>
          <p>David asks the Gibeonites directly what will settle it.</p>
        </div>
        <VerseQuote
          text="Wherefore David said unto the Gibeonites, What shall I do for you? and wherewith shall I make the atonement, that ye may bless the inheritance of the LORD?"
          reference="2 Samuel 21:3"
        />
        <VerseQuote
          text="And the Gibeonites said unto him, We will have no silver nor gold of Saul, nor of his house; neither for us shalt thou kill any man in Israel. And he said, What ye shall say, that will I do for you."
          reference="2 Samuel 21:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The Gibeonites turn down money twice before naming what they actually
            want.</strong> They are not interested in payment. What they ask for next is specific, and
            David has already promised to grant it before he hears it.
          </p>
        </div>
        <VerseQuote
          text="And they answered the king, The man that consumed us, and that devised against us that we should be destroyed from remaining in any of the coasts of Israel, Let seven men of his sons be delivered unto us, and we will hang them up unto the LORD in Gibeah of Saul, whom the LORD did choose. And the king said, I will give them."
          reference="2 Samuel 21:5 and 6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            They ask for seven of Saul&apos;s own descendants, executed in Gibeah, Saul&apos;s own
            hometown. The request is deliberately pointed. The place that produced Saul&apos;s crime
            against them is the same place where his family answers for it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Mephibosheth Is Spared, Seven Others Are Not (verses 7 and 8)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Before naming who dies, the text names who does not.</p>
        </div>
        <VerseQuote
          text="But the king spared Mephibosheth, the son of Jonathan the son of Saul, because of the LORD's oath that was between them, between David and Jonathan the son of Saul."
          reference="2 Samuel 21:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>One promise made decades earlier outweighs the entire request.</strong> David
            swore his loyalty to{" "}
            <ArticleLink href="/blog/1-samuel-20-explained">Jonathan and Jonathan&apos;s family</ArticleLink>{" "}
            long before either man could have known how much it would eventually cost him to keep.
            David already brought this Mephibosheth{" "}
            <ArticleLink href="/blog/2-samuel-9-explained">to eat at his own table</ArticleLink> years
            before this chapter. That kindness is not undone here.
          </p>
          <p>The seven men handed over instead are named next.</p>
        </div>
        <VerseQuote
          text="But the king took the two sons of Rizpah the daughter of Aiah, whom she bare unto Saul, Armoni and Mephibosheth; and the five sons of Michal the daughter of Saul, whom she brought up for Adriel the son of Barzillai the Meholathite:"
          reference="2 Samuel 21:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ One of Rizpah&apos;s sons also happens to be named Mephibosheth, a different man entirely
            from Jonathan&apos;s son spared in the verse before. Two sons belong to Rizpah, Saul&apos;s
            concubine. Five more belong to a daughter of Saul and a man named Adriel the Meholathite.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Seven Deaths at the Beginning of Barley Harvest (verse 9)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The sentence David agreed to is carried out at once, timed to the very start of the harvest season.</p>
        </div>
        <VerseQuote
          text="And he delivered them into the hands of the Gibeonites, and they hanged them in the hill before the LORD: and they fell all seven together, and were put to death in the days of harvest, in the first days, in the beginning of barley harvest."
          reference="2 Samuel 21:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Barley harvest fell in early spring, meaning the bodies stayed exposed on that hill for
            months afterward, through the dry season that followed, since the next verse marks the end
            of their exposure by the arrival of rain much later in the year. &quot;Before the LORD&quot;
            signals this was carried out as a form of atonement, not a private act of revenge by the
            Gibeonites.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Rizpah&apos;s Vigil (verses 10 and 11)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With two of the seven bodies belonging to her own sons, Rizpah does something the text spends a whole verse describing.</p>
        </div>
        <VerseQuote
          text="And Rizpah the daughter of Aiah took sackcloth, and spread it for her upon the rock, from the beginning of harvest until water dropped upon them out of heaven, and suffered neither the birds of the air to rest on them by day, nor the beasts of the field by night."
          reference="2 Samuel 21:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>She does not bury her sons. She guards them, for months, in the open
            weather.</strong> Sitting on sackcloth, a fabric for mourning, she keeps birds and animals
            away from seven exposed bodies on a bare hill, two of them hers. The text gives her no
            dialogue anywhere in this chapter. Every word of this scene is what she does, not what she
            says.
          </p>
          <p>Word of it eventually travels all the way back to the king.</p>
        </div>
        <VerseQuote
          text="And it was told David what Rizpah the daughter of Aiah, the concubine of Saul, had done."
          reference="2 Samuel 21:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ The verse does not say David felt guilt, pity, or admiration. It simply reports that the
            news reached him, and the very next thing David does is deal with the unburied dead of
            Saul&apos;s whole house, Rizpah&apos;s sons included.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. David Buries Saul and Jonathan at Last (verses 12 to 14)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David goes further than burying the seven. He retrieves bones that had been missing for years.</p>
        </div>
        <VerseQuote
          text="And David went and took the bones of Saul and the bones of Jonathan his son from the men of Jabeshgilead, which had stolen them from the street of Bethshan, where the Philistines had hanged them, when the Philistines had slain Saul in Gilboa:"
          reference="2 Samuel 21:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The men of Jabeshgilead had already rescued these bones once, after the Philistines
            displayed Saul&apos;s body publicly following his death on Mount Gilboa. David brings them
            the rest of the way home, to be buried with the family they belonged to, alongside the seven
            just executed.
          </p>
        </div>
        <VerseQuote
          text="And the bones of Saul and Jonathan his son buried they in the country of Benjamin in Zelah, in the sepulchre of Kish his father: and they performed all that the king commanded. And after that God was intreated for the land."
          reference="2 Samuel 21:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The famine does not lift at the hill of execution. It lifts here, at a proper
            burial.</strong> The text ties the land&apos;s healing to Saul&apos;s whole house finally
            being laid to rest with honor, not only to the Gibeonites receiving what they asked for.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Four Battles, Four Giants of Gath (verses 15 to 22)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter changes direction entirely and moves into a run of battles against Philistine giants, starting with one that nearly ends David&apos;s life.</p>
        </div>
        <VerseQuote
          text="Moreover the Philistines had yet war again with Israel; and David went down, and his servants with him, and fought against the Philistines: and David waxed faint."
          reference="2 Samuel 21:15"
        />
        <VerseQuote
          text="And Ishbibenob, which was of the sons of the giant, the weight of whose spear weighed three hundred shekels of brass in weight, he being girded with a new sword, thought to have slain David."
          reference="2 Samuel 21:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            &quot;The sons of the giant&quot; marks Ishbibenob as part of a line of unusually large
            warriors connected to Gath, the same city Goliath came from. David, tired from
            the fighting, is seconds from being killed by him. Abishai steps in first.
          </p>
        </div>
        <VerseQuote
          text="But Abishai the son of Zeruiah succoured him, and smote the Philistine, and killed him. Then the men of David sware unto him, saying, Thou shalt go no more out with us to battle, that thou quench not the light of Israel."
          reference="2 Samuel 21:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>David&apos;s own soldiers bench their king.</strong> &quot;The light of
            Israel&quot; is what they call him, and they decide that light is worth more protected than
            risked on another battlefield, no matter how David himself feels about it.
          </p>
          <p>With David out of the fighting, three more battles follow, each against another giant.</p>
        </div>
        <VerseQuote
          text="And it came to pass after this, that there was again a battle with the Philistines at Gob: then Sibbechai the Hushathite slew Saph, which was of the sons of the giant."
          reference="2 Samuel 21:18"
        />
        <VerseQuote
          text="And there was again a battle in Gob with the Philistines, where Elhanan the son of Jaareoregim, a Bethlehemite, slew the brother of Goliath the Gittite, the staff of whose spear was like a weaver's beam."
          reference="2 Samuel 21:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The spear compared to a weaver&apos;s beam is the exact detail{" "}
            <ArticleLink href="/blog/1-samuel-17-explained">1 Samuel 17</ArticleLink> uses for
            Goliath&apos;s own weapon, tying this giant to the same Gath lineage. Verse 19 identifies
            him here as Goliath&apos;s brother, matching 1 Chronicles 20:5&apos;s record of the same
            fight.
          </p>
        </div>
        <VerseQuote
          text="And there was yet a battle in Gath, where was a man of great stature, that had on every hand six fingers, and on every foot six toes, four and twenty in number; and he also was born to the giant."
          reference="2 Samuel 21:20"
        />
        <VerseQuote
          text="And when he defied Israel, Jonathan the son of Shimeah the brother of David slew him."
          reference="2 Samuel 21:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ This Jonathan is David&apos;s own nephew, son of his brother Shimeah, a different man
            entirely from Saul&apos;s son buried earlier in this same chapter. The chapter closes by
            tallying the whole run of fights in one line.
          </p>
        </div>
        <VerseQuote
          text="These four were born to the giant in Gath, and fell by the hand of David, and by the hand of his servants."
          reference="2 Samuel 21:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Four giants, four different men credited with killing them, and the verse still
            calls it David&apos;s victory.</strong> A king who once faced Goliath alone now wins through
            an army of men who fight in his name, which is exactly what his own soldiers demanded two
            battles earlier when they pulled him out of the front line.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Samuel 21 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Does God really demand seven men die for a sin their father committed years
            earlier?</strong> What the text says: verse 1 states plainly that the famine came because
            of Saul&apos;s bloodguilt against the Gibeonites, and verse 14 ties the land&apos;s healing
            to the burial that follows the execution. The text never records God specifically commanding
            the Gibeonites to ask for seven lives; that demand comes from the Gibeonites themselves,
            and David grants it. How this is read: some readers see this as God&apos;s judgment on a
            broken national oath working itself out through human decisions David and the Gibeonites
            made, not a direct divine order naming these seven men. Others point to Deuteronomy
            24:16&apos;s command that children not be put to death for a parent&apos;s sin, and see this
            chapter honestly recording a harsh, culturally shaped solution to covenant breaking rather
            than holding it up as a model for how God deals with guilt.
          </p>
          <p>
            <strong>Why does verse 8 name Michal as the mother of five sons, when 1 Samuel 18:19 says
            Saul gave Merab, not Michal, to Adriel the Meholathite?</strong> What the text says: verse 8
            names Michal directly, while 1 Samuel 18:19 names her sister Merab as Adriel&apos;s wife.
            How this is read: many readers take this as an early copying slip, since the Hebrew phrase
            translated &quot;whom she brought up&quot; could describe Michal raising her sister
            Merab&apos;s sons rather than bearing them herself, and some ancient manuscripts read
            &quot;Merab&quot; here instead of &quot;Michal.&quot; Either reading keeps the five sons
            as Adriel&apos;s, just by different mothers.
          </p>
          <p>
            <strong>Did Elhanan kill Goliath, or Goliath&apos;s brother?</strong> What the text says:
            verse 19, as translated here, credits Elhanan with killing &quot;the brother of
            Goliath,&quot; matching 1 Chronicles 20:5&apos;s record of the same event. How this is read:
            some Hebrew manuscripts of this verse lack the words &quot;the brother of&quot; and read
            only that Elhanan killed Goliath himself, which would conflict with{" "}
            <ArticleLink href="/blog/1-samuel-17-explained">David killing Goliath in 1 Samuel 17</ArticleLink>.
            Most English translations, including the reading quoted above, follow 1 Chronicles and
            identify this as a different warrior from the same family, not a second account of
            David&apos;s famous fight.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Samuel 21
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Samuel 21:1</h3>
        <VerseQuote
          text="Then there was a famine in the days of David three years, year after year; and David enquired of the LORD. And the LORD answered, It is for Saul, and for his bloody house, because he slew the Gibeonites."
          reference="2 Samuel 21:1"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A crisis that waited three years for David to finally ask why, and an answer that reached back
          further than his own reign.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Samuel 21:7</h3>
        <VerseQuote
          text="But the king spared Mephibosheth, the son of Jonathan the son of Saul, because of the LORD's oath that was between them, between David and Jonathan the son of Saul."
          reference="2 Samuel 21:7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A promise made decades earlier outweighs an entire request, because David never treated that
          oath as expired.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Samuel 21:10</h3>
        <VerseQuote
          text="And Rizpah the daughter of Aiah took sackcloth, and spread it for her upon the rock, from the beginning of harvest until water dropped upon them out of heaven, and suffered neither the birds of the air to rest on them by day, nor the beasts of the field by night."
          reference="2 Samuel 21:10"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A mother who never speaks a word in this chapter, and whose silent watch over her dead sons
          says more than any speech could.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Samuel 21:14</h3>
        <VerseQuote
          text="And the bones of Saul and Jonathan his son buried they in the country of Benjamin in Zelah, in the sepulchre of Kish his father: and they performed all that the king commanded. And after that God was intreated for the land."
          reference="2 Samuel 21:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The famine lifts not at an execution, but at a burial finally given with honor.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Samuel 21:17</h3>
        <VerseQuote
          text="But Abishai the son of Zeruiah succoured him, and smote the Philistine, and killed him. Then the men of David sware unto him, saying, Thou shalt go no more out with us to battle, that thou quench not the light of Israel."
          reference="2 Samuel 21:17"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king who once stood alone against Goliath now gets pulled off the battlefield by soldiers
          who refuse to risk losing him.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Samuel 21
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 2 Samuel 21?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          A three year famine leads David to learn it is punishment for Saul killing Gibeonites despite
          Israel&apos;s old treaty with them. The Gibeonites ask for seven of Saul&apos;s descendants to
          be executed, David spares Mephibosheth but hands over the other seven, Rizpah guards their
          bodies for months, and David finally buries Saul and Jonathan&apos;s bones with them. The
          chapter ends with four separate battles against Philistine giants from Gath.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was there a famine in David&apos;s reign?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David inquired of the LORD after three years of famine and was told it came because Saul had
          killed Gibeonites, breaking an oath Israel had sworn to protect them generations earlier in
          the book of Joshua.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who were the Gibeonites?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The Gibeonites were Amorites who tricked Israel into a protective treaty when Joshua first
          entered the land. Saul later tried to destroy them anyway, out of zeal for Israel, which is
          the broken oath this chapter traces the famine back to.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did David hand over seven of Saul&apos;s descendants?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The Gibeonites asked for seven of Saul&apos;s male descendants to be executed as atonement for
          his broken oath, and David agreed to their request rather than offering silver or gold, which
          they had already refused.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was Mephibosheth spared?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David spared Jonathan&apos;s son Mephibosheth specifically because of the oath he had sworn to
          Jonathan years earlier, an oath he had already honored once by bringing Mephibosheth to his
          own table in 2 Samuel 9.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Rizpah in the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Rizpah was a concubine of Saul and the mother of two of the seven men executed in this chapter.
          She guarded their exposed bodies on a hill for months, protecting them from birds and animals
          until rain finally fell, an act of devotion the text records without a single word of dialogue
          from her.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did David finally bury Saul and Jonathan&apos;s bones?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          After learning what Rizpah had done for her sons, David retrieved Saul and Jonathan&apos;s
          bones, which had been rescued years earlier by the men of Jabeshgilead, and buried the whole
          family together. The land&apos;s healing is tied to this burial, not only to the earlier
          execution.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Elhanan kill Goliath?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Most English translations, including this one, read verse 19 as Elhanan killing Goliath&apos;s
          brother, matching 1 Chronicles 20:5. David is still the one credited in 1 Samuel 17 with
          killing Goliath himself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did David&apos;s men stop him from fighting?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          After Abishai had to rescue David from a giant named Ishbibenob who nearly killed him, David&apos;s
          soldiers swore an oath that he would never go out to battle with them again, calling him
          &quot;the light of Israel&quot; worth protecting.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who were the giants in 2 Samuel 21?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The chapter names four Philistine warriors connected to a line of unusually large men from
          Gath, the same city Goliath came from: Ishbibenob, Saph, Goliath&apos;s brother, and an
          unnamed giant with six fingers on each hand and six toes on each foot.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Samuel 21 spends its first half on a debt nobody living had actually created, and its second half on a king finally allowed to stop carrying every battle himself.</p>
          <p>
            📌 <strong>A broken promise does not expire just because the one who broke it has
            died.</strong> Saul&apos;s crime against the Gibeonites reached David&apos;s reign because
            the oath Israel swore belonged to the whole nation, not only to the king who broke it.
          </p>
          <p>
            📌 <strong>A kept promise can outlast every reason to abandon it.</strong> David&apos;s oath
            to Jonathan was decades old by the time it mattered most, and he honored it anyway.
          </p>
          <p>
            📌 <strong>Grief does not need an audience to be real.</strong> Rizpah never says a word in
            this chapter, and her silent watch over her sons still reached all the way to the king.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Think of one promise you made years ago that nobody would blame you for forgetting. This
            chapter is a quiet argument for keeping it anyway.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
