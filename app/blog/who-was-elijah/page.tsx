import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("who-was-elijah");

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

export default function WhoWasElijahPage() {
  return (
    <BlogPostShell
      slug="who-was-elijah"
      title={<>📖 Who Was Elijah? The Prophet Who Called Down Fire</>}
      intro={
        <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah was a prophet in Israel who called down fire from heaven, stood alone against a king and 450 false prophets, and watched God win in front of an entire nation.</p>
          <p>That is who most people remember.</p>
          <p>Here is who they forget.</p>
          <p>The very next chapter, that same man ran for his life, sat down under a tree, and asked God to let him die.</p>
          <p>
            📌 <strong>Elijah was not a fearless legend. He was a man who obeyed God, won a battle that should have changed everything, and still fell apart right after.</strong>
          </p>
          <p>Maybe that is why you are here.</p>
          <p>You did the hard thing. You said the true thing. You stood up when it would have been easier to sit down.</p>
          <p>And instead of feeling strong afterward, you feel wrung out. Scared of what comes next. Done.</p>
          <p>Nobody warned you that obedience could feel like this.</p>
          <p>If that is you, Elijah&apos;s story was written for people exactly like you.</p>
          <p>Not because he was fearless. Because he was not, and God still used him anyway.</p>
          <p>This is his full life, in order, straight from the text: 1 Kings 17 through 2 Kings 2. The drought. The ravens. The widow&apos;s jar that never ran dry. The mountain where fire fell. The tree where he asked to die. The still small voice that found him anyway. The chariot that took him home.</p>
          <p>Let&apos;s start where his story starts, with one man&apos;s word shutting off the rain.</p>
        </div>
      }
    >
      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🕰️ Who Elijah Was</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah was a Tishbite, from Gilead, on the east side of the Jordan.</p>
          <p>His name means &quot;My God is the LORD,&quot; and his whole ministry was built around proving exactly that.</p>
          <p>
            📌 He prophesied during the reign of <strong>Ahab</strong>, king of the northern
            kingdom of Israel, and Ahab&apos;s wife{" "}
            <ArticleLink href="/blog/who-is-jezebel">Jezebel</ArticleLink>, roughly the mid-800s BC.
          </p>
          <p>Israel had split in two generations earlier. The northern kingdom kept the name Israel, and it had drifted hard into idol worship.</p>
          <p>Ahab reigned roughly 874 to 853 BC, and he married a Phoenician princess who worshipped Baal. Baal worship became the law of the land, backed by the palace and the queen&apos;s own table.</p>
          <p>Elijah shows up out of nowhere, with no introduction and no family tree, to tell that same king there would be no rain until he said so.</p>
          <p>He was not the only person in Israel still faithful to God. A palace official named Obadiah secretly hid a hundred of the LORD&apos;s prophets in two caves and smuggled them food, just to keep them alive under Jezebel.</p>
          <p>But it was Elijah God sent to confront the throne directly, drought and all.</p>
          <p>His story runs from <strong>1 Kings 17</strong> through <strong>2 Kings 2</strong>, and he is mentioned again centuries later, in <strong>Malachi 4:5</strong> and at the <strong>Transfiguration of Jesus</strong>.</p>
          <p>
            💡 Only two men in the whole Bible never experienced death the normal way. Enoch was one. Elijah was the other.
          </p>
          <p>Now here is how it actually happened.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔥 The Life of Elijah</h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. A Word That Stopped the Rain</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah&apos;s first words in Scripture are a sentence of judgment, spoken straight to the king&apos;s face.</p>
        </div>
        <VerseQuote
          text="And Elijah the Tishbite, who was of the inhabitants of Gilead, said unto Ahab, As the LORD God of Israel liveth, before whom I stand, there shall not be dew nor rain these years, but according to my word."
          reference="1 Kings 17:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Baal was worshipped as a storm god, the one who supposedly controlled rain and harvest.</p>
          <p>⚠️ So God sends a prophet to shut off the rain Himself, to prove whose hand actually holds the sky.</p>
          <p>Then God tells Elijah to go hide by a brook, and sends ravens to feed him.</p>
        </div>
        <VerseQuote
          text="And it shall be, that thou shalt drink of the brook; and I have commanded the ravens to feed thee there."
          reference="1 Kings 17:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>When the brook finally dries up, God sends him somewhere stranger still: a foreign widow in Zarephath, a woman who is not even an Israelite.</p>
          <p>She has almost nothing left. She tells him so plainly.</p>
        </div>
        <VerseQuote
          text="As the LORD thy God liveth, I have not a cake, but an handful of meal in a barrel, and a little oil in a cruse: and, behold, I am gathering two sticks, that I may go in and dress it for me and my son, that we may eat it, and die."
          reference="1 Kings 17:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah asks her to feed him first, with a promise attached.</p>
        </div>
        <VerseQuote
          text="For thus saith the LORD God of Israel, The barrel of meal shall not waste, neither shall the cruse of oil fail, until the day that the LORD sendeth rain upon the earth."
          reference="1 Kings 17:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>She did not have enough. She gave anyway. And it kept being enough, every single day, for as long as the famine lasted.</strong>
          </p>
          <p>The text says it plainly: the barrel of meal wasted not, neither did the cruse of oil fail, according to the word of the LORD.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. A Boy Brought Back to Life</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>While Elijah is still staying in her house, the widow&apos;s son gets sick and dies.</p>
          <p>She blames Elijah, in grief. He carries the boy upstairs, lays him on his own bed, and cries out to God.</p>
        </div>
        <VerseQuote
          text="And the LORD heard the voice of Elijah; and the soul of the child came into him again, and he revived."
          reference="1 Kings 17:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>He carries the boy back downstairs and hands him to his mother alive.</p>
          <p>💡 This is the first resurrection recorded in the Bible, and it happens quietly, in a poor widow&apos;s house, long before Elijah ever faces a king or a crowd.</p>
          <p>Her response says everything about what Elijah&apos;s whole ministry was proving.</p>
        </div>
        <VerseQuote
          text="And the woman said to Elijah, Now by this I know that thou art a man of God, and that the word of the LORD in thy mouth is truth."
          reference="1 Kings 17:24"
        />

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. The Mountain Where Fire Fell</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Three years into the drought, God sends Elijah back to Ahab.</p>
          <p>On the way, Elijah runs into Obadiah first, the same official who had been hiding God&apos;s prophets. Obadiah is terrified to even deliver the message, because Ahab has been hunting for Elijah everywhere, in every kingdom and nation.</p>
          <p>Elijah tells him to announce him anyway, and goes to meet Ahab himself.</p>
          <p>Ahab calls him a troublemaker. Elijah corrects him on the spot: Ahab is the one who abandoned the LORD and followed Baal.</p>
          <p>Then Elijah sets up the showdown. Gather Israel to Mount Carmel. Bring the 450 prophets of Baal, the ones who eat at Jezebel&apos;s own table.</p>
          <p>He puts the question to the whole crowd first.</p>
        </div>
        <VerseQuote
          text="How long halt ye between two opinions? if the LORD be God, follow him: but if Baal, then follow him. And the people answered him not a word."
          reference="1 Kings 18:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>⚠️ Silence is its own kind of answer. Nobody there had the nerve to pick a side out loud.</p>
          <p>So Elijah sets the terms. Two altars, two bulls, no fire lit by human hands.</p>
        </div>
        <VerseQuote
          text="And call ye on the name of your gods, and I will call on the name of the LORD: and the God that answereth by fire, let him be God. And all the people answered and said, It is well spoken."
          reference="1 Kings 18:24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The prophets of Baal cry out from morning until noon. Nothing.</p>
          <p>Elijah even mocks them for it, telling them to shout louder in case their god is asleep or away on a trip.</p>
          <p>Then Elijah rebuilds an altar to the LORD, soaks it in water until the trench around it is full, and prays one short prayer.</p>
        </div>
        <VerseQuote
          text="Then the fire of the LORD fell, and consumed the burnt sacrifice, and the wood, and the stones, and the dust, and licked up the water that was in the trench."
          reference="1 Kings 18:38"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The whole crowd&apos;s response is immediate.</p>
        </div>
        <VerseQuote
          text="And when all the people saw it, they fell on their faces: and they said, The LORD, he is the God; the LORD, he is the God."
          reference="1 Kings 18:39"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>It was the greatest public victory of Elijah&apos;s life. The false prophets are dealt with, and rain finally comes after three straight years of drought.</p>
          <p>This should be the end of the story.</p>
          <p>It is not.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Under the Juniper Tree</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Ahab tells Jezebel everything that happened on the mountain.</p>
          <p>Jezebel does not fall on her face like the crowd on the mountain did. She sends Elijah a direct death threat instead, naming the exact hour he will die.</p>
          <p>And the prophet who just called down fire from heaven in front of all Israel runs for his life.</p>
        </div>
        <VerseQuote
          text="But he himself went a day's journey into the wilderness, and came and sat down under a juniper tree: and he requested for himself that he might die; and said, It is enough; now, O LORD, take away my life; for I am not better than my fathers."
          reference="1 Kings 19:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Read that again. The man who just beat 450 false prophets is now begging God to let him die, one chapter later.</strong>
          </p>
          <p>Notice what God does not do.</p>
          <p>He does not show up and lecture Elijah about his lack of faith. He does not remind him of the fire he just called down. He does not quote Mount Carmel back at him.</p>
          <p>He sends an angel to wake him up with food.</p>
        </div>
        <VerseQuote
          text="And as he lay and slept under a juniper tree, behold, then an angel touched him, and said unto him, Arise and eat."
          reference="1 Kings 19:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>He eats, drinks, and goes right back to sleep. The angel wakes him a second time and feeds him again, because the journey ahead is too much for him.</p>
          <p>💡 God cared for Elijah&apos;s body before He said a single word to Elijah&apos;s soul.</p>
          <p>Strengthened by that food, Elijah walks forty days and forty nights to Horeb, the mountain of God.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. The Still Small Voice</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Horeb is another name for Sinai, the same mountain where Moses received the law centuries earlier. Elijah runs, without planning it, to the exact place where Israel&apos;s story with God began.</p>
          <p>At the cave on that mountain, God finally speaks. Not with a rebuke. With a question.</p>
        </div>
        <VerseQuote text="What doest thou here, Elijah?" reference="1 Kings 19:9" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah&apos;s answer tells you exactly what is going on in him.</p>
        </div>
        <VerseQuote
          text="I have been very jealous for the LORD God of hosts: for the children of Israel have forsaken thy covenant, thrown down thine altars, and slain thy prophets with the sword; and I, even I only, am left; and they seek my life, to take it away."
          reference="1 Kings 19:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>I, even I only, am left. That is not pride. That is exhaustion talking, and fear telling him he is completely alone.</p>
          <p>God tells him to stand on the mountain, and then shows him something unforgettable.</p>
        </div>
        <VerseQuote
          text="And, behold, the LORD passed by, and a great and strong wind rent the mountains, and brake in pieces the rocks before the LORD; but the LORD was not in the wind: and after the wind an earthquake; but the LORD was not in the earthquake:"
          reference="1 Kings 19:11"
        />
        <VerseQuote
          text="And after the earthquake a fire; but the LORD was not in the fire: and after the fire a still small voice."
          reference="1 Kings 19:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Wind. Earthquake. Fire. The exact kind of power Elijah had just watched God use on Mount Carmel.</p>
          <p>⚠️ And God was not in any of it this time. He was in the quiet.</p>
          <p>Elijah gives the same answer again, word for word, when God asks the question a second time. God does not argue with him or correct his math.</p>
          <p>Instead He gives him work to do, names his successor Elisha, and then quietly fixes the one lie underneath Elijah&apos;s despair.</p>
        </div>
        <VerseQuote
          text="Yet I have left me seven thousand in Israel, all the knees which have not bowed unto Baal, and every mouth which hath not kissed him."
          reference="1 Kings 19:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>📌 Elijah thought he was the last faithful man in the whole nation. He was not even close. He just could not see the other seven thousand from where he was standing.</p>
          <p>Paul quotes this exact exchange centuries later in Romans 11:2-4, as proof that God always keeps a faithful remnant even when the whole picture looks hopeless from the inside.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">6. Naboth&apos;s Vineyard and the Verdict That Waited</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Later, Ahab wants a vineyard next to his palace. It belongs to a man named Naboth, and it is his family&apos;s inheritance under God&apos;s law, not his to sell.</p>
          <p>Naboth refuses, rightly. Ahab goes home, lies on his bed, turns his face to the wall, and sulks like a child.</p>
          <p>Jezebel finds him like that and has Naboth falsely accused and stoned to death, just so Ahab can have the garden.</p>
          <p>God sends Elijah to confront Ahab in the stolen vineyard itself, and Ahab knows exactly why he has come.</p>
        </div>
        <VerseQuote
          text="And Ahab said to Elijah, Hast thou found me, O mine enemy? And he answered, I have found thee: because thou hast sold thyself to work evil in the sight of the LORD."
          reference="1 Kings 21:20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Then Elijah delivers the verdict itself.</p>
        </div>
        <VerseQuote
          text="And thou shalt speak unto him, saying, Thus saith the LORD, Hast thou killed, and also taken possession? And thou shalt speak unto him, saying, Thus saith the LORD, In the place where dogs licked the blood of Naboth shall dogs lick thy blood, even thine."
          reference="1 Kings 21:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah does not soften it, and he does not leave Jezebel out of the verdict either.</p>
        </div>
        <VerseQuote text="And of Jezebel also spake the LORD, saying, The dogs shall eat Jezebel by the wall of Jezreel." reference="1 Kings 21:23" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Something unexpected happens next. Ahab actually humbles himself. He tears his clothes, puts on sackcloth, and fasts.</p>
        </div>
        <VerseQuote
          text="Seest thou how Ahab humbleth himself before me? because he humbleth himself before me, I will not bring the evil in his days: but in his son's days will I bring the evil upon his house."
          reference="1 Kings 21:29"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>💡 The sentence was not cancelled. It was delayed, because God answered real humility even from a man who had done great evil.</p>
          <p>📌 God&apos;s word through Elijah never failed. It just did not run on Ahab&apos;s timeline, or on ours.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">7. Fire One Last Time, and the Chariot That Took Him Home</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Years later, a new king sends soldiers to arrest Elijah. Twice, a captain orders him down from a hill in the king&apos;s name. Twice, Elijah calls down fire.</p>
        </div>
        <VerseQuote
          text="And Elijah answered and said to the captain of fifty, If I be a man of God, then let fire come down from heaven, and consume thee and thy fifty. And there came down fire from heaven, and consumed him and his fifty."
          reference="2 Kings 1:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The third captain comes humbly, begging for his life and his men&apos;s lives, and this time an angel tells Elijah to go down with him, unafraid. Mercy, right alongside the fire.</p>
          <p>Then comes the end of his earthly story. Elijah knows his time is almost up, and his student Elisha refuses to leave his side.</p>
        </div>
        <VerseQuote text="Elijah said unto Elisha, Ask what I shall do for thee, before I be taken away from thee. And Elisha said, I pray thee, let a double portion of thy spirit be upon me." reference="2 Kings 2:9" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>As the two of them walk and talk together, it happens.</p>
        </div>
        <VerseQuote
          text="And it came to pass, as they still went on, and talked, that, behold, there appeared a chariot of fire, and horses of fire, and parted them both asunder; and Elijah went up by a whirlwind into heaven."
          reference="2 Kings 2:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>📌 Elijah never died. He was carried straight into heaven, fire to the very end, the same way he arrived in the story: suddenly, and with no funeral.</p>
          <p>Elisha picks up the mantle that fell from him, strikes the Jordan with it, and the water parts, just as it did for Elijah minutes earlier.</p>
          <p>His story does not end there, either. James, writing centuries later, sums up the whole juniper tree, still small voice, seven thousand, chariot of fire life in one honest sentence.</p>
        </div>
        <VerseQuote
          text="Elias was a man subject to like passions as we are, and he prayed earnestly that it might not rain: and it rained not on the earth by the space of three years and six months."
          reference="James 5:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>💡 Elias is simply the Greek form of Elijah&apos;s name. Subject to like passions as we are. The same fears. The same exhaustion. The same need for sleep and bread and a quiet voice.</p>
          <p>And centuries after that, on a mountain with Jesus, Peter, James, and John, Elijah shows up one more time.</p>
        </div>
        <VerseQuote text="And, behold, there appeared unto them Moses and Elias talking with him." reference="Matthew 17:3" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Moses, the giver of the law, and Elijah, the boldest of the prophets, both stand with Jesus at the Transfiguration.</strong>{" "}
            <ArticleLink href="/blog/moses">Moses&apos; own story</ArticleLink> never let him enter the
            Promised Land in his lifetime, yet here he is standing inside it, next to the One who
            fulfills everything both men pointed toward.
          </p>
          <p>The man who once thought he was the last faithful person left in Israel ends up standing beside Jesus Himself.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">💡 Lessons From Elijah&apos;s Life</h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Boldness for God does not make you immune to burnout</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah did not collapse after a failure. He collapsed right after his greatest victory.</p>
          <p>⚠️ Doing the right thing does not use up your fear in advance. Sometimes it uses up everything else first, and the fear shows up later, when you least expect it.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. God meets your body before He addresses your soul</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>God did not open with correction. He opened with food and sleep, twice, before He ever asked Elijah a question.</p>
          <p>
            💡 If you are running on empty, the most spiritual thing you can do tonight might be
            to eat something and go to bed. The same God who met Elijah under a tree understands{" "}
            <ArticleLink href="/blog/what-does-the-bible-say-about-anxiety">what an anxious, exhausted mind</ArticleLink>{" "}
            actually needs first.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. God&apos;s voice is not always the loud one</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah had just seen God answer by fire. On Horeb, God skipped the wind, the earthquake, and the fire, and spoke in a still small voice instead.</p>
          <p>📌 Do not assume God has gone quiet just because the dramatic answer you are hoping for has not come.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. You are never as alone as fear tells you</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah said twice, I, even I only, am left. He was wrong both times. There were seven thousand others he could not see.</p>
          <p>
            ❓ What is isolation telling you right now that{" "}
            <ArticleLink href="/blog/what-does-the-bible-say-about-fear">fear</ArticleLink> wants
            you to believe, instead of what is actually true?
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. God&apos;s justice moves on His own timeline</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The word against Ahab and Jezebel did not fail just because it waited. Ahab&apos;s humility bought his own lifetime some mercy, but the verdict still landed, later and exactly as spoken.</p>
          <p>
            📌 Like <ArticleLink href="/blog/who-was-job">Job</ArticleLink>, Elijah never got to see
            every answer on his own schedule. He had to trust the God who keeps His word even when
            the waiting makes no sense.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">6. You do not need the biggest voice in the room</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>One prophet against 450. Elijah was outnumbered on Mount Carmel, hunted afterward, and threatened by a queen with real power.</p>
          <p>📌 He still outlasted all of it, because the fight was never about numbers. It was about whose name he was calling on.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">📖 Key Verses From Elijah&apos;s Story</h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Kings 18:21</h3>
        <VerseQuote
          text="How long halt ye between two opinions? if the LORD be God, follow him: but if Baal, then follow him. And the people answered him not a word."
          reference="1 Kings 18:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah forces a decision the whole nation had been avoiding.</p>
          <p>Nobody answered, because nobody wanted to commit out loud.</p>
          <p>💡 Silence always feels safer than a decision, but it is a decision too.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Kings 19:4</h3>
        <VerseQuote
          text="But he himself went a day's journey into the wilderness, and came and sat down under a juniper tree: and he requested for himself that he might die; and said, It is enough; now, O LORD, take away my life; for I am not better than my fathers."
          reference="1 Kings 19:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>This is the most honest prayer in Elijah&apos;s whole story.</p>
          <p>He does not pretend to be fine. He tells God exactly how done he is.</p>
          <p>📌 God never punished him for that honesty. He fed him instead.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Kings 19:12</h3>
        <VerseQuote text="And after the earthquake a fire; but the LORD was not in the fire: and after the fire a still small voice." reference="1 Kings 19:12" />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Three displays of raw power, and God was in none of them.</p>
          <p>He was in the quiet that came after.</p>
          <p>💡 The loudest moment is not always where God is working hardest.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. James 5:17</h3>
        <VerseQuote
          text="Elias was a man subject to like passions as we are, and he prayed earnestly that it might not rain: and it rained not on the earth by the space of three years and six months."
          reference="James 5:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>James could have called Elijah fearless. He calls him ordinary instead.</p>
          <p>Subject to like passions as we are.</p>
          <p>📌 The power was never in Elijah&apos;s nerve. It was in whose name he prayed in.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Kings 2:11</h3>
        <VerseQuote
          text="And it came to pass, as they still went on, and talked, that, behold, there appeared a chariot of fire, and horses of fire, and parted them both asunder; and Elijah went up by a whirlwind into heaven."
          reference="2 Kings 2:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The man who once begged God to let him die is carried home alive, in fire, without ever tasting death.</p>
          <p>💡 God had the whole time been writing a very different ending than Elijah could see from under that tree.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">❓ Frequently Asked Questions About Elijah</h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Elijah a real person?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. Elijah appears as a historical figure throughout 1 and 2 Kings, active during the
          reign of a specific, datable king, Ahab. Scripture treats him the same way it treats
          every other prophet and king in those books: as a real man in real events, not a legend
          or a symbol.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Elijah ever die?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. 2 Kings 2:11 says he was taken up into heaven by a whirlwind in a chariot of fire,
          without dying first. The only other person in the Bible recorded as being taken this way
          rather than dying is Enoch, in Genesis 5:24.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Elijah want to die right after Mount Carmel?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Scripture does not explain his exact feelings, but the timing says a lot. He had just
          spent everything he had on the biggest confrontation of his life, and then received a
          credible death threat from Jezebel with no time to recover. Exhaustion, isolation, and
          fear hit him all at once, and God&apos;s first response was rest and food, not a lecture.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What does the still small voice mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          In 1 Kings 19:12, after a wind, an earthquake, and a fire passed by Elijah on the
          mountain, God spoke to him in a quiet voice rather than through any of those dramatic
          displays. It shows that God does not only speak in spectacular ways. Often He speaks
          gently, in the stillness right after the storm has passed.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why do Moses and Elijah appear with Jesus at the Transfiguration?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Matthew 17:3 records both men appearing and talking with Jesus on the mountain. Moses
          represented the Law, and Elijah represented the Prophets, the two pillars of the Old
          Testament. Their appearance alongside Jesus shows Him as the one both the Law and the
          Prophets were always pointing toward.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is the difference between Elijah and Elisha?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Elijah and Elisha are two different prophets. Elijah came first and ministered mainly
          under Ahab; Elisha was his successor, called at Horeb in 1 Kings 19:16 and given a double
          portion of Elijah&apos;s spirit in 2 Kings 2:9. Their names look similar in English, but
          they are separate men with separate ministries.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Elijah write a book of the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. Unlike Isaiah or Jeremiah, Elijah has no book of his own. Everything we know about
          him comes from 1 and 2 Kings, where he is a central character rather than the narrator
          or author.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How did Elijah call down fire from heaven?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He prayed, and God sent the fire. On Mount Carmel in 1 Kings 18:36-38 and again with the
          soldiers in 2 Kings 1:10-12, Elijah does not perform a ritual or claim personal power. He
          calls on the name of the LORD, and the fire is God&apos;s answer, not Elijah&apos;s trick.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is Elijah coming back before Jesus returns?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Malachi 4:5 promised that God would send Elijah before a great and dreadful day of the
          LORD. Jesus said in Matthew 11:14 that John the Baptist came in the spirit and power of
          Elijah, and many Christians see that as the fulfillment. Others, reading passages like
          Revelation 11, look for a more literal return still to come. Faithful Christians hold
          both views, and nothing about your salvation depends on settling it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is the spirit of Elijah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The phrase comes from passages like 2 Kings 2:15 and Luke 1:17, and it describes bold,
          uncompromising obedience to God, the kind that confronts wrong wherever it finds it. It
          is not a magic power to chase. It is the same willingness Elijah had to stand alone for
          God, even while being an ordinary, frightened man underneath it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happened to the 450 prophets of Baal?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          After the fire fell and the people cried out that the LORD is God, Elijah had the
          prophets of Baal seized and executed at the brook Kishon, following God&apos;s own law
          for prophets who led Israel into false worship. It is a hard detail, and the text does
          not soften it. False prophets who had already cost God&apos;s people dearly were not
          treated as a harmless alternative religion.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why is he called Elias in some parts of the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Elias is simply the Greek form of the Hebrew name Elijah. The Old Testament, written in
          Hebrew, calls him Elijah. The New Testament, written in Greek, calls him Elias, which is
          why James 5:17 and Matthew 17:3 use that spelling. Both names point to the same man.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Elijah perfect?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No, and Scripture never pretends he was. He ran from a threat right after his greatest
          victory, told God twice that he was the only faithful person left when he was not, and
          asked God to let him die. He is remembered as one of the boldest prophets in the Bible
          not because he never struggled, but because he kept obeying God in the middle of real
          fear and real exhaustion.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Elijah&apos;s story gives you something most Bible heroes do not.</p>
          <p>Permission to be exhausted right after you have done exactly what God asked.</p>
          <p>
            📌 <strong>Calling down fire did not make Elijah fearless. It was never supposed to.</strong>
          </p>
          <p>He was, in James&apos; own words, a man subject to like passions as we are.</p>
          <p>And the same God who fed him under a tree, spoke to him in a quiet voice, and corrected the lie that he was all alone is the same God who meets you right where you are too.</p>
          <p>You do not have to be stronger than Elijah was. He was not strong in that moment. He was just willing to be honest with God, and willing to keep walking afterward.</p>
          <p>
            📌 <strong>If you just did the hard, obedient thing and you feel empty instead of victorious, that is not a sign you failed. That is the moment to eat something, rest, and listen for the quiet voice.</strong>
          </p>
          <p>Read 1 Kings 19 tonight, slowly, and notice how patiently God handled a man who was done.</p>
          <p>Notice that He did not rush Elijah back to work. He let him rest first, speak honestly second, and only then gave him the next step.</p>
          <p>Then let Him handle you the same way.</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
