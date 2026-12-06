import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-kings-5-explained", {
  title: "2 Kings 5 Explained: Naaman's Healing and Gehazi's Greed",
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

export default function TwoKingsFiveExplainedPage() {
  return (
    <BlogPostShell
      slug="2-kings-5-explained"
      title={<>📖 2 Kings 5 Explained: Naaman&apos;s Healing and Gehazi&apos;s Greed</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>A powerful man walks through Elisha&apos;s gate carrying the one disease nobody in his own country can cure.</p>
            <p>He is not a friend of Israel. He commands the very army that keeps raiding its border towns.</p>
            <p>
              <strong>2 Kings 5 explained</strong> is the chapter where Elisha&apos;s ministry stops staying inside
              Israel&apos;s own borders. A Syrian general named Naaman shows up expecting a miracle that matches
              his rank, and gets something far plainer instead: a river he already thinks is beneath him, and a
              number.
            </p>
            <p>Maybe you have wanted God&apos;s help to arrive looking impressive, and felt let down when it came looking embarrassingly ordinary.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does Naaman almost walk away from his own healing, furious?</li>
            <li>❓ Why does Elisha refuse every single gift Naaman offers him?</li>
            <li>❓ Why does Naaman ask permission to keep worshiping another god back home?</li>
            <li>❓ What does Gehazi&apos;s greed actually cost him?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>Naaman wanted a cure that matched his reputation. God gave him obedience he could not
              take credit for.</strong>
            </p>
            <p>
              This walkthrough moves through the whole chapter in order: a captive girl&apos;s small suggestion, a
              king&apos;s panic over a letter, Elisha&apos;s blunt instructions, Naaman&apos;s rage, seven dips in
              muddy water, a reward refused twice, and a shortcut that costs a servant everything he tried to grab.
            </p>
            <p>Read slowly. This chapter has more to say about pride than almost any other in Kings.</p>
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
            <ArticleLink href="/blog/2-kings-4-explained">2 Kings 4</ArticleLink> stayed close to home: a
            widow&apos;s oil, a childless woman&apos;s borrowed room, a dead boy brought back to life, poisoned
            food made safe, and bread that would not run out. None of it needed a king, a border, or an enemy.
            Elisha&apos;s miracles so far belonged entirely to Israel&apos;s own people.
          </p>
          <p>
            2 Kings 5 steps outside those borders for the first time since Elisha inherited the prophetic
            ministry in <ArticleLink href="/blog/2-kings-2-explained">2 Kings 2</ArticleLink>, carrying the
            double portion of the spirit that once rested on{" "}
            <ArticleLink href="/blog/who-was-elijah">Elijah</ArticleLink>. The man who shows up at his door this
            time is not a struggling widow or a grieving mother. He commands the army of a nation that has been
            at war with Israel on and off for years.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Kings 5 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. The Great Man Who Was a Leper (verses 1 to 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Naaman&apos;s title and his disease sit in the very same sentence, and the chapter will not let you read past one without the other.</p>
        </div>
        <VerseQuote
          text="Now Naaman, captain of the host of the king of Syria, was a great man with his master, and honourable, because by him the LORD had given deliverance unto Syria: he was also a mighty man in valour, but he was a leper."
          reference="2 Kings 5:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Notice who gets the credit for Syria&apos;s victories: the LORD, not Syria&apos;s own
            gods, and not even Naaman&apos;s own skill.</strong> Israel&apos;s God is already working through
            this man&apos;s career before Naaman has ever heard His name. Sovereignty here reaches past
            Israel&apos;s own borders, whether Syria notices or not.
          </p>
          <p>
            Rank and honor did not buy Naaman a cure. The answer comes instead from the lowest person in his
            household.
          </p>
        </div>
        <VerseQuote
          text="And the Syrians had gone out by companies, and had brought away captive out of the land of Israel a little maid; and she waited on Naaman's wife. And she said unto her mistress, Would God my lord were with the prophet that is in Samaria! for he would recover him of his leprosy."
          reference="2 Kings 5:2 and 3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 She is never named, never given a backstory beyond &quot;captive,&quot; and still ends up the only
            person in the whole chapter who knows exactly where healing is. A general&apos;s wealth, an army, and
            a royal letter all follow from one sentence spoken by a slave girl nobody in that house had any
            reason to ask.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. A King&apos;s Panic, a Prophet&apos;s Confidence (verses 5 to 8)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The king of Syria hears the suggestion and treats it as a matter for kings, not prophets.</p>
        </div>
        <VerseQuote
          text="And the king of Syria said, Go to, go, and I will send a letter unto the king of Israel. And he departed, and took with him ten talents of silver, and six thousand pieces of gold, and ten changes of raiment. And he brought the letter to the king of Israel, saying, Now when this letter is come unto thee, behold, I have therewith sent Naaman my servant to thee, that thou mayest recover him of his leprosy."
          reference="2 Kings 5:5 and 6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Ten talents of silver, six thousand pieces of gold, and ten changes of clothing is an enormous
            fortune to carry on one trip. The gift&apos;s size shows how much this cure is worth to a king, and
            how little either king understands about where the actual power lies. The letter addresses Israel&apos;s
            king directly, as if curing leprosy is something a throne can simply order done.
          </p>
          <p>Israel&apos;s king reads it and reacts the way a man reacts to a trap he cannot see a way out of.</p>
        </div>
        <VerseQuote
          text="And it came to pass, when the king of Israel had read the letter, that he rent his clothes, and said, Am I God, to kill and to make alive, that this man doth send unto me to recover a man of his leprosy? wherefore consider, I pray you, and see how he seeketh a quarrel against me."
          reference="2 Kings 5:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ He tears his own clothes before he even considers sending for a prophet. It does not occur to him
            that the man who parted the Jordan and raised a dead child is sitting in the same kingdom he rules.
            Elisha hears about the panic secondhand and settles it in one sentence.
          </p>
        </div>
        <VerseQuote
          text="And it was so, when Elisha the man of God had heard that the king of Israel had rent his clothes, that he sent to the king, saying, Wherefore hast thou rent thy clothes? let him come now to me, and he shall know that there is a prophet in Israel."
          reference="2 Kings 5:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Elisha is not only solving Naaman&apos;s leprosy. He is answering a foreign king&apos;s
            letter about Israel&apos;s God with Israel&apos;s actual prophet.</strong> What happens next is aimed
            at Syria&apos;s whole understanding of who is real, not only at one man&apos;s skin.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Washed Clean by a Word, Not a Ceremony (verses 9 to 14)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Naaman arrives with the entourage his rank demands, and Elisha does not even step outside to meet him.</p>
        </div>
        <VerseQuote
          text="So Naaman came with his horses and with his chariot, and stood at the door of the house of Elisha. And Elisha sent a messenger unto him, saying, Go and wash in Jordan seven times, and thy flesh shall come again to thee, and thou shalt be clean."
          reference="2 Kings 5:9 and 10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 No handshake with a general. No ceremony fit for the gold now sitting outside his door. A messenger
            relays seven words of instruction, and Naaman is left standing at a threshold nobody important bothers
            to cross for him. He does not take it well.
          </p>
        </div>
        <VerseQuote
          text="But Naaman was wroth, and went away, and said, Behold, I thought, He will surely come out to me, and stand, and call on the name of the LORD his God, and strike his hand over the place, and recover the leper. Are not Abana and Pharpar, rivers of Damascus, better than all the waters of Israel? may I not wash in them, and be clean? So he turned and went away in a rage."
          reference="2 Kings 5:11 and 12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Naaman does not doubt that a miracle is possible. He is furious about how plain this one
            looks.</strong> He already believes in power, he simply assumed it would be delivered with a show,
            on a river worthy of his own standing. His own servants, with nothing to lose by speaking plainly, talk
            him down.
          </p>
        </div>
        <VerseQuote
          text="And his servants came near, and spake unto him, and said, My father, if the prophet had bid thee do some great thing, wouldest thou not have done it? how much rather then, when he saith to thee, Wash, and be clean?"
          reference="2 Kings 5:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>He listens to servants he would never have taken this kind of correction from on any other day, and goes down to the river after all.</p>
        </div>
        <VerseQuote
          text="Then went he down, and dipped himself seven times in Jordan, according to the saying of the man of God: and his flesh came again like unto the flesh of a little child, and he was clean."
          reference="2 Kings 5:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The healing required the one humiliating thing Naaman most resisted: wash in a lesser
            river, seven times, in front of his own men.</strong> Nothing about the method left him anything to
            boast about afterward.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. &quot;There Is No God in All the Earth, But in Israel&quot; (verses 15 to 19)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Naaman goes back to the man he snubbed only minutes earlier, and this time he comes as a changed man.</p>
        </div>
        <VerseQuote
          text="And he returned to the man of God, he and all his company, and came, and stood before him: and he said, Behold, now I know that there is no God in all the earth, but in Israel: now therefore, I pray thee, take a blessing of thy servant."
          reference="2 Kings 5:15"
        />
        <VerseQuote
          text="But he said, As the LORD liveth, before whom I stand, I will receive none. And he urged him to take it; but he refused."
          reference="2 Kings 5:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Elisha uses the same oath, &quot;as the LORD liveth,&quot; that he once used on king Jehoram in{" "}
            <ArticleLink href="/blog/2-kings-3-explained">2 Kings 3</ArticleLink>. It is his consistent answer
            whenever something tries to make God&apos;s work look purchasable. Not even a fortune this large
            changes it.
          </p>
          <p>Naaman does not leave empty handed. He asks for something that costs nothing and means everything to him.</p>
        </div>
        <VerseQuote
          text="And Naaman said, Shall there not then, I pray thee, be given to thy servant two mules' burden of earth? for thy servant will henceforth offer neither burnt offering nor sacrifice unto other gods, but unto the LORD."
          reference="2 Kings 5:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Ancient near eastern belief often tied a god to the actual soil of their land. Naaman&apos;s
            request is imperfect theology wrapped around a real first step: he wants ground he can carry home and
            stand on while he worships a God he now believes is the only real one.
          </p>
          <p>Then he raises the one problem his new faith cannot solve by itself.</p>
        </div>
        <VerseQuote
          text="In this thing the LORD pardon thy servant, that when my master goeth into the house of Rimmon to worship there, and he leaneth on my hand, and I bow myself in the house of Rimmon: when I bow down myself in the house of Rimmon, the LORD pardon thy servant in this thing. And he said unto him, Go in peace. So he departed from him a little way."
          reference="2 Kings 5:18 and 19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Naaman&apos;s court duty still requires him to physically support his king while the king bows to
            Rimmon, Syria&apos;s national god. Elisha never says yes or no to the request itself. &quot;Go in
            peace&quot; sends him home without settling the question his own job is about to force on him.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Gehazi&apos;s Greed and the Leprosy He Could Not Wash Off (verses 20 to 27)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elisha&apos;s servant watches a fortune walk away unclaimed, and decides his master made a mistake.</p>
        </div>
        <VerseQuote
          text="But Gehazi, the servant of Elisha the man of God, said, Behold, my master hath spared Naaman this Syrian, in not receiving at his hands that which he brought: but, as the LORD liveth, I will run after him, and take somewhat of him."
          reference="2 Kings 5:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Gehazi swears by the very same oath Elisha just used to refuse the gift, and uses it to justify
            taking it anyway behind his master&apos;s back. He catches up to Naaman and invents a story on the
            spot.
          </p>
        </div>
        <VerseQuote
          text="And he said, All is well. My master hath sent me, saying, Behold, even now there be come to me from mount Ephraim two young men of the sons of the prophets: give them, I pray thee, a talent of silver, and two changes of garments. And Naaman said, Be content, take two talents. And he urged him, and bound two talents of silver in two bags, with two changes of garments, and laid them upon two of his servants; and they bare them before him."
          reference="2 Kings 5:22 and 23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Naaman, generous even now, doubles what Gehazi asked for. The man who was furious at a free cure
            minutes earlier gives twice as much as a lie requested, with no suspicion at all. Gehazi hides the
            gift and returns to Elisha as if nothing happened.
          </p>
        </div>
        <VerseQuote
          text="But he went in, and stood before his master. And Elisha said unto him, Whence comest thou, Gehazi? And he said, Thy servant went no whither. And he said unto him, Went not mine heart with thee, when the man turned again from his chariot to meet thee? Is it a time to receive money, and to receive garments, and oliveyards, and vineyards, and sheep, and oxen, and menservants, and maidservants?"
          reference="2 Kings 5:25 and 26"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Elisha already knew, before Gehazi said a single lying word.</strong> The question
            &quot;went not mine heart with thee&quot; is not a guess. Gehazi lied to a man who had already seen
            the whole thing.
          </p>
        </div>
        <VerseQuote
          text="The leprosy therefore of Naaman shall cleave unto thee, and unto thy seed for ever. And he went out from his presence a leper as white as snow."
          reference="2 Kings 5:27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The chapter opens with a leper becoming clean and closes with a healthy man becoming a
            leper.</strong> The exact disease Elisha just refused to let anyone purchase ends up on the servant
            who tried to sell it instead.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Kings 5 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Did Elisha approve of Naaman bowing in the house of Rimmon?</strong> What the text says:
            verse 18 has Naaman ask in advance for pardon over supporting his king while the king worships
            Rimmon, and Elisha&apos;s only recorded answer in verse 19 is &quot;Go in peace.&quot; The text never
            states a yes or a no to the request itself. How this is read: some readers take &quot;go in
            peace&quot; as mercy toward a brand new believer still bound to a court position he cannot simply
            walk away from. Others note Elisha never actually grants the pardon Naaman asked for, since only God
            forgives sin, and read the blessing as covering Naaman&apos;s journey home, not his future conduct at
            court. Either reading has to sit with the fact that Naaman leaves already planning to worship the
            LORD on soil carried from Israel, further than a halfway convert usually goes.
          </p>
          <p>
            <strong>Why did healing require seven washings in the Jordan instead of one word, and why that
            particular river?</strong> What the text says: verse 10 specifies the Jordan and the number seven,
            and verse 14 confirms Naaman obeyed exactly before his flesh changed. How this is read: Naaman&apos;s
            own objection in verse 12 names Abana and Pharpar, Syria&apos;s own rivers, as plainly better than
            Israel&apos;s Jordan by any normal measure, which means the instruction was never about water
            quality. Requiring the lesser river, and a count that gave him nothing impressive to point to
            afterward, left Naaman with no way to credit his own effort or resources for what happened to his
            skin.
          </p>
          <p>
            <strong>Was cursing Gehazi&apos;s descendants with leprosy forever too severe for one lie?</strong>{" "}
            What the text says: verse 27 states the sentence plainly, Naaman&apos;s leprosy transferred to Gehazi
            &quot;and unto thy seed for ever,&quot; with no appeal recorded afterward. How this is read: the
            punishment mirrors the offense with unusual precision rather than simply escalating it. Gehazi tried
            to extract by deception the exact blessing Elisha had just refused to sell at any price, so the
            disease that no longer belonged to a repentant foreign general becomes the mark on the servant who
            lied to obtain it. Scripture elsewhere treats deceit against plainly revealed grace with similar
            weight, though no other passage claims every lie earns this specific penalty.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Kings 5
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Kings 5:3</h3>
        <VerseQuote
          text="And she said unto her mistress, Would God my lord were with the prophet that is in Samaria! for he would recover him of his leprosy."
          reference="2 Kings 5:3"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A captive girl with no name and no standing is the one person in the whole chapter who already knows
          where real help is. God&apos;s biggest answers here keep arriving through people nobody important
          thought to ask.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Kings 5:10</h3>
        <VerseQuote
          text="And Elisha sent a messenger unto him, saying, Go and wash in Jordan seven times, and thy flesh shall come again to thee, and thou shalt be clean."
          reference="2 Kings 5:10"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          No ceremony, no meeting, no show fit for the fortune sitting outside the door. Just an instruction plain
          enough to offend a general used to being impressed.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Kings 5:14</h3>
        <VerseQuote
          text="Then went he down, and dipped himself seven times in Jordan, according to the saying of the man of God: and his flesh came again like unto the flesh of a little child, and he was clean."
          reference="2 Kings 5:14"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The cure cost Naaman nothing but his pride, and his pride was the one thing he was least willing to
          spend.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Kings 5:15</h3>
        <VerseQuote
          text="Behold, now I know that there is no God in all the earth, but in Israel: now therefore, I pray thee, take a blessing of thy servant."
          reference="2 Kings 5:15"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A foreign general, furious minutes earlier, now confesses what his own country&apos;s gods never
          proved to him in a lifetime of service.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Kings 5:27</h3>
        <VerseQuote
          text="The leprosy therefore of Naaman shall cleave unto thee, and unto thy seed for ever. And he went out from his presence a leper as white as snow."
          reference="2 Kings 5:27"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The chapter ends the way it started, with leprosy, only now it belongs to the servant who tried to sell
          what his master had just given away for free.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Kings 5
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 2 Kings 5?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Naaman, the commander of Syria&apos;s army, has leprosy, and a captive Israelite girl tells his wife
          about a prophet who could heal him. The king of Syria sends him to Israel with a fortune in gifts,
          Elisha tells him to wash in the Jordan seven times, Naaman is furious but obeys and is healed, he
          confesses faith in the LORD and offers a reward Elisha refuses, and Elisha&apos;s servant Gehazi lies to
          get some of that reward for himself and is cursed with Naaman&apos;s leprosy instead.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Naaman?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Naaman was the commander in chief of the Syrian army, described in verse 1 as honorable and mighty in
          valor, serving under a king who valued him highly. His one weakness, leprosy, is also named in that
          same first verse, and it is what finally brings him to Israel&apos;s God.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did the king of Israel tear his clothes when he got the Syrian king&apos;s letter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He assumed curing leprosy was a task for kings, not prophets, and that an impossible request like this
          one from a foreign king could only be a setup for a war he could not win. It never occurs to him to
          think of Elisha until the prophet sends word himself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Naaman get angry at Elisha&apos;s instructions?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He expected a personal appearance, a dramatic gesture, and healing in a river worthy of his rank.
          Instead a messenger told him to wash seven times in the Jordan, a river he considered inferior to
          Syria&apos;s own, which insulted his pride more than it ever challenged his belief in miracles.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Elisha make Naaman wash seven times instead of healing him with a word?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The method left Naaman nothing he could later credit to his own effort, status, or choice of river. A
          plain, repeated act of obedience in a river he considered beneath him made sure the healing could only
          be read as a gift, not an achievement.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Naaman ask for two mules&apos; burden of earth?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Ancient belief often tied a god to the actual soil of their land, so Naaman wanted ground from Israel he
          could carry home and worship the LORD on, even while living in Syria. It is imperfect theology, but it
          is also a genuine first step away from the gods he had always known.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Elisha give Naaman permission to bow in the house of Rimmon?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Elisha never answers Naaman&apos;s request directly. He simply says, &quot;Go in peace,&quot; leaving
          the question of Naaman&apos;s future court duty unresolved rather than approving or condemning it in so
          many words.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Gehazi, and why was he cursed with leprosy?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Gehazi was Elisha&apos;s personal servant, already known from{" "}
          <ArticleLink href="/blog/2-kings-4-explained">2 Kings 4</ArticleLink> for carrying his master&apos;s
          messages. Here he lies to Naaman to collect silver and clothing his master had refused, and Elisha
          transfers Naaman&apos;s leprosy to Gehazi and his descendants as the consequence.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Does 2 Kings 5 connect to Jesus?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Jesus names Naaman directly in Luke 4:27, pointing out that many lepers were in Israel in
          Elisha&apos;s day, yet none of them was cleansed except this one foreigner. The same passage pairs him
          with the widow Elijah helped in{" "}
          <ArticleLink href="/blog/1-kings-17-explained">1 Kings 17</ArticleLink>, making the point that
          God&apos;s grace was never confined to people who already belonged to Israel.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Kings 5 hands you a real healing and then quietly asks what you actually wanted out of it.</p>
          <p>
            📌 <strong>Naaman wanted a miracle that matched his reputation. God gave him a river he thought was
            beneath him and a number to count.</strong> Pride, not unbelief, was the last thing standing between
            him and his own healing.
          </p>
          <p>
            📌 <strong>Elisha refused every gift offered, twice, so that God&apos;s grace could never look like
            something for sale.</strong> Gehazi tried to sell it anyway and ended up wearing the very disease
            Elisha had just given away for free.
          </p>
          <p>
            📌 <strong>The chapter opens with a leper made clean and closes with a healthy man made a leper.</strong>{" "}
            Grace received with humility and grace grabbed with greed land two very different people in opposite
            places by the final verse.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Look at whatever instruction from God currently feels too plain, too small, or too undignified for
            the size of your problem, and do that one anyway.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
