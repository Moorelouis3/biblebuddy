import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-chronicles-13-explained", {
  title: "1 Chronicles 13 Explained: The Ark, the Cart, and Uzza's Death",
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

export default function OneChroniclesThirteenExplainedPage() {
  return (
    <BlogPostShell
      slug="1-chronicles-13-explained"
      title={<>📖 1 Chronicles 13 Explained: The Ark, the Cart, and Uzza&apos;s Death</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A celebration with harps and cymbals ends with a man dead on the ground.</p>
            <p>
              <strong>1 Chronicles 13 explained</strong> is the shortest chapter in this part of
              Chronicles, only fourteen verses, and it is also one of the hardest. David asks the
              whole nation to agree with him first. The ark finally starts moving toward
              Jerusalem. Israel plays music before God the entire way. Then an ox stumbles, a man
              named Uzza reaches out his hand, and the music stops.
            </p>
            <p>
              This is not a chapter where anyone plans to sin. Everyone here, David, the priests,
              the whole congregation, seems genuinely glad the ark is finally moving.
            </p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why did God strike down a man who was only trying to steady the ark?</li>
            <li>❓ Why did David put the ark on a cart when the Philistines had already done the same thing?</li>
            <li>❓ Was David even told what he did wrong, or just that something had gone wrong?</li>
            <li>❓ And why does the ark end up spending three more months away from Jerusalem?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>1 Chronicles 13 is the chapter where good intentions meet a command no
              one bothered to check first.</strong>
            </p>
            <p>
              This walkthrough goes through the chapter in order: David&apos;s proposal to the
              whole nation, the journey from Kirjath-jearim, the moment at the threshingfloor
              that ends it, and the three months David spends afraid to bring the ark any closer.
            </p>
            <p>Joy and fear share the same fourteen verses here, and neither one cancels the other out.</p>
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
            <ArticleLink href="/blog/1-chronicles-12-explained">1 Chronicles 12</ArticleLink>{" "}
            ended with the whole nation finally united, armed men from all twelve tribes
            gathering at Hebron, three days of feasting, and Chronicles closing the chapter on the
            words &quot;there was joy in Israel.&quot;
          </p>
          <p>
            📌 <strong>That joy carries straight into this chapter, and so does David&apos;s next
            idea.</strong> With the throne finally secure, David turns his attention to something
            that had sat unattended for far longer than any throne dispute: the ark of God. It had
            rested at the house of Abinadab in Kirjath-jearim since{" "}
            <ArticleLink href="/blog/1-samuel-7-explained">the men of that town brought it there</ArticleLink>{" "}
            after the Philistines sent it back, decades earlier, since the days of Samuel. A new
            king with a new capital has an old piece of unfinished business waiting for him.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Chronicles 13 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. David Asks the Whole Nation First (verses 1 to 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with David consulting before he commands.</p>
        </div>
        <VerseQuote
          text="And David consulted with the captains of thousands and hundreds, and with every leader."
          reference="1 Chronicles 13:1"
        />
        <VerseQuote
          text="And David said unto all the congregation of Israel, If it seem good unto you, and that it be of the LORD our God, let us send abroad unto our brethren every where, that are left in all the land of Israel, and with them also to the priests and Levites which are in their cities and suburbs, that they may gather themselves unto us:"
          reference="1 Chronicles 13:2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 David does not simply issue an order. He asks military leaders first, then puts the
            plan in front of the entire congregation, and he frames it as something that needs to
            be &quot;of the LORD our God,&quot; not just popular. For a king who just spent chapter
            12 watching the nation finally agree on something, this is David making sure the
            agreement extends to worship too.
          </p>
          <p>He states the reason plainly in the next verse.</p>
        </div>
        <VerseQuote
          text="And let us bring again the ark of our God to us: for we enquired not at it in the days of Saul."
          reference="1 Chronicles 13:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>That is a direct accusation against the previous reign, in David&apos;s own
            words.</strong> Saul never brought the ark back, never centered the nation&apos;s
            worship on it, and never seems to have asked God through it. David wants his kingdom
            to start differently than Saul&apos;s ended.
          </p>
        </div>
        <VerseQuote
          text="And all the congregation said that they would do so: for the thing was right in the eyes of all the people."
          reference="1 Chronicles 13:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Everyone agrees. The plan is right in everyone&apos;s eyes. The one thing nobody in
            this unanimous, enthusiastic congregation apparently stops to check is how God had
            already commanded the ark to be carried.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. The Journey to Kirjath-jearim, and a New Cart (verses 5 to 8)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David does not go alone or send a small delegation. He gathers the entire nation.</p>
        </div>
        <VerseQuote
          text="So David gathered all Israel together, from Shihor of Egypt even unto the entering of Hemath, to bring the ark of God from Kirjathjearim."
          reference="1 Chronicles 13:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Shihor in Egypt to the entrance of Hemath marks the full length of the land, roughly
            the same borders used elsewhere in Scripture to describe the whole territory God
            promised Israel. This is not a priestly errand. It is a national pilgrimage.
          </p>
        </div>
        <VerseQuote
          text="And David went up, and all Israel, to Baalah, that is, to Kirjathjearim, which belonged to Judah, to bring up thence the ark of God the LORD, that dwelleth between the cherubims, whose name is called on it."
          reference="1 Chronicles 13:6"
        />
        <VerseQuote
          text="And they carried the ark of God in a new cart out of the house of Abinadab: and Uzza and Ahio drave the cart."
          reference="1 Chronicles 13:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Here is the decision the rest of the chapter turns on, and the text states
            it in one plain clause.</strong> God had told Moses exactly how the ark was to travel:
            carried on the shoulders of Levites from the family of Kohath, using the gold covered
            staves built into its rings, never touched directly, never hauled on a cart. A new cart
            was a thoughtful, careful choice by ordinary human standards. It was also not the way
            God had actually commanded.
          </p>
          <p>The procession itself, though, looks like pure worship.</p>
        </div>
        <VerseQuote
          text="And David and all Israel played before God with all their might, and with singing, and with harps, and with psalteries, and with timbrels, and with cymbals, and with trumpets."
          reference="1 Chronicles 13:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Five separate instruments are named in one verse, plus singing, plus a phrase
            Chronicles uses nowhere lightly, &quot;with all their might.&quot; Whatever was about
            to go wrong, it was not for lack of enthusiasm or sincerity. The whole procession
            genuinely wanted to honor God. Sincerity and obedience turn out to be two different
            things.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Uzza Reaches Out, and the Celebration Ends (verses 9 and 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The music stops in the space of two verses.</p>
        </div>
        <VerseQuote
          text="And when they came unto the threshingfloor of Chidon, Uzza put forth his hand to hold the ark; for the oxen stumbled."
          reference="1 Chronicles 13:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Nothing in the verse suggests malice or disrespect. The oxen stumble, the ark
            tips, and Uzza does what looks like the obvious thing: he puts out his hand to catch
            it. It reads like an instinct, not a decision.
          </p>
        </div>
        <VerseQuote
          text="And the anger of the LORD was kindled against Uzza, and he smote him, because he put his hand to the ark: and there he died before God."
          reference="1 Chronicles 13:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>The text is careful to name the exact cause: &quot;because he put his hand to
            the ark.&quot;</strong> Not because he was careless with the oxen, not because his
            heart was wrong in some hidden way the text never shows us, but because touching the
            ark directly was the one thing God had said no one may do. This was not the first time
            the ark had proven dangerous to handle casually. Years earlier,{" "}
            <ArticleLink href="/blog/1-samuel-6-explained">
              men of Bethshemesh died for looking inside it
            </ArticleLink>{" "}
            out of simple curiosity. The ark had never stopped being holy just because it had
            spent decades quietly sitting in someone&apos;s house.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Fear, a Renamed Place, and Three Months at Obed-edom&apos;s House (verses 11 to 14)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David&apos;s reaction is not quiet acceptance. It is open frustration.</p>
        </div>
        <VerseQuote
          text="And David was displeased, because the LORD had made a breach upon Uzza: wherefore that place is called Perezuzza to this day."
          reference="1 Chronicles 13:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Perez-uzza means roughly &quot;the breach of Uzza,&quot; a name the place carried,
            Chronicles says, &quot;to this day.&quot; A single death turned an ordinary
            threshingfloor into a permanent, named reminder.
          </p>
          <p>Displeasure turns to fear almost immediately.</p>
        </div>
        <VerseQuote text="And David was afraid of God that day, saying, How shall I bring the ark of God home to me?" reference="1 Chronicles 13:12" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>David does not ask why God struck Uzza. He asks how he is supposed to bring
            the ark home at all now.</strong> That is a man who suddenly realizes he does not fully
            understand what he is dealing with, and would rather stop than guess again.
          </p>
        </div>
        <VerseQuote
          text="So David brought not the ark home to himself to the city of David, but carried it aside into the house of Obededom the Gittite."
          reference="1 Chronicles 13:13"
        />
        <VerseQuote
          text="And the ark of God remained with the family of Obededom in his house three months. And the LORD blessed the house of Obededom, and all that he had."
          reference="1 Chronicles 13:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 The chapter does not end on judgment. It ends on blessing, aimed at the one family
            willing to keep the ark in their own home after watching exactly what it had just done
            to Uzza. Obed-edom took on real risk by any reasonable fear, and the text says plainly
            that the LORD blessed his whole household for it, not in spite of the danger but right
            in the middle of it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Chronicles 13 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why did God kill Uzza when he was only trying to help?</strong> What the text
            says: verse 10 states the cause directly, &quot;because he put his hand to the
            ark,&quot; with no mention of his motive. How this is read: the law had already set an
            absolute boundary around the ark specifically so no one, however good their intention,
            would touch it directly. Numbers 4 warns the Kohathites in so many words that even
            approaching the holy things wrongly meant death. The warning existed before this day,
            and it was not a secret rule. Uzza&apos;s intention was good. The command he broke was
            not about intentions.
          </p>
          <p>
            <strong>Why was the cart wrong for Israel when the Philistines used one in{" "}
            <ArticleLink href="/blog/1-samuel-6-explained">1 Samuel 6</ArticleLink> without being
            struck down?</strong> What the text says: Chronicles never compares the two methods
            directly; it simply records that David&apos;s men used a new cart. How this is read:
            the Philistines were pagans with no covenant and no law obligating them to carry the
            ark any particular way. Israel had already been given a specific method, Levites
            bearing it on their shoulders using the staves built into its rings, back in Exodus and
            Numbers. Copying a pagan nation&apos;s method, even an understandable one, was not the
            same as following God&apos;s own instructions.
          </p>
          <p>
            <strong>Was David actually told what went wrong, or only that something had gone
            wrong?</strong> What the text says: this chapter never states the reason for the
            method failure at all, only that David grew afraid and stopped. 1 Chronicles 15,
            written after this failed attempt, has David say plainly, &quot;None ought to carry the
            ark of God but the Levites,&quot; and that the breach happened &quot;for that we sought
            him not after the due order.&quot; How this is read: chapter 13 shows the confusion in
            real time. The explanation only comes later, once David has had time, and apparently
            good counsel, to work out exactly what the due order actually required.
          </p>
          <p>
            <strong>Why does this chapter call the location &quot;the threshingfloor of
            Chidon&quot; while <ArticleLink href="/blog/2-samuel-6-explained">2 Samuel 6</ArticleLink>{" "}
            calls the same spot &quot;Nachon&apos;s threshingfloor&quot;?</strong> What the text
            says: both accounts describe the identical event, the oxen stumbling and Uzza reaching
            out, but name the place differently. How this is read: this is a well known small
            variation between the two parallel accounts, most often explained as two different
            names for the same location or a difference introduced during centuries of copying.
            Neither name changes anything about what happened there.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Chronicles 13
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Chronicles 13:3</h3>
        <VerseQuote
          text="And let us bring again the ark of our God to us: for we enquired not at it in the days of Saul."
          reference="1 Chronicles 13:3"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          David&apos;s own verdict on the previous reign, and the reason he gives for making the
          ark his very first priority as king over a united nation.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Chronicles 13:8</h3>
        <VerseQuote
          text="And David and all Israel played before God with all their might, and with singing, and with harps, and with psalteries, and with timbrels, and with cymbals, and with trumpets."
          reference="1 Chronicles 13:8"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Five instruments and full hearted singing, proof that what went wrong at the
          threshingfloor was never a lack of sincerity.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Chronicles 13:10</h3>
        <VerseQuote
          text="And the anger of the LORD was kindled against Uzza, and he smote him, because he put his hand to the ark: and there he died before God."
          reference="1 Chronicles 13:10"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse the whole chapter turns on, naming one exact cause rather than leaving it to
          guesswork.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Chronicles 13:12</h3>
        <VerseQuote text="And David was afraid of God that day, saying, How shall I bring the ark of God home to me?" reference="1 Chronicles 13:12" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king who had already faced giants and armies, stopped cold by a question he suddenly
          realizes he cannot answer on instinct.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Chronicles 13:14</h3>
        <VerseQuote
          text="And the ark of God remained with the family of Obededom in his house three months. And the LORD blessed the house of Obededom, and all that he had."
          reference="1 Chronicles 13:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The chapter&apos;s quiet ending: a family that kept the ark anyway, blessed for the risk
          rather than harmed by it.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Chronicles 13
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 1 Chronicles 13 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It records David&apos;s first attempt to bring the ark of God to Jerusalem: the whole
          nation agrees to the plan, the ark is carried on a new cart, Uzza is struck dead for
          touching it when the oxen stumble, and David leaves the ark at Obed-edom&apos;s house for
          three months instead.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did God strike Uzza dead?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 10 says it was because he put his hand directly on the ark. God had already
          commanded that only Levites carry it, using poles, never touching it with their hands,
          on pain of death. Uzza&apos;s intention was to steady it, but the command he broke did
          not make an exception for good intentions.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does Perez-uzza mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It means roughly &quot;the breach of Uzza,&quot; the name David gave the threshingfloor
          where Uzza died. Verse 11 says the place still carried that name by the time Chronicles
          was written.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Did David do everything wrong in this chapter?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. He consulted his leaders, asked the whole congregation to agree, and genuinely
          wanted to honor God by bringing the ark home. The one real mistake was the method, a cart
          instead of the Levites carrying it on their shoulders, which the chapter never explains
          until 1 Chronicles 15.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why was the ark at the house of Abinadab before this chapter?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          After the Philistines returned the ark, the men of Kirjath-jearim brought it into
          Abinadab&apos;s house, where it stayed for decades, since the days of Samuel, with no
          king making it a national priority until David did here.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          How does 1 Chronicles 13 differ from 2 Samuel 6?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Both describe the same event almost identically, the cart, the stumbling oxen, Uzza&apos;s
          death. The main difference is the name of the threshingfloor, Chidon here against Nachon
          in Samuel, a small variation that does not change what actually happened.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Obed-edom?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He was a Gittite who took the ark into his own house after Uzza&apos;s death, when David
          became too afraid to bring it any closer to Jerusalem. Verse 14 says the LORD blessed his
          whole household during the three months the ark stayed there.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why didn&apos;t David know the correct way to carry the ark?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text does not say directly, but the ark had been out of regular national use for
          decades, with no king before David making it central to worship. A whole generation
          could easily have grown up without ever seeing it moved the way the law required.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why does this chapter matter for Christians today?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It separates sincerity from obedience. Every person in this chapter wanted to honor God,
          with real joy and real music, and it still was not enough on its own. How God asked to be
          approached mattered as much as the desire to approach Him.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Chronicles 13 is only fourteen verses, and it refuses to let any of them feel small.</p>
          <p>
            📌 <strong>Good intentions do not replace God&apos;s actual instructions.</strong>{" "}
            David consulted everyone he could think to consult, and the whole congregation agreed
            the plan was right. None of that substituted for carrying the ark the way God had
            already commanded.
          </p>
          <p>
            📌 <strong>Fear after failure is not the same as faithlessness.</strong> David did not
            pretend nothing had happened, and he did not pretend he understood more than he did. He
            stopped, admitted he was afraid, and waited until he actually knew the due order before
            trying again.
          </p>
          <p>
            You probably will not face a threshingfloor moment this specific. But you have
            probably already felt the gap between meaning well and actually following through on
            what you were told.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Before your next act of worship or service, ask whether you are doing it the way you
            were actually instructed, not just the way that feels right. Sincerity got this whole
            procession as far as the threshingfloor. It never got the ark to Jerusalem.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
