import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-kings-14-explained", {
  title: "1 Kings 14 Explained: Ahijah's Final Word to Jeroboam",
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

export default function OneKingsFourteenExplainedPage() {
  return (
    <BlogPostShell
      slug="1-kings-14-explained"
      title={<>📖 1 Kings 14 Explained: Ahijah&apos;s Final Word to Jeroboam</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A blind old prophet hears footsteps at his door, and he already knows exactly who is standing there.</p>
            <p>
              <strong>1 Kings 14 explained</strong> is the chapter where the warning Jeroboam has
              been ignoring since the end of the last chapter finally arrives at his own house, in
              the shape of a sick child. He sends his wife in disguise to buy some good news from
              the man who first promised him a throne. She does not get it. In the same chapter,
              the story swings south to Judah, where Rehoboam&apos;s own reign is quietly falling
              apart in almost the same way, until an Egyptian army shows up at Jerusalem&apos;s gates
              to prove it.
            </p>
            <p>Maybe you have gone looking for a word from God, hoping it would be gentler than the one you already knew was coming.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why send his wife in disguise to a prophet who was already blind?</li>
            <li>❓ Why does a sick child have to die for his father&apos;s sin?</li>
            <li>❓ Who was Shishak, and did he really invade Jerusalem?</li>
            <li>❓ And why does Judah end up sounding almost as bad as Jeroboam&apos;s Israel?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter does not give Jeroboam a new warning. It closes the account
              on the warning he already had.</strong>
            </p>
            <p>
              This walkthrough moves through the whole chapter in order: the disguise that fools no
              one, the verdict Ahijah delivers before the question is even asked, the death that
              follows it, the king still to come who will finish the job, and the parallel decline
              playing out at the very same time in Judah under Rehoboam.
            </p>
            <p>Read it slowly. Both halves of this chapter are asking the same question in different clothes.</p>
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
            <ArticleLink href="/blog/1-kings-13-explained">1 Kings 13</ArticleLink> ended with
            Jeroboam watching a withered hand restored, an altar split in two, and a man of God
            killed by a lion for one act of disobedience, and still, the chapter&apos;s own verdict
            on him was blunt: he returned not from his evil way. He kept appointing priests who
            were never Levites, and the text said plainly that this would become the sin that cut
            off his entire house.
          </p>
          <p>
            1 Kings 14 is that sentence being carried out. No new sign is given. No fresh chance to
            repent is offered. The warning was already complete, and now it simply arrives at
            Jeroboam&apos;s own front door.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Kings 14 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Sick Son, and a Disguise That Fools No One (verses 1 to 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with a crisis in Jeroboam&apos;s own family.</p>
        </div>
        <VerseQuote text="At that time Abijah the son of Jeroboam fell sick." reference="1 Kings 14:1" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Jeroboam does not pray at the altar he built in Bethel or Dan. He does not call the
            priests he appointed himself. He sends for the one source of real answers he knows,
            even though that source is a prophet of the LORD he has spent two chapters ignoring.
          </p>
        </div>
        <VerseQuote
          text="And Jeroboam said to his wife, Arise, I pray thee, and disguise thyself, that thou be not known to be the wife of Jeroboam; and get thee to Shiloh: behold, there is Ahijah the prophet, which told me that I should be king over this people. And take with thee ten loaves, and cracknels, and a cruse of honey, and go to him: he shall tell thee what shall become of the child."
          reference="1 Kings 14:2 and 3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Cracknels</strong> were a kind of hard, crumbly cake, and a cruse is a small
            clay jar, likely for honey. This is a modest, countryside gift basket, the sort a
            commoner might bring, not a king&apos;s wife. 📌{" "}
            <strong>Jeroboam wants Ahijah&apos;s answer without Ahijah knowing who is really
            asking.</strong> He remembers exactly who made him king in the first place. He just
            does not want that same man to recognize the woman standing in front of him.
          </p>
        </div>
        <VerseQuote
          text="And Jeroboam's wife did so, and arose, and went to Shiloh, and came to the house of Ahijah. But Ahijah could not see; for his eyes were set by reason of his age."
          reference="1 Kings 14:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            That last detail looks, at first, like good news for the plan. A blind old man cannot
            study a visitor&apos;s face. Jeroboam is betting on exactly the kind of weakness that
            would fool an ordinary man.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Ahijah Sees Through the Disguise Before She Speaks (verses 5 and 6)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The text lets the reader in on the plan&apos;s failure before the woman even reaches the door.</p>
        </div>
        <VerseQuote
          text="And the LORD said unto Ahijah, Behold, the wife of Jeroboam cometh to ask a thing of thee for her son; for he is sick: thus and thus shalt thou say unto her: for it shall be, when she cometh in, that she shall feign herself to be another woman."
          reference="1 Kings 14:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Ahijah&apos;s blindness was never going to be the weak point in Jeroboam&apos;s plan,
            because the real obstacle was never Ahijah&apos;s eyes. It was the God who can tell a
            prophet exactly who is walking up the road before anyone announces themselves.
          </p>
        </div>
        <VerseQuote
          text="And it was so, when Ahijah heard the sound of her feet, as she came in at the door, that he said, Come in, thou wife of Jeroboam; why feignest thou thyself to be another? for I am sent to thee with heavy tidings."
          reference="1 Kings 14:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Ahijah names her before she says a single word, and names the news as heavy
            before she has even asked her question.</strong> There is no small talk, no gentle
            lead in. The disguise that took effort to plan and travel to carry out is undone in
            one sentence, by a man who could not even see her coming.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. The Verdict on the House of Jeroboam (verses 7 to 11)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Ahijah&apos;s message starts by reminding Jeroboam what he was actually given.</p>
        </div>
        <VerseQuote
          text="Go, tell Jeroboam, Thus saith the LORD God of Israel, Forasmuch as I exalted thee from among the people, and made thee prince over my people Israel, And rent the kingdom away from the house of David, and gave it thee: and yet thou hast not been as my servant David, who kept my commandments, and who followed me with all his heart, to do that only which was right in mine eyes;"
          reference="1 Kings 14:7 and 8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Jeroboam did not seize ten tribes by his own cleverness. God names Himself as the one
            who exalted him and tore the kingdom away from David&apos;s house to give it to him. The
            comparison to David is not a casual compliment to a dead king. It is the standard
            Jeroboam was always being measured against, and the next verse says plainly that he
            failed it.
          </p>
        </div>
        <VerseQuote
          text="But hast done evil above all that were before thee: for thou hast gone and made thee other gods, and molten images, to provoke me to anger, and hast cast me behind thy back:"
          reference="1 Kings 14:9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            &quot;Molten images&quot; means idols cast from melted metal, the same basic craft
            behind the two golden calves{" "}
            <ArticleLink href="/blog/1-kings-12-explained">1 Kings 12</ArticleLink> describes him
            setting up at Bethel and Dan, and the same craft Aaron used generations earlier when{" "}
            <ArticleLink href="/blog/exodus-32-explained">Exodus 32 records the first golden calf at Sinai</ArticleLink>.
            &quot;Cast me behind thy back&quot; is a vivid way of saying Jeroboam did not forget
            God by accident. He turned and walked away from Him on purpose, the way a man puts
            something unwanted out of sight.
          </p>
        </div>
        <VerseQuote
          text="Therefore, behold, I will bring evil upon the house of Jeroboam, and will cut off from Jeroboam him that pisseth against the wall, and him that is shut up and left in Israel, and will take away the remnant of the house of Jeroboam, as a man taketh away dung, till it be all gone. Him that dieth of Jeroboam in the city shall the dogs eat; and him that dieth in the field shall the fowls of the air eat: for the LORD hath spoken it."
          reference="1 Kings 14:10 and 11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>&quot;Him that pisseth against the wall&quot; is a blunt Hebrew idiom for
            every male, used here for shock value rather than politeness.</strong> It means the
            judgment reaches every son and grandson of Jeroboam&apos;s line, not a select few. The
            comparison to a man clearing away dung, and bodies left for dogs and birds rather than
            buried with honor, describes a total and humiliating end, the harshest language used on
            any royal house so far in the book of Kings.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. A Child&apos;s Death, and a Strange Mercy Inside It (verses 12 and 13)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The sentence over the whole house now narrows to the one child the whole trip was about.</p>
        </div>
        <VerseQuote
          text="Arise thou therefore, get thee to thine own house: and when thy feet enter into the city, the child shall die."
          reference="1 Kings 14:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            There is no ritual, no delay, no room left for the errand to still work out some other
            way. The journey she made to get a hopeful word ends with a timestamp on her son&apos;s
            death instead.
          </p>
        </div>
        <VerseQuote
          text="And all Israel shall mourn for him, and bury him: for he only of Jeroboam shall come to the grave, because in him there is found some good thing toward the LORD God of Israel in the house of Jeroboam."
          reference="1 Kings 14:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Out of an entire house marked for a dishonorable end, this one child alone
            gets an honest burial and an entire nation&apos;s grief.</strong> The text never says
            what the &quot;good thing&quot; in him actually was. It simply states that dying now,
            young, and mourned, is the better fate compared to what is coming for everyone else who
            shares his father&apos;s name.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. A King Still Coming, and a Nation Already Sentenced (verses 14 to 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Ahijah&apos;s message does not stop with Jeroboam&apos;s own household. It widens out to the whole kingdom he built.</p>
        </div>
        <VerseQuote
          text="Moreover the LORD shall raise him up a king over Israel, who shall cut off the house of Jeroboam that day: but what? even now."
          reference="1 Kings 14:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 This king is not named yet. The text only promises that the work of cutting off
            Jeroboam&apos;s line will be finished by someone else&apos;s hand, and that the timeline
            is close rather than distant. The chapters that follow 1 Kings 14 answer exactly who
            that king turns out to be.
          </p>
        </div>
        <VerseQuote
          text="For the LORD shall smite Israel, as a reed is shaken in the water, and he shall root up Israel out of this good land, which he gave to their fathers, and shall scatter them beyond the river, because they have made their groves, provoking the LORD to anger. And he shall give Israel up because of the sins of Jeroboam, who did sin, and who made Israel to sin."
          reference="1 Kings 14:15 and 16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            &quot;Groves&quot; refers to wooden cult poles associated with Canaanite fertility
            worship, standing objects set up beside altars that had nothing to do with the LORD.
            📌 <strong>This is the first time in the book of Kings that exile beyond the river is
            spoken aloud as a real future, centuries before it happens.</strong> The reason given
            is not vague. It is Jeroboam&apos;s own sin, repeated by a whole nation he taught to
            copy it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The Child Dies, Jeroboam Dies, and Judah Starts Looking the Same (verses 17 to 24)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The word spoken in Shiloh comes true the moment the journey home ends.</p>
        </div>
        <VerseQuote
          text="And Jeroboam's wife arose, and departed, and came to Tirzah: and when she came to the threshold of the door, the child died;"
          reference="1 Kings 14:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The timing is exact to the word Ahijah spoke. Verses 18 to 20 close out Jeroboam&apos;s
            own story quickly: Israel mourns the boy as promised, and after twenty two years on the
            throne, Jeroboam himself dies, with his son Nadab taking his place.
          </p>
        </div>
        <VerseQuote
          text="And the days which Jeroboam reigned were two and twenty years: and he slept with his fathers, and Nadab his son reigned in his stead."
          reference="1 Kings 14:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Then the chapter pivots south, and the parallel is impossible to miss.
          </p>
        </div>
        <VerseQuote
          text="And Rehoboam the son of Solomon reigned in Judah. Rehoboam was forty and one years old when he began to reign, and he reigned seventeen years in Jerusalem, the city which the LORD did choose out of all the tribes of Israel, to put his name there. And his mother's name was Naamah an Ammonitess."
          reference="1 Kings 14:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Jerusalem is named here as the city God chose, a direct contrast with the two calf
            altars Jeroboam built on his own authority at the other end of the land. Judah has the
            right city and the right line. What it does with that advantage is a different matter
            entirely.
          </p>
        </div>
        <VerseQuote
          text="And Judah did evil in the sight of the LORD, and they provoked him to jealousy with their sins which they had committed, above all that their fathers had done. For they also built them high places, and images, and groves, on every high hill, and under every green tree. And there were also sodomites in the land: and they did according to all the abominations of the nations which the LORD cast out before the children of Israel."
          reference="1 Kings 14:22 to 24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Judah&apos;s sin list reads almost identically to the idolatry Ahijah just
            condemned in Israel.</strong> &quot;Sodomites&quot; in this context most likely refers
            to male cult prostitutes tied to the same Canaanite fertility worship behind the high
            places and groves, not a general moral statement standing on its own. Having the right
            city, the right temple, and David&apos;s own bloodline did not keep Judah from copying
            the very sins the north was just judged for.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. Shishak&apos;s Raid, and Brass Where Gold Used to Be (verses 25 to 31)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The consequence for Judah does not wait generations. It arrives within Rehoboam&apos;s own fifth year.</p>
        </div>
        <VerseQuote
          text="And it came to pass in the fifth year of king Rehoboam, that Shishak king of Egypt came up against Jerusalem: And he took away the treasures of the house of the LORD, and the treasures of the king's house; he even took away all: and he took away all the shields of gold which Solomon had made."
          reference="1 Kings 14:25 and 26"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Shishak is widely identified by historians with Pharaoh Shoshenq I of Egypt, whose own
            record of a military campaign into Canaan is carved on a temple wall at Karnak, giving
            this invasion rare outside confirmation for an event this early in the Bible. The
            golden shields he carries off are the very ones{" "}
            <ArticleLink href="/blog/1-kings-10-explained">
              1 Kings 10 describes Solomon having made at the height of his wealth
            </ArticleLink>
            . Within one generation, Solomon&apos;s gold leaves the country in an enemy king&apos;s
            hands.
          </p>
        </div>
        <VerseQuote
          text="And king Rehoboam made in their stead brasen shields, and committed them unto the hands of the chief of the guard, which kept the door of the king's house."
          reference="1 Kings 14:27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Brass in place of gold is the chapter&apos;s own quiet picture of
            decline.</strong> The guard still carries shields through the same doorway on the same
            schedule, so from a distance nothing looks different. Up close, every shield in the
            king&apos;s house is now a cheaper substitute for what Solomon&apos;s reign once had.
          </p>
        </div>
        <VerseQuote text="And there was war between Rehoboam and Jeroboam all their days." reference="1 Kings 14:30" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The two kings whose stories this chapter has just told side by side never find peace
            with each other. The split that began in{" "}
            <ArticleLink href="/blog/1-kings-11-explained">1 Kings 11</ArticleLink>{" "}
            hardens into a standing, ongoing hostility that outlasts this chapter entirely.
          </p>
        </div>
        <VerseQuote
          text="And Rehoboam slept with his fathers, and was buried with his fathers in the city of David. And his mother's name was Naamah an Ammonitess. And Abijam his son reigned in his stead."
          reference="1 Kings 14:31"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The chapter ends the way it treats both kings: plainly, without ceremony, each one
            simply handing his throne to a son and leaving the same unresolved split for the next
            generation to inherit.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Kings 14 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Was it fair for Jeroboam&apos;s son to die for his father&apos;s sin?</strong>{" "}
            What the text says: verse 12 states the child will die the moment his mother reaches
            home, with no sin of the child&apos;s own named as the cause. How this is read: most
            readers note that the death functions as the confirming sign of Ahijah&apos;s word
            rather than as personal punishment for the boy, and that verse 13 goes out of its way to
            give him the one honorable burial in the whole doomed household, which the text frames
            as a kind of mercy rather than an afterthought.
          </p>
          <p>
            <strong>Why does the text use such a crude phrase as &quot;him that pisseth against
            the wall&quot;?</strong> What the text says: verse 10 uses this exact idiom to describe
            the totality of the coming judgment. How this is read: Hebrew idiom of this period used
            blunt, physical language for emphasis in a way that reads as shocking in English
            translation. The phrase simply means every male descendant, used here to make the scope
            of the judgment impossible to soften or misread.
          </p>
          <p>
            <strong>Did Shishak&apos;s invasion of Jerusalem really happen outside the Bible&apos;s
            own account?</strong> What the text says: verse 25 names Shishak king of Egypt coming
            up against Jerusalem in Rehoboam&apos;s fifth year. How this is read: most historians
            identify this Shishak with Pharaoh Shoshenq I, whose own inscription at Karnak lists a
            campaign through the region, making this one of the clearer points of contact between
            the Old Testament narrative and an outside ancient record, even though the Egyptian
            inscription does not single out Jerusalem by name the way 1 Kings 14 does.
          </p>
          <p>
            <strong>Why does Judah&apos;s sin in verses 22 to 24 sound almost identical to what was
            just condemned in Israel?</strong> What the text says: the same language of high
            places, images, and groves appears for both kingdoms within a few verses of each other.
            How this is read: the parallel appears deliberate. Having the chosen city, the chosen
            temple, and David&apos;s own bloodline did not make Judah immune to the same idolatry
            just judged in the north, and the shared language invites the reader to judge both
            kingdoms by the same standard rather than treating Judah as automatically safer.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Kings 14
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Kings 14:6</h3>
        <VerseQuote
          text="And it was so, when Ahijah heard the sound of her feet, as she came in at the door, that he said, Come in, thou wife of Jeroboam; why feignest thou thyself to be another? for I am sent to thee with heavy tidings."
          reference="1 Kings 14:6"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A blind prophet exposes a disguise before a word is spoken, proof that the real obstacle
          to hiding from God was never a man&apos;s eyesight.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Kings 14:9</h3>
        <VerseQuote
          text="But hast done evil above all that were before thee: for thou hast gone and made thee other gods, and molten images, to provoke me to anger, and hast cast me behind thy back:"
          reference="1 Kings 14:9"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verdict stated in plain terms, naming a deliberate choice to turn away from God
          rather than an accidental drift.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Kings 14:13</h3>
        <VerseQuote
          text="And all Israel shall mourn for him, and bury him: for he only of Jeroboam shall come to the grave, because in him there is found some good thing toward the LORD God of Israel in the house of Jeroboam."
          reference="1 Kings 14:13"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The one note of mercy inside a chapter of judgment, an honest grave offered to a child in
          a house marked for a dishonorable end.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Kings 14:16</h3>
        <VerseQuote
          text="And he shall give Israel up because of the sins of Jeroboam, who did sin, and who made Israel to sin."
          reference="1 Kings 14:16"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Exile spoken aloud centuries before it happens, traced back to one king&apos;s own choices
          spreading through a whole nation.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Kings 14:26</h3>
        <VerseQuote
          text="And he took away the treasures of the house of the LORD, and the treasures of the king's house; he even took away all: and he took away all the shields of gold which Solomon had made."
          reference="1 Kings 14:26"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Solomon&apos;s famous gold leaving the country in a foreign king&apos;s hands, within one
          generation of his own son taking the throne.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Kings 14
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 1 Kings 14?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jeroboam sends his wife in disguise to the prophet Ahijah to ask about their sick son, and
          Ahijah pronounces judgment on Jeroboam&apos;s entire house, confirmed when the child dies
          the moment she returns home. The chapter then shifts to Judah, where Rehoboam&apos;s reign
          falls into the same idolatry, and Egypt&apos;s king Shishak strips Jerusalem&apos;s
          treasures in response.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Jeroboam disguise his wife instead of going himself?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text never states his exact reasoning, but sending his wife in disguise let him seek
          an honest answer from a true prophet of the LORD without personally facing the man whose
          earlier warnings he had already ignored for two chapters.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How did Ahijah know who was at the door if he was blind?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 5 says the LORD told him directly, ahead of her arrival, exactly who was coming and
          why. His physical blindness was never the real safeguard against the disguise working.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Jeroboam&apos;s son have to die?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text presents his death as the sign confirming Ahijah&apos;s word against the whole
          house of Jeroboam, timed exactly to the moment his mother returned home, rather than as a
          punishment for anything the child himself did.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Shishak?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Shishak was the king of Egypt who invaded Judah and stripped Jerusalem&apos;s treasures in
          Rehoboam&apos;s fifth year. Most historians identify him with Pharaoh Shoshenq I, whose own
          inscription at Karnak records a military campaign through the region.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is Abijah, Jeroboam&apos;s son in this chapter, the same as Abijam, Rehoboam&apos;s son?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No, and the similar names make them easy to confuse. Abijah is the sick child who dies in
          verses 1 through 17. Abijam is a different person entirely, Rehoboam&apos;s son in Judah,
          who takes his father&apos;s throne in verse 31.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What are the groves mentioned in this chapter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Groves refers to wooden cult poles connected to Canaanite fertility worship, set up beside
          pagan altars. Both Israel in verse 15 and Judah in verse 23 are said to have built them.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does Judah get judged the same way as Israel in this chapter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verses 22 to 24 describe Judah building the same kind of high places, images, and groves
          that Jeroboam was just condemned for. Having the right city and bloodline did not exempt
          Judah from copying the same sin.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Does this chapter prove the Bible is historically accurate?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It does not prove every detail on its own, but Shishak&apos;s campaign being independently
          recorded in Egypt gives this particular account a rare outside point of contact, which is
          why historians treat it as one of the more clearly corroborated events in the early
          history of the kingdoms.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does 1 Kings 14 connect to the rest of the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 14&apos;s promise of a coming king who will finish cutting off Jeroboam&apos;s house
          is answered later in 1 Kings, when{" "}
          <ArticleLink href="/blog/1-kings-13-explained">
            the pattern of unanswered warnings this chapter closes out
          </ArticleLink>{" "}
          finally runs its course under Jeroboam&apos;s own son.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Kings 14 closes one account and quietly opens another, in two kingdoms that look less different from each other than either king would like to admit.</p>
          <p>
            📌 <strong>A disguise cannot hide anything from the God who already told His prophet
            who was coming.</strong> Jeroboam&apos;s plan to get an answer without being seen failed
            before his wife ever opened her mouth.
          </p>
          <p>
            📌 <strong>Judgment that has already been spoken does not need a second warning to
            arrive.</strong> Nothing new was said to Jeroboam in this chapter. The sentence from
            1 Kings 13 simply came due.
          </p>
          <p>
            📌 <strong>The right address does not excuse the wrong worship.</strong> Judah had
            Jerusalem, the temple, and David&apos;s own line, and still built the same high places
            and groves that had just brought judgment on the north.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Think of a warning you have already received and quietly set aside, and ask whether you
            are waiting for a second one that was never going to come.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
