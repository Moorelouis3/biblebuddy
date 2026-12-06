import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-kings-6-explained", {
  title: "2 Kings 6 Explained: Elisha's Axe Head and the Horses of Fire",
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

export default function TwoKingsSixExplainedPage() {
  return (
    <BlogPostShell
      slug="2-kings-6-explained"
      title={<>📖 2 Kings 6 Explained: Elisha&apos;s Axe Head and the Horses of Fire</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>An iron axe head sinks to the bottom of a river, and a borrowed tool becomes a crisis.</p>
            <p>A whole army, with horses and chariots, surrounds one small city at night to capture one unarmed man.</p>
            <p>
              <strong>2 Kings 6 explained</strong> moves through three very different scenes that all turn on
              the same truth: God sees what is about to happen long before anyone else does, and He is never
              as outmatched as a situation looks. A floating axe head, an invisible army of protection at
              Dothan, and a famine so severe inside Samaria&apos;s walls that it drives two mothers to the
              unthinkable, all sit inside this one chapter.
            </p>
            <p>Maybe you have felt surrounded by something you could not see a way out of.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Elisha ask a simple question instead of just speaking a miracle over the lost axe head?</li>
            <li>❓ What are the horses and chariots of fire the servant suddenly sees at Dothan?</li>
            <li>❓ Why does Elisha show mercy to soldiers who came to kill him?</li>
            <li>❓ Why does a chapter about God&apos;s protection end with cannibalism inside a besieged city?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>The same prophet who asks a workman what he already owns is the one whose servant
              gets to see an army of fire that was there the whole time.</strong>
            </p>
            <p>
              This walkthrough moves through the whole chapter in order: the floating axe head, Elisha
              secretly saving the king of Israel from ambush after ambush, the king of Syria&apos;s hunt for a
              spy who never existed, Dothan surrounded, blinded soldiers led to Samaria instead of death, mercy
              shown to a defeated enemy, and the famine that follows when a bigger army finally comes.
            </p>
            <p>Read slowly. The last ten verses of this chapter are some of the hardest to sit with in all of Kings.</p>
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
            <ArticleLink href="/blog/2-kings-5-explained">2 Kings 5</ArticleLink> ended with two very different
            men carrying leprosy. Naaman, the Syrian general, walked away clean after obeying Elisha and
            humbling himself in the Jordan. Gehazi, Elisha&apos;s own servant, walked away a leper after lying
            to steal a reward his master had refused twice. Syria had just lost its most honored commander to
            faith in Israel&apos;s God.
          </p>
          <p>
            2 Kings 6 does not explain whether that loss provoked what happens next, but the timing fits.
            Syria&apos;s raids against Israel continue, and this time the conflict reaches all the way to
            Elisha&apos;s own doorstep and then to the gates of Samaria itself. Elisha is still carrying the
            double portion of Elijah&apos;s spirit he received in{" "}
            <ArticleLink href="/blog/2-kings-2-explained">2 Kings 2</ArticleLink>, and this chapter shows that
            inheritance tested against something bigger than one sick general: an entire foreign army.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Kings 6 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. The Axe Head That Could Not Sink (verses 1 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens on the most ordinary kind of problem in the whole book of Kings: a construction project that has outgrown its space.</p>
        </div>
        <VerseQuote
          text="And the sons of the prophets said unto Elisha, Behold now, the place where we dwell with thee is too strait for us. Let us go, we pray thee, unto Jordan, and take thence every man a beam, and let us make us a place there, where we may dwell. And he answered, Go ye."
          reference="2 Kings 6:1 and 2"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The sons of the prophets are the same community first named back in 2 Kings 2, groups of men
            who studied and served under Elijah and now Elisha. Elisha agrees to join them, and one borrowed
            tool turns the trip into a crisis.
          </p>
        </div>
        <VerseQuote
          text="But as one was felling a beam, the axe head fell into the water: and he cried, and said, Alas, master! for it was borrowed."
          reference="2 Kings 6:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Iron tools were expensive in this period, and a man who lost a borrowed one could owe a debt he
            could not easily cover. His cry is not over a splinter. It is over a bill he cannot pay.
          </p>
        </div>
        <VerseQuote
          text="And the man of God said, Where fell it? And he shewed him the place. And he cut down a stick, and cast it in thither; and the iron did swim. Therefore said he, Take it up to thee. And he put out his hand, and took it."
          reference="2 Kings 6:6 and 7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Elisha&apos;s first question is not a prayer. It is &quot;Where fell it,&quot; the same
            kind of plain, practical question he asked the widow in the last chapter.</strong> He needs the
            exact spot before anything else happens. A stick goes in, and iron, which should sink, floats
            instead.
          </p>
          <p>
            No fanfare marks the miracle. The text spends more words on the workman losing the axe head than
            on Elisha recovering it. God&apos;s power here fixes a small man&apos;s small, embarrassing debt,
            not a national crisis, and the chapter treats that as worth recording at all.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. A War Fought With Secrets Elisha Already Knew (verses 8 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The scale of the chapter jumps immediately from one lost tool to an entire war.</p>
        </div>
        <VerseQuote
          text="Then the king of Syria warred against Israel, and took counsel with his servants, saying, In such and such a place shall be my camp."
          reference="2 Kings 6:8"
        />
        <VerseQuote
          text="And the man of God sent unto the king of Israel, saying, Beware that thou pass not such a place; for thither the Syrians are come down. And the king of Israel sent to the place which the man of God told him and warned him of, and saved himself there, not once nor twice."
          reference="2 Kings 6:9 and 10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 &quot;Not once nor twice&quot; means this already happened repeatedly before the king of Syria
            noticed a pattern. Every time Syria plans an ambush, word reaches Israel&apos;s king first, and
            the text never says Elisha has a spy inside the Syrian camp. He simply knows.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. The King of Syria&apos;s Hunt for a Spy Who Was Never There (verses 11 to 14)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Convinced someone on his own staff is leaking his plans, the king of Syria demands an answer.</p>
        </div>
        <VerseQuote
          text="Therefore the heart of the king of Syria was sore troubled for this thing; and he called his servants, and said unto them, Will ye not shew me which of us is for the king of Israel? And one of his servants said, None, my lord, O king: but Elisha, the prophet that is in Israel, telleth the king of Israel the words that thou speakest in thy bedchamber."
          reference="2 Kings 6:11 and 12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>A servant of a foreign king, who has never met Elisha, already understands something
            about Israel&apos;s God that most of Israel&apos;s own kings in this book never fully grasp.</strong>{" "}
            Nothing spoken in private, even in a bedchamber in Damascus, is actually private from the LORD.
          </p>
          <p>The king does not repent. He plans to remove the problem by force.</p>
        </div>
        <VerseQuote
          text="And he said, Go and spy where he is, that I may send and fetch him. And it was told him, saying, Behold, he is in Dothan. Therefore sent he thither horses, and chariots, and a great host: and they came by night, and compassed the city about."
          reference="2 Kings 6:13 and 14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Dothan sits north of Shechem on a major route, the same region Genesis names as the place
            Joseph&apos;s own brothers sold him to traders centuries earlier. A great host, horses and chariots
            included, now surrounds that same small town, at night, to capture a single unarmed prophet.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Surrounded at Dothan, and Eyes Opened to What Was Already There (verses 15 to 17)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elisha&apos;s own servant is the first one to see the danger, and the only thing he can see at first.</p>
        </div>
        <VerseQuote
          text="And when the servant of the man of God was risen early, and gone forth, behold, an host compassed the city both with horses and chariots. And his servant said unto him, Alas, my master! how shall we do?"
          reference="2 Kings 6:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 His panic is reasonable. A trained army has surrounded a town overnight, and he can count exactly
            how outnumbered they are. Elisha&apos;s answer does not deny any of that.
          </p>
        </div>
        <VerseQuote
          text="And he answered, Fear not: for they that be with us are more than they that be with them."
          reference="2 Kings 6:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Elisha is not guessing or simply trying to calm a frightened young man.</strong> He is
            describing something real that the servant cannot yet see. So Elisha does not argue him out of his
            fear. He prays for his servant&apos;s sight to catch up to reality.
          </p>
        </div>
        <VerseQuote
          text="And Elisha prayed, and said, LORD, I pray thee, open his eyes, that he may see. And the LORD opened the eyes of the young man; and he saw: and, behold, the mountain was full of horses and chariots of fire round about Elisha."
          reference="2 Kings 6:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Horses and chariots of fire already surrounded Elisha before the servant ever saw them. Nothing
            new arrives in this verse. A veil comes off instead. It is hard to miss the echo of{" "}
            <ArticleLink href="/blog/who-was-elijah">Elijah&apos;s</ArticleLink> own chariot of fire in{" "}
            <ArticleLink href="/blog/2-kings-2-explained">2 Kings 2</ArticleLink>, though that chariot carried
            one man away, while this one simply stands guard. The pattern underneath both scenes is the same:
            fire that belongs to heaven, present exactly where God&apos;s servant needs it most.
          </p>
          <p>
            Psalm 34 describes this as an ordinary promise, not a one time exception made for a famous prophet.
          </p>
        </div>
        <VerseQuote
          text="The angel of the LORD encampeth round about them that fear him, and delivereth them."
          reference="Psalm 34:7"
        />

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Blinded Eyes, a Long Walk, and a Feast Instead of a Blade (verses 18 to 23)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With the army visible and closing in, Elisha prays again, this time for the opposite kind of sight.</p>
        </div>
        <VerseQuote
          text="And when they came down to him, Elisha prayed unto the LORD, and said, Smite this people, I pray thee, with blindness. And he smote them with blindness according to the word of Elisha."
          reference="2 Kings 6:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Whatever this blindness actually was, it clearly was not a total loss of sight. The men can still
            walk, follow a voice, and travel for miles. The text itself points toward confusion about where
            they are and who is leading them, more than total darkness.
          </p>
        </div>
        <VerseQuote
          text="And Elisha said unto them, This is not the way, neither is this the city: follow me, and I will bring you to the man whom ye seek. But he led them to Samaria."
          reference="2 Kings 6:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Every single word Elisha says here is true. Dothan really is not Samaria. He really is the man
            they seek. He really does bring them to him. Yet nobody reading this verse thinks the Syrian
            soldiers understood what was actually happening to them.
          </p>
        </div>
        <VerseQuote
          text="And it came to pass, when they were come into Samaria, that Elisha said, LORD, open the eyes of these men, that they may see. And the LORD opened their eyes, and they saw; and, behold, they were in the midst of Samaria."
          reference="2 Kings 6:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>An entire armed force now stands helpless inside the capital city of the people they came to attack. Israel&apos;s king sees an opportunity he has clearly been waiting for.</p>
        </div>
        <VerseQuote
          text="And the king of Israel said unto Elisha, when he saw them, My father, shall I smite them? shall I smite them?"
          reference="2 Kings 6:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Calling Elisha &quot;my father&quot; is a title of respect and dependence, not family. The king
            asks twice in one breath, the way someone asks when they already expect yes. Elisha&apos;s answer
            refuses him.
          </p>
        </div>
        <VerseQuote
          text="And he answered, Thou shalt not smite them: wouldest thou smite those whom thou hast taken captive with thy sword and with thy bow? set bread and water before them, that they may eat and drink, and go to their master."
          reference="2 Kings 6:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Israel did not capture this army with a sword or a bow, so Israel does not get to treat
            them like a battlefield victory.</strong> God&apos;s mercy delivered them into this position. Killing
            helpless men God disarmed would turn grace into something it was never meant to be.
          </p>
        </div>
        <VerseQuote
          text="And he prepared great provision for them: and when they had eaten and drunk, he sent them away, and they went to their master. So the bands of Syria came no more into the land of Israel."
          reference="2 Kings 6:23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ✅ A feast ends a kidnapping attempt, and it works. The small border raids stop, at least for a
            season, because mercy accomplished what another battle probably would not have. Centuries later
            Paul describes the exact same strategy as something every believer is called to practice.
          </p>
        </div>
        <VerseQuote
          text="Therefore if thine enemy hunger, feed him; if he thirst, give him drink: for in so doing thou shalt heap coals of fire on his head."
          reference="Romans 12:20"
        />

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Famine Behind Closed Gates (verses 24 to 29)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The small raiding bands stop, but the chapter does not end on that relief. A far larger threat
            follows.
          </p>
        </div>
        <VerseQuote
          text="And it came to pass after this, that Benhadad king of Syria gathered all his host, and went up, and besieged Samaria. And there was a great famine in Samaria: and, behold, they besieged it, until an ass's head was sold for fourscore pieces of silver, and the fourth part of a cab of dove's dung for five pieces of silver."
          reference="2 Kings 6:24 and 25"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ &quot;Fourscore&quot; means eighty. The cab was one of the smallest everyday measures in Israel,
            so a mere quarter of one, of something normally worthless, still cost five pieces of silver.
            Donkeys were considered unclean animals under the law, and the head was the least edible part of
            one. People inside Samaria are paying a fortune for food nobody would have touched before the siege
            began.
          </p>
        </div>
        <VerseQuote
          text="And as the king of Israel was passing by upon the wall, there cried a woman unto him, saying, Help, my lord, O king. And he said, If the LORD do not help thee, whence shall I help thee? out of the barnfloor, or out of the winepress?"
          reference="2 Kings 6:26 and 27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The barnfloor and the winepress are the two places grain and wine normally come from, and both
            are empty. The king is not dodging her. He genuinely has nothing left to give.
          </p>
        </div>
        <VerseQuote
          text="And the king said unto her, What aileth thee? And she answered, This woman said unto me, Give thy son, that we may eat him to day, and we will eat my son to morrow. So we boiled my son, and did eat him: and I said unto her on the next day, Give thy son, that we may eat him: and she hath hid her son."
          reference="2 Kings 6:28 and 29"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Deuteronomy warned, generations earlier, that a prolonged siege on an unfaithful nation could
            drive its people to exactly this horror. Reading that warning as ancient legal language is one
            thing. Reading it carried out, inside the king&apos;s own capital, in two sentences, is another.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. A King&apos;s Rage and a Door Elisha Already Ordered Shut (verses 30 to 33)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The king&apos;s reaction reveals something he had been hiding under his own royal robes.</p>
        </div>
        <VerseQuote
          text="And it came to pass, when the king heard the words of the woman, that he rent his clothes; and he passed by upon the wall, and the people looked, and, behold, he had sackcloth within upon his flesh."
          reference="2 Kings 6:30"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Sackcloth was worn for mourning or urgent prayer. The king had already been secretly grieving or
            pleading with God under his own clothes, long before this one woman&apos;s story broke him in
            public. Whatever private appeal he was making, it did not stop him from turning his anger somewhere
            else entirely.
          </p>
        </div>
        <VerseQuote
          text="Then he said, God do so and more also to me, if the head of Elisha the son of Shaphat shall stand on him this day."
          reference="2 Kings 6:31"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The king blames the one man in the city who has repeatedly protected him, instead of the
            army camped outside his own gates.</strong> Elisha, already aware of the order before any
            messenger arrives, prepares his household.
          </p>
        </div>
        <VerseQuote
          text="But Elisha sat in his house, and the elders sat with him; and the king sent a man from before him: but ere the messenger came to him, he said to the elders, See ye how this son of a murderer hath sent to take away mine head? look, when the messenger cometh, shut the door, and hold him fast at the door: is not the sound of his master's feet behind him?"
          reference="2 Kings 6:32"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Elisha knows the order, the messenger, and the fact that the king himself is walking right behind
            him, all before anyone tells him a single word. That same prophetic knowledge opened this chapter
            with a king&apos;s private bedchamber. It closes the chapter the same way.
          </p>
        </div>
        <VerseQuote
          text="And while he yet talked with them, behold, the messenger came down unto him: and he said, Behold, this evil is of the LORD; what should I wait for the LORD any longer?"
          reference="2 Kings 6:33"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ The chapter ends mid sentence, in the middle of a conversation the very next chapter continues
            without a pause. Scripture&apos;s chapter breaks were added centuries later for reference, not to
            mark a clean ending, and this is one of the clearest places that shows it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Kings 6 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Did Elisha lie to the Syrian soldiers when he led them to Samaria?</strong> What the text
            says: verse 19 has Elisha say &quot;this is not the way, neither is this the city,&quot; and he
            does lead them straight to himself, exactly as he told them. How this is read: every sentence
            Elisha speaks checks out as true, yet the men clearly did not understand they were being led into
            the enemy capital. Many readers conclude this is deception without a technical lie, a withholding
            of the full picture rather than a false statement, used here against men who came at night with an
            army to kill a prophet. Scripture never treats Elisha&apos;s action as wrongdoing, and the outcome,
            a captured army fed and sent home unharmed, is mercy rather than harm.
          </p>
          <p>
            <strong>Was the blindness in verse 18 total blindness, or something closer to confusion?</strong>{" "}
            What the text says: the same word describes Elisha smiting the men with blindness in verse 18, yet
            those same men walk, follow his voice, and travel a real distance to Samaria without stumbling or
            needing to be carried. How this is read: many Bible teachers read this as a disabling of
            recognition and direction rather than total loss of sight, since the men clearly retain enough
            sight to function and simply cannot tell where they are or who is guiding them. Scripture does not
            explain the mechanism further, so this reading fits the available details better than certainty
            about exactly what changed in their eyes.
          </p>
          <p>
            <strong>Does &quot;this evil is of the LORD&quot; in verse 33 mean God caused the famine on
            purpose?</strong> What the text says: the king, through his messenger, states plainly that this
            evil is of the LORD and asks why he should wait any longer. How this is read: the king is speaking
            his own conclusion, not a verdict Scripture confirms as accurate. Deuteronomy had already warned
            that persistent unfaithfulness could bring exactly this kind of siege and famine as a consequence
            of broken covenant, which is different from God delighting in the suffering itself. The king uses
            the statement to justify giving up on God entirely and killing His prophet, which is the opposite
            of the response that warning was meant to produce.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Kings 6
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Kings 6:16</h3>
        <VerseQuote
          text="And he answered, Fear not: for they that be with us are more than they that be with them."
          reference="2 Kings 6:16"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Spoken while the enemy army is still fully visible and the help is not. Elisha&apos;s confidence was
          never based on what he could count, only on who he knew was already present.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Kings 6:17</h3>
        <VerseQuote
          text="And the LORD opened the eyes of the young man; and he saw: and, behold, the mountain was full of horses and chariots of fire round about Elisha."
          reference="2 Kings 6:17"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Protection that was already there the whole time, waiting only on a prayer to reveal it. Fear
          usually sees the visible threat first and the real help last, if at all.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Kings 6:22</h3>
        <VerseQuote
          text="Thou shalt not smite them: wouldest thou smite those whom thou hast taken captive with thy sword and with thy bow? set bread and water before them, that they may eat and drink, and go to their master."
          reference="2 Kings 6:22"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A captured enemy army gets a meal instead of a blade, because the victory belonged to God&apos;s
          mercy, not Israel&apos;s sword. Nobody gets to treat a gift like a trophy they earned.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Kings 6:27</h3>
        <VerseQuote
          text="If the LORD do not help thee, whence shall I help thee? out of the barnfloor, or out of the winepress?"
          reference="2 Kings 6:27"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king with real power, standing in front of a starving woman, with genuinely nothing left to give
          her. Famine strips away every human solution until only God&apos;s is left.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Kings 6:33</h3>
        <VerseQuote
          text="Behold, this evil is of the LORD; what should I wait for the LORD any longer?"
          reference="2 Kings 6:33"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A king one chapter and a famine away from giving up on God entirely, about to hear an answer in the
          next chapter he never expects.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Kings 6
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 2 Kings 6?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Elisha makes a borrowed axe head float so it can be recovered, repeatedly warns the king of Israel
          about Syrian ambushes, and the king of Syria sends an army to capture him at Dothan. Elisha&apos;s
          servant sees horses and chariots of fire protecting them, the Syrian army is struck with confusion
          and led to Samaria instead of killed, and the chapter ends with a severe famine during a later siege
          of Samaria that drives two mothers to cannibalism and the king to threaten Elisha&apos;s life.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Elisha make the axe head float instead of just telling the man to buy a new one?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The man had borrowed the tool and could not afford to replace it, so a new axe head would not have
          solved his actual problem. Elisha restores the exact borrowed item, which fully resolves the debt
          rather than creating a different one.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Where was Dothan, and why does it matter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Dothan sat north of Shechem along a major travel route, the same region where Joseph&apos;s brothers
          sold him into slavery generations earlier. It was significant enough a location to be worth a king
          sending horses, chariots, and a great host to surround it for one man.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Elisha lie to the Syrian soldiers when he led them to Samaria?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Every sentence he speaks to them is technically true, but the men clearly did not understand what was
          actually happening. Most readers see this as deception without a false statement, aimed at an army
          that came at night to kill a prophet, and the result was mercy rather than harm.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Were the Syrian soldiers actually blind, or just confused?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The text says they were struck with blindness, yet they walk and follow Elisha&apos;s voice for miles
          without difficulty. Many Bible teachers read this as a loss of recognition and direction rather than
          total loss of sight, since the men clearly keep enough sight to travel safely.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Elisha show mercy to soldiers who came to kill him?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Elisha points out that Israel never actually captured this army by force. God disarmed them through
          the miracle, so Israel has no right to treat defenseless, God delivered captives as a battlefield
          trophy. Feeding them and sending them home ends the immediate conflict instead of escalating it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;they that be with us are more than they that be with them&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Elisha is describing an unseen reality, the horses and chariots of fire already surrounding him,
          before his servant can see any of it himself. The statement is not encouragement detached from fact.
          It is a description of something real that only becomes visible once God opens the servant&apos;s
          eyes.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does the fire at Dothan connect to the chariot of fire in 2 Kings 2?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Both scenes involve fire belonging to heaven, present exactly where it is needed. The chariot in{" "}
          <ArticleLink href="/blog/2-kings-2-explained">2 Kings 2</ArticleLink> carries{" "}
          <ArticleLink href="/blog/who-was-elijah">Elijah</ArticleLink> away, while the horses and chariots at
          Dothan stand guard around Elisha instead, but both show the same kind of protection operating just
          outside what human eyes can normally see.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was the famine in Samaria so severe that people ate a donkey&apos;s head?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Benhadad&apos;s siege cut off Samaria&apos;s food supply so completely that donkey meat, from an
          animal considered unclean and normally never eaten, became available at a staggering price. The
          barnfloor and winepress, Samaria&apos;s normal sources of grain and wine, were both already empty by
          the time the siege reached this point.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;this evil is of the LORD&quot; mean in verse 33?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The king is stating his own conclusion that God caused the famine, and using it to justify giving up
          and killing Elisha. Deuteronomy had long warned that persistent unfaithfulness could bring exactly
          this kind of siege as a consequence, which is different from treating the suffering as something God
          simply delighted in sending.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Kings 6 refuses to let one single feeling carry the whole chapter.</p>
          <p>
            📌 <strong>The horses and chariots of fire were already surrounding Elisha before his servant ever
            saw them.</strong> Fear sees the visible threat first. Faith asks God to open its eyes to what was
            already true the entire time.
          </p>
          <p>
            📌 <strong>Mercy toward a defeated enemy is not weakness.</strong> Elisha refused to let a
            God given victory turn into a massacre, and that single choice bought real peace, at least for a
            season.
          </p>
          <p>
            📌 <strong>Not every chapter ends with the famine solved.</strong> Samaria&apos;s king blamed God
            and reached for Elisha&apos;s life in the very same breath, a reminder that even real suffering
            does not justify giving up on the only one who can actually help.
          </p>
          <p>So here is your one next step.</p>
          <p>
            The next time you feel surrounded by something you cannot see a way out of, ask God to open your
            eyes to whatever is already true around you, the way Elisha prayed for his servant at Dothan.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
