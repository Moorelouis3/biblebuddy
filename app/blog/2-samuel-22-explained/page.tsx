import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-samuel-22-explained", {
  title: "2 Samuel 22 Explained: David's Song of Deliverance",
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

export default function TwoSamuelTwentyTwoExplainedPage() {
  return (
    <BlogPostShell
      slug="2-samuel-22-explained"
      title={<>📖 2 Samuel 22 Explained: David&apos;s Song of Deliverance</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>No battle happens in this chapter. No one dies. No one begs for their life.</p>
            <p>
              <strong>2 Samuel 22 explained</strong> is a song, fifty one verses long, and David sings
              it looking backward over a whole life of being chased, cornered, and somehow still
              standing. He calls God a rock, a fortress, a shield, a high tower, and a lamp, piling
              title on top of title as if one word was never going to cover what actually happened to
              him. Then he describes God coming down to rescue him in language so violent, earthquake,
              smoke, fire, darkness splitting apart, that it reads nothing like a quiet thank you note.
            </p>
            <p>Maybe you have survived something and found that ordinary words felt too small to describe how close it actually was.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does David need seven or eight different names just to describe God?</li>
            <li>❓ Did God really shake the earth and ride a storm cloud to save one man?</li>
            <li>❓ How can David call himself righteous, after everything he actually did wrong?</li>
            <li>❓ And why does this song sit here, after a famine and four giants, instead of earlier?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter is David looking back at the whole shape of his rescue, not just
              one moment of it, and refusing to let any of it sound small.</strong>
            </p>
            <p>
              This walkthrough goes through the song in order: the opening wall of titles, the crisis
              that nearly ended him, the storm God rides down into it, the rescue itself, the reward
              for a clean life, the training for battle, the total defeat of every enemy, and the
              closing line that reaches past David&apos;s own name.
            </p>
            <p>Read it slowly, the way a song deserves. It was not written to be skimmed.</p>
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
            <ArticleLink href="/blog/2-samuel-21-explained">2 Samuel 21</ArticleLink> closed with a
            run of battles against Philistine giants from Gath, one of whom nearly killed David
            himself before his own men pulled him out of the fighting for good. Before that, a three
            year famine, seven executed descendants of Saul, and Rizpah&apos;s silent watch over her
            sons had already filled the chapter with grief most readers do not expect from a king who
            just finished two civil wars.
          </p>
          <p>
            2 Samuel 22 opens on none of that. The opening verse states plainly what the song actually
            is, and when David first sang it.
          </p>
        </div>
        <VerseQuote
          text="And David spake unto the LORD the words of this song in the day that the LORD had delivered him out of the hand of all his enemies, and out of the hand of Saul:"
          reference="2 Samuel 22:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 That heading points backward, past the giants, past the civil wars, all the way to
            Saul chasing David through the wilderness decades earlier. This is not a song about the
            fight the reader just finished reading. It is David stepping outside the timeline to sum
            up an entire life of being hunted.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Samuel 22 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A Wall of Titles, Then a Crisis Worth Them (verses 2 to 7)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David does not open with a request. He opens with a list of what God has already been to him.</p>
        </div>
        <VerseQuote
          text="And he said, The LORD is my rock, and my fortress, and my deliverer; The God of my rock; in him will I trust: he is my shield, and the horn of my salvation, my high tower, and my refuge, my saviour; thou savest me from violence."
          reference="2 Samuel 22:2 and 3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Count the titles: rock, fortress, deliverer, shield, horn of salvation, high
            tower, refuge, saviour.</strong> Eight names in two verses. A rock cannot be moved. A
            fortress cannot be stormed easily. A horn pictures an animal&apos;s weapon, strength that
            actually fights back. David is not decorating his praise. He is reaching for every image
            he has because one was never going to be enough for what he survived.
          </p>
          <p>Then he explains why he needed all eight of them.</p>
        </div>
        <VerseQuote
          text="When the waves of death compassed me, the floods of ungodly men made me afraid; The sorrows of hell compassed me about; the snares of death prevented me; In my distress I called upon the LORD, and cried to my God: and he did hear my voice out of his temple, and my cry did enter into his ears."
          reference="2 Samuel 22:5 to 7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Sorrows of hell</strong> here means the grave, the realm of the dead closing in,
            not a later doctrine of eternal punishment. David is describing something that felt like
            drowning and being hunted at the same time. The one thing he does in the middle of it is
            the one thing the whole song hangs on: he calls out, and God hears him from His own
            temple.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. God Comes Down in the Storm (verses 8 to 16)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The answer to that cry is not gentle. David describes it the way the rest of Scripture
            describes God showing up in power, with weather and fire doing the talking.
          </p>
        </div>
        <VerseQuote
          text="Then the earth shook and trembled; the foundations of heaven moved and shook, because he was wroth. There went up a smoke out of his nostrils, and fire out of his mouth devoured: coals were kindled by it."
          reference="2 Samuel 22:8 and 9"
        />
        <VerseQuote
          text="He bowed the heavens also, and came down; and darkness was under his feet. And he rode upon a cherub, and did fly: and he was seen upon the wings of the wind."
          reference="2 Samuel 22:10 and 11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 This is the same kind of language used for God meeting Israel at Sinai in{" "}
            <ArticleLink href="/blog/exodus-15-explained">the song Moses sang after the Red Sea</ArticleLink>,
            smoke, fire, a mountain bowing under weight it cannot hold. Nobody reads either song as a
            weather report. It is the only vocabulary strong enough for a holy God tearing into a
            crisis to get one man out of it.
          </p>
        </div>
        <VerseQuote
          text="He sent out arrows, and scattered them; lightning, and discomfited them. And the channels of the sea appeared, the foundations of the world were discovered, at the rebuking of the LORD, at the blast of the breath of his nostrils."
          reference="2 Samuel 22:15 and 16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The seabed shows itself and the whole earth lies exposed.</strong> Nothing stays
            hidden once God moves this way. The enemies closing in on David in verse 5 never had a
            chance against this.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Pulled Out of the Water, and Repaid for a Clean Life (verses 17 to 25)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            After the storm, the song finally gets personal again, and the rescue itself is almost
            gentle compared to what caused it.
          </p>
        </div>
        <VerseQuote
          text="He sent from above, he took me; he drew me out of many waters; He delivered me from my strong enemy, and from them that hated me: for they were too strong for me."
          reference="2 Samuel 22:17 and 18"
        />
        <VerseQuote
          text="He brought me forth also into a large place: he delivered me, because he delighted in me."
          reference="2 Samuel 22:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>A large place</strong> is the opposite of everything David had just been
            describing, cornered, drowning, hunted. The rescue is room to breathe, not just survival.
            Then David says something that stops a lot of readers.
          </p>
        </div>
        <VerseQuote
          text="The LORD rewarded me according to my righteousness: according to the cleanness of my hands hath he recompensed me. For I have kept the ways of the LORD, and have not wickedly departed from my God."
          reference="2 Samuel 22:21 and 22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ David is not claiming he never sinned. He is describing his loyalty during the specific
            years Saul hunted him, years in which he repeatedly refused to kill a king who was trying
            to kill him. Read against{" "}
            <ArticleLink href="/blog/1-samuel-24-explained">David sparing Saul in the cave</ArticleLink>{" "}
            and <ArticleLink href="/blog/1-samuel-26-explained">sparing him again in the camp at night</ArticleLink>,
            this claim lines up with the actual record. It is a statement about faithfulness under
            pressure, not a claim of sinless perfection.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. God Matches Whatever He Finds in You (verses 26 to 30)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David widens the thought from his own story into a rule about how God deals with anyone.</p>
        </div>
        <VerseQuote
          text="With the merciful thou wilt shew thyself merciful, and with the upright man thou wilt shew thyself upright. With the pure thou wilt shew thyself pure; and with the froward thou wilt shew thyself unsavoury."
          reference="2 Samuel 22:26 and 27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Froward means stubborn, twisted, unwilling to bend.</strong> David is not
            describing God changing His character. He is describing how the same God feels completely
            different depending on which direction a person is already facing, mercy meeting mercy,
            stubbornness meeting resistance.
          </p>
          <p>Then he credits God directly for strength that looks, on the surface, like his own.</p>
        </div>
        <VerseQuote
          text="For thou art my lamp, O LORD: and the LORD will lighten my darkness. For by thee I have run through a troop: by my God have I leaped over a wall."
          reference="2 Samuel 22:29 and 30"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 A lamp in total darkness does not just help you see a little better. It is the
            difference between finding the way out and not finding it at all. David will not let a
            single battle he won get filed away as his own doing.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Trained Hands, and a Weapon Broken (verses 31 to 37)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The song shifts into how God actually prepared David&apos;s body for the fighting, not
            just his heart for the trusting.
          </p>
        </div>
        <VerseQuote
          text="As for God, his way is perfect; the word of the LORD is tried: he is a buckler to all them that trust in him."
          reference="2 Samuel 22:31"
        />
        <VerseQuote
          text="He maketh my feet like hinds' feet: and setteth me upon my high places. He teacheth my hands to war; so that a bow of steel is broken by mine arms."
          reference="2 Samuel 22:34 and 35"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>A hind is a deer, known for sure footing on steep, dangerous ground.</strong>{" "}
            And the metal behind the King James &quot;bow of steel&quot; is almost certainly bronze,
            the same Hebrew word rendered brass elsewhere in Scripture. True steel was not common
            military equipment in David&apos;s world. Either way, the picture is the same: a weapon
            strong enough to kill, snapped by hands God Himself trained.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Every Enemy, Beaten as Small as Dust (verses 38 to 46)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The song turns from training into the actual outcome, and it does not soften the language.</p>
        </div>
        <VerseQuote
          text="I have pursued mine enemies, and destroyed them; and turned not again until I had consumed them. And I have consumed them, and wounded them, that they could not arise: yea, they are fallen under my feet."
          reference="2 Samuel 22:38 and 39"
        />
        <VerseQuote
          text="Then did I beat them as small as the dust of the earth, I did stamp them as the mire of the street, and did spread them abroad."
          reference="2 Samuel 22:43"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>This is not a king bragging about cruelty for its own sake.</strong> It is a man
            who spent years being the hunted one, describing what it finally felt like for the hunting
            to stop for good. Then the song widens one more time, past Israel entirely.
          </p>
        </div>
        <VerseQuote
          text="Strangers shall submit themselves unto me: as soon as they hear, they shall be obedient unto me."
          reference="2 Samuel 22:45"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 David&apos;s victories were never going to stay a private story between him and Saul.
            By the end of his reign, nations outside Israel are reckoning with the king God raised up
            out of a shepherd&apos;s field.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. A Closing Line That Outlasts David (verses 47 to 51)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The song could have ended on David&apos;s own victory. It ends somewhere else entirely.
          </p>
        </div>
        <VerseQuote
          text="The LORD liveth; and blessed be my rock; and exalted be the God of the rock of my salvation."
          reference="2 Samuel 22:47"
        />
        <VerseQuote
          text="He is the tower of salvation for his king: and sheweth mercy to his anointed, unto David, and to his seed for evermore."
          reference="2 Samuel 22:51"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;His seed for evermore&quot; is bigger than David&apos;s own lifetime, and
            bigger than any single son who followed him.</strong> It reaches straight back to{" "}
            <ArticleLink href="/blog/2-samuel-7-explained">the covenant God made with David</ArticleLink>{" "}
            promising his house and throne would stand forever. A song that opened with David alone in
            the water closes with a promise that outlives him completely.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Samuel 22 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does this song appear here, after the famine and the giants, instead of
            earlier in David&apos;s life?</strong> What the text says: verse 1 explicitly points the
            song back to the day the LORD delivered David from Saul, not to any event in the chapter
            right before it. How this is read: most readers take this as deliberate placement rather
            than strict chronological order. Near the very end of 2 Samuel, right before David&apos;s
            final words in the next chapter, this song works as a summary of his whole reign, the same
            way other songs in Scripture mark major turning points rather than sitting exactly where
            the events happened.
          </p>
          <p>
            <strong>How can David call himself righteous and clean handed, when he committed adultery
            with Bathsheba and had Uriah killed?</strong> What the text says: verses 21 to 25 describe
            keeping the ways of the LORD and not departing wickedly from God, language tied to loyalty
            during a specific season, being pursued by Saul, not a claim covering his entire life. How
            this is read: most readers connect this to his repeated refusal to harm Saul, not to a
            denial of his later failure. David&apos;s own confession in Psalm 51 shows he never treated
            that failure as erased or excused; this song is simply not describing that part of his
            story.
          </p>
          <p>
            <strong>Did God literally shake the earth and ride a storm cloud down to rescue
            David?</strong> What the text says: verses 8 to 16 describe earthquakes, smoke, fire, and
            a cherub ridden through the wind, with no other chapter in 2 Samuel recording a literal
            storm on the day of any specific rescue. How this is read: nearly all readers take this as
            poetic, the standard biblical language for describing God&apos;s power breaking into a
            crisis, the same kind of imagery used for Sinai and in later prophetic visions, rather than
            a literal weather event tied to one battle.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Samuel 22
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Samuel 22:2 and 3</h3>
        <VerseQuote
          text="The LORD is my rock, and my fortress, and my deliverer; The God of my rock; in him will I trust: he is my shield, and the horn of my salvation, my high tower, and my refuge, my saviour; thou savest me from violence."
          reference="2 Samuel 22:2 and 3"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Eight images of safety stacked in two verses, from a man who needed every one of them at some
          point in his life.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Samuel 22:7</h3>
        <VerseQuote
          text="In my distress I called upon the LORD, and cried to my God: and he did hear my voice out of his temple, and my cry did enter into his ears."
          reference="2 Samuel 22:7"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The one action David takes in the middle of total crisis, and the one line the rest of the
          song exists to answer.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Samuel 22:29</h3>
        <VerseQuote text="For thou art my lamp, O LORD: and the LORD will lighten my darkness." reference="2 Samuel 22:29" />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Not a dim help in the dark, but the only light making the way out visible at all.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Samuel 22:31</h3>
        <VerseQuote
          text="As for God, his way is perfect; the word of the LORD is tried: he is a buckler to all them that trust in him."
          reference="2 Samuel 22:31"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A buckler is a small shield carried close to the body, the picture of protection near enough
          to actually matter in a fight.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Samuel 22:51</h3>
        <VerseQuote
          text="He is the tower of salvation for his king: and sheweth mercy to his anointed, unto David, and to his seed for evermore."
          reference="2 Samuel 22:51"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The song closes on a promise bigger than one lifetime, reaching toward the covenant that
          outlives David completely.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Samuel 22
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 2 Samuel 22?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David sings a long song of praise after the LORD delivered him from all his enemies and from
          Saul. He describes God as a rock and fortress, a crisis that nearly killed him, God coming
          down in a storm to rescue him, a reward for his loyalty under pressure, training for battle,
          total victory over his enemies, and a closing promise of mercy to his descendants forever.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is 2 Samuel 22 the same as Psalm 18?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes, nearly word for word, with only small differences between the two versions. Scholars
          widely accept that this song was later preserved as Psalm 18, with the heading in that psalm
          confirming it was written by David after the LORD delivered him from Saul and all his
          enemies.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does David call God his rock?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          A rock cannot be moved or worn down quickly, making it a natural picture for something stable
          enough to stand on no matter what is happening around you. David uses it alongside fortress,
          shield, and refuge to describe a God who was never once unreliable during years of being
          hunted.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;the sorrows of hell compassed me&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          In this verse, hell refers to the grave, the realm of the dead closing in on David, not the
          later doctrine of eternal punishment. He is describing a danger that felt like death itself
          was already wrapping around him before God intervened.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did God literally come down in a storm to save David?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Most readers understand this as poetic language rather than a literal weather report tied to
          one event. It is the same kind of imagery Scripture uses elsewhere to describe God&apos;s
          power breaking into a crisis, meant to convey force and holiness, not a weather record.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How could David call himself righteous after everything he did wrong?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David is describing his loyalty specifically during the years Saul hunted him, a season in
          which he repeatedly refused to kill Saul even with the chance in front of him. It is not a
          claim that he never sinned, and his later confession in Psalm 51 shows he never treated his
          failure with Bathsheba and Uriah as excused.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;a bow of steel&quot; mean in verse 35?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The Hebrew word behind this phrase is the same one usually translated brass or bronze
          elsewhere in Scripture, since true steel was not common military equipment in David&apos;s
          time. Either way, the point is the same: a weapon strong enough to kill, broken by strength
          God Himself trained into David&apos;s hands.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;his seed for evermore&quot; mean in verse 51?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It points to the covenant God made with David in 2 Samuel 7, promising that his house and
          throne would stand forever. Christians read this promise as ultimately fulfilled in Jesus,
          David&apos;s descendant whose kingdom never ends.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does this song appear after the famine and the giants instead of earlier?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The song itself points back to David&apos;s deliverance from Saul, long before the events of
          the surrounding chapters. Its placement near the end of 2 Samuel works as a summary of
          David&apos;s whole reign rather than a strictly chronological account of what just happened.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does &quot;mine horn of salvation&quot; mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          A horn pictures the strength of an animal that can actually defend itself, not just a passive
          shelter. Calling God the horn of his salvation, David is describing active rescue, not only
          a place to hide.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Samuel 22 is David refusing to let a lifetime of rescue get summed up in a single quiet thank you.</p>
          <p>
            📌 <strong>One name for God was never going to be enough for everything David survived.</strong>{" "}
            Rock, fortress, shield, lamp, tower, each title carries a different kind of danger David
            actually lived through.
          </p>
          <p>
            📌 <strong>The same God meets different people differently, depending on which way they
            are already facing.</strong> Mercy answers mercy. Stubbornness meets resistance. Nothing
            about that is random.
          </p>
          <p>
            📌 <strong>A song about one man&apos;s rescue ends on a promise bigger than that man.</strong>{" "}
            &quot;His seed for evermore&quot; turns David&apos;s own story into a pointer toward
            something that outlasts him completely.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Write down the names you would actually give God for what He has already pulled you
            through. One word rarely covers it. It never did for David either.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
