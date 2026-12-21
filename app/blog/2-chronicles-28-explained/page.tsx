import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("2-chronicles-28-explained", {
  title: "2 Chronicles 28 Explained: The King Who Shut the Temple Doors",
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

export default function TwoChroniclesTwentyEightExplainedPage() {
  return (
    <BlogPostShell
      slug="2-chronicles-28-explained"
      title={<>📖 2 Chronicles 28 Explained: The King Who Shut the Temple Doors</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>Jotham spent sixteen years refusing to walk through one specific door. His son spends this whole chapter locking it.</p>
            <p>
              <strong>2 Chronicles 28 explained</strong> is the reign of Ahaz, and it reads nothing like the three chapters
              before it. Amaziah had a divided heart. Uzziah had one bad afternoon after decades of good ones. Jotham quietly
              got it right. Ahaz is the first king in this whole stretch with no good years to balance against the bad ones at
              all.
            </p>
            <p>Maybe you have watched someone keep making the same decision worse, each time reaching for the wrong fix.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ What does it mean that Ahaz burned his own children in the fire?</li>
            <li>❓ Why does Israel, Judah&apos;s own rival kingdom, suddenly show mercy in the middle of this disaster?</li>
            <li>❓ Why does calling in Assyria for help make everything worse instead of better?</li>
            <li>❓ And why is Ahaz denied the one thing almost every king before him got, a grave among his own family?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This is the chapter where a king in David&apos;s own line looks at the one place God chose to be
              worshipped, and decides to close the door on it himself.</strong>
            </p>
            <p>
              Here is the chapter in order: Ahaz&apos;s sins named plainly before anything happens to him, the defeat that
              follows at the hands of Syria and then Israel, the prophet who stops a massacre of Judah&apos;s own captives,
              the help from Assyria that costs everything and fixes nothing, the final collapse into worshipping the gods
              that had just beaten him, and the burial that remembers exactly what kind of king he was.
            </p>
            <p>Read it as the lowest point this family of kings reaches, and the chapter right after Hezekiah has to undo.</p>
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
            <ArticleLink href="/blog/2-chronicles-27-explained">2 Chronicles 27</ArticleLink> closed with Jotham dying
            quietly, buried in the city of David with no scandal attached to his name, the one calm death in a family that
            had otherwise seen murder, conspiracy, and leprosy in three straight chapters. Chronicles had already told you
            why: Jotham &quot;prepared his ways before the LORD his God,&quot; the exact opposite order of cause and effect
            that undid his own father Uzziah one chapter earlier.
          </p>
          <p>
            📌 <strong>Jotham&apos;s whole chapter was nine verses because he gave the writer so little to unpack. Ahaz is
            about to give the writer twenty seven.</strong> A son who watched his father correct one specific sin is about to
            commit nearly every sin available to a king of Judah, in a single reign.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 2 Chronicles 28 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. A King Who Did Not Do Right, Named Plainly (verses 1 to 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Every king so far in this stretch of Chronicles opens with some version of &quot;he did that which was right.&quot;
            Ahaz is the first to break that pattern outright.
          </p>
        </div>
        <VerseQuote
          text="Ahaz was twenty years old when he began to reign, and he reigned sixteen years in Jerusalem: but he did not that which was right in the sight of the LORD, like David his father:"
          reference="2 Chronicles 28:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>Notice the comparison point.</strong> Amaziah was measured against Amaziah, Uzziah against Amaziah,
            Jotham against Uzziah. Ahaz is measured against David himself, the standard every king in this line is really
            judged by, and the verse says flatly that he does not meet it.
          </p>
        </div>
        <VerseQuote
          text="For he walked in the ways of the kings of Israel, and made also molten images for Baalim."
          reference="2 Chronicles 28:2"
        />
        <VerseQuote
          text="Moreover he burnt incense in the valley of the son of Hinnom, and burnt his children in the fire, after the abominations of the heathen whom the LORD had cast out before the children of Israel."
          reference="2 Chronicles 28:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Read verse 3 slowly. This is the first time any king in this family is recorded doing this.</strong>{" "}
            The valley of the son of Hinnom, just outside Jerusalem, was where worship of the god Molech was practiced by
            burning children as offerings. The law given through Moses named this exact act by name and forbade it in the
            strongest terms the text has.
          </p>
        </div>
        <VerseQuote
          text="And thou shalt not let any of thy seed pass through the fire to Molech, neither shalt thou profane the name of thy God: I am the LORD."
          reference="Leviticus 18:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Uzziah overstepped a boundary inside the temple. Amaziah bowed to idols he had just defeated. Ahaz goes
            further than either of them, importing the single practice Scripture treats as the clearest marker of the
            nations God had removed from the land in the first place.
          </p>
        </div>
        <VerseQuote
          text="He sacrificed also and burnt incense in the high places, and on the hills, and under every green tree."
          reference="2 Chronicles 28:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 High places, hills, and green trees were not three separate failures. They describe worship scattered
            everywhere except the one place God had actually chosen. Jotham&apos;s chapter already told you the nation kept
            the high places alive under a good king. Ahaz is the first king in this stretch to join them there himself.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Defeat From Syria, Then a Slaughter From Israel (verses 5 to 8)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Chronicles moves straight from the sin to its cost, with no gap between them.</p>
        </div>
        <VerseQuote
          text="Wherefore the LORD his God delivered him into the hand of the king of Syria; and they smote him, and carried away a great multitude of them captives, and brought them to Damascus. And he was also delivered into the hand of the king of Israel, who smote him with a great slaughter."
          reference="2 Chronicles 28:5"
        />
        <VerseQuote
          text="For Pekah the son of Remaliah slew in Judah an hundred and twenty thousand in one day, which were all valiant men; because they had forsaken the LORD God of their fathers."
          reference="2 Chronicles 28:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 <strong>One hundred and twenty thousand is the largest single day death toll named anywhere in this stretch of
            Chronicles.</strong> Pekah is king of the breakaway northern kingdom, Judah&apos;s own estranged brothers, and the
            verse states the cause directly: not Israel&apos;s strength, but Judah&apos;s own abandonment of the LORD.
          </p>
          <p>Syria and Israel were acting together, and the attack on Jerusalem itself is the same crisis Isaiah describes.</p>
        </div>
        <VerseQuote
          text="And it came to pass in the days of Ahaz the son of Jotham, the son of Uzziah, king of Judah, that Rezin the king of Syria, and Pekah the son of Remaliah, king of Israel, went up toward Jerusalem to war against it, but could not prevail against it."
          reference="Isaiah 7:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Isaiah calls this same campaign a failure against the capital itself, &quot;could not prevail against it.&quot;
            Chronicles is not describing a different war. It is filling in what that same war cost Judah in the field, even
            while Jerusalem&apos;s walls held.
          </p>
        </div>
        <VerseQuote
          text="And Zichri, a mighty man of Ephraim, slew Maaseiah the king's son, and Azrikam the governor of the house, and Elkanah that was next to the king."
          reference="2 Chronicles 28:7"
        />
        <VerseQuote
          text="And the children of Israel carried away captive of their brethren two hundred thousand, women, sons, and daughters, and took also away much spoil from them, and brought the spoil to Samaria."
          reference="2 Chronicles 28:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 Ahaz loses his own son, two of his top officials, and two hundred thousand of his people in captivity, all in
            the same campaign his own idolatry set in motion. Nothing in the chapter suggests this is unfair. Verse 6 already
            named the reason.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. A Prophet Stops a Massacre of Judah&apos;s Own People (verses 9 to 15)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Israel&apos;s victorious army marches the captives home to Samaria, and the one voice that stops what happens
            next comes from inside Israel itself, not from Judah.
          </p>
        </div>
        <VerseQuote
          text="But a prophet of the LORD was there, whose name was Oded: and he went out before the host that came to Samaria, and said unto them, Behold, because the LORD God of your fathers was wroth with Judah, he hath delivered them into your hand, and ye have slain them in a rage that reacheth up unto heaven."
          reference="2 Chronicles 28:9"
        />
        <VerseQuote
          text="And now ye purpose to keep under the children of Judah and Jerusalem for bondmen and bondwomen unto you: but are there not with you, even with you, sins against the LORD your God?"
          reference="2 Chronicles 28:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Oded does not deny that Judah deserved this. He denies that Israel has any standing to turn it into
            slavery.</strong> Being the instrument of God&apos;s judgment on someone else never makes the instrument innocent.
            Israel has &quot;sins against the LORD&quot; of its own, the same God, the same accountability.
          </p>
        </div>
        <VerseQuote
          text="Now hear me therefore, and deliver the captives again, which ye have taken captive of your brethren: for the fierce wrath of the LORD is upon you."
          reference="2 Chronicles 28:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Four named men back him, by name, in a chapter otherwise full of anonymous disasters.</p>
        </div>
        <VerseQuote
          text="Then certain of the heads of the children of Ephraim, Azariah the son of Johanan, Berechiah the son of Meshillemoth, and Jehizkiah the son of Shallum, and Amasa the son of Hadlai, stood up against them that came from the war,"
          reference="2 Chronicles 28:12"
        />
        <VerseQuote
          text="And said unto them, Ye shall not bring in the captives hither: for whereas we have offended against the LORD already, ye intend to add more to our sins and to our trespass: for our trespass is great, and there is fierce wrath against Israel."
          reference="2 Chronicles 28:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 These four names appear nowhere else in Chronicles. They exist in the text for exactly one purpose, to be
            remembered as the men who said no.
          </p>
        </div>
        <VerseQuote
          text="So the armed men left the captives and the spoil before the princes and all the congregation."
          reference="2 Chronicles 28:14"
        />
        <VerseQuote
          text="And the men which were expressed by name rose up, and took the captives, and with the spoil clothed all that were naked among them, and arrayed them, and shod them, and gave them to eat and to drink, and anointed them, and carried all the feeble of them upon asses, and brought them to Jericho, the city of palm trees, to their brethren: then they returned to Samaria."
          reference="2 Chronicles 28:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 <strong>Clothed, fed, anointed, carried home on donkeys when too weak to walk.</strong> This is not a grudging
            release. It is active care for people Israel had every political reason to keep. In a chapter built almost
            entirely out of Judah&apos;s own failures, the one scene of real mercy belongs to the kingdom that split away
            generations earlier and is almost never shown this way anywhere else in Chronicles.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Help From Assyria That Costs Everything and Fixes Nothing (verses 16 to 21)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            With Syria and Israel already pressing him, Ahaz faces two more fronts and reaches for a solution no king in this
            family has tried before.
          </p>
        </div>
        <VerseQuote
          text="At that time did king Ahaz send unto the kings of Assyria to help him."
          reference="2 Chronicles 28:16"
        />
        <VerseQuote
          text="For again the Edomites had come and smitten Judah, and carried away captives."
          reference="2 Chronicles 28:17"
        />
        <VerseQuote
          text="The Philistines also had invaded the cities of the low country, and of the south of Judah, and had taken Bethshemesh, and Ajalon, and Gederoth, and Shocho with the villages thereof, and Timnah with the villages thereof, Gimzo also and the villages thereof: and they dwelt there."
          reference="2 Chronicles 28:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            👀 Bethshemesh is the same town where{" "}
            <ArticleLink href="/blog/2-chronicles-25-explained">Amaziah was routed by Israel</ArticleLink> two kings earlier.
            Judah is losing ground on every border at once, to Syria, Israel, Edom, and the Philistines in the same reign.
          </p>
        </div>
        <VerseQuote
          text="For the LORD brought Judah low because of Ahaz king of Israel; for he made Judah naked, and transgressed sore against the LORD."
          reference="2 Chronicles 28:19"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Chronicles calls Ahaz &quot;king of Israel&quot; here even though he rules Judah, an unusual wording some
            Bible teachers read as the writer pointedly refusing to let Ahaz hide behind David&apos;s line, grouping him with
            the very kings of the north whose ways he had already copied in verse 2. Either way, the verse names the cause
            the same way verse 6 already did: not the armies arrayed against him, but what Ahaz himself did first.
          </p>
        </div>
        <VerseQuote
          text="And Tilgathpilneser king of Assyria came unto him, and distressed him, but strengthened him not."
          reference="2 Chronicles 28:20"
        />
        <VerseQuote
          text="For Ahaz took away a portion out of the house of the LORD, and out of the house of the king, and of the princes, and gave it unto the king of Assyria: but he helped him not."
          reference="2 Chronicles 28:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Ahaz pays the full price of an alliance and receives none of its benefit.</strong> The temple, the
            palace, and the nobles all hand over treasure, and Assyria&apos;s king takes it while leaving Judah more
            pressured than before, not less. The same king Ahaz was so eager to buy also appears in Isaiah&apos;s account of
            this exact crisis, the crisis Ahaz was trying to solve by calling him in.
          </p>
        </div>
        <VerseQuote
          text="Then said the LORD unto Isaiah, Go forth now to meet Ahaz, thou, and Shearjashub thy son, at the end of the conduit of the upper pool in the highway of the fuller's field; And say unto him, Take heed, and be quiet; fear not, neither be fainthearted for the two tails of these smoking firebrands."
          reference="Isaiah 7:3 and 4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Isaiah met Ahaz in the middle of this same siege with a direct word: do not be afraid, and do not go looking
            for your own rescue. Chronicles never mentions that meeting at all. It simply shows you the rescue Ahaz went
            looking for instead, and what it actually bought him.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Worse in Distress, Not Better (verses 22 to 25)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>A failed alliance would be the low point of most reigns. Chronicles is explicit that Ahaz goes lower still.</p>
        </div>
        <VerseQuote
          text="And in the time of his distress did he trespass yet more against the LORD: this is that king Ahaz."
          reference="2 Chronicles 28:22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;This is that king Ahaz&quot; reads like the writer stopping to underline the name, almost in
            disbelief.</strong> Pressure did not humble him. It pushed him further in the same direction.
          </p>
        </div>
        <VerseQuote
          text="For he sacrificed unto the gods of Damascus, which smote him: and he said, Because the gods of the kings of Syria help them, therefore will I sacrifice to them, that they may help me. But they were the ruin of him, and of all Israel."
          reference="2 Chronicles 28:23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Compare this to{" "}
            <ArticleLink href="/blog/2-chronicles-25-explained">Amaziah bowing to the gods of Edom right after beating
            them</ArticleLink>. Ahaz goes a step further and worships the gods of the nation that just defeated him,
            reasoning that their gods must be stronger since Syria won. The text calls the logic out directly: these gods
            were his ruin, not his help.
          </p>
        </div>
        <VerseQuote
          text="And Ahaz gathered together the vessels of the house of God, and cut in pieces the vessels of the house of God, and shut up the doors of the house of the LORD, and he made him altars in every corner of Jerusalem."
          reference="2 Chronicles 28:24"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Read that verse against what Uzziah did one family back.</strong> Uzziah tried to force his way
            further into the temple than he was allowed and was struck down for it. Ahaz does the opposite. He cuts up the
            temple&apos;s own furnishings and shuts its doors from the outside, closing the one place God had chosen to be
            worshipped at all.
          </p>
        </div>
        <VerseQuote
          text="And in every several city of Judah he made high places to burn incense unto other gods, and provoked to anger the LORD God of his fathers."
          reference="2 Chronicles 28:25"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The nation had kept scattered high places alive under good kings for generations. Ahaz is the first to build
            them in every city as official policy, while the one central house of worship sits locked.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. A Burial That Remembers What Kind of King He Was (verses 26 and 27)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter closes with the same formula every reign gets, and then one line that breaks the pattern.</p>
        </div>
        <VerseQuote
          text="Now the rest of his acts and of all his ways, first and last, behold, they are written in the book of the kings of Judah and Israel."
          reference="2 Chronicles 28:26"
        />
        <VerseQuote
          text="And Ahaz slept with his fathers, and they buried him in the city, even in Jerusalem: but they brought him not into the sepulchres of the kings of Israel: and Hezekiah his son reigned in his stead."
          reference="2 Chronicles 28:27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Remember what happened to Uzziah for one afternoon of pride: buried in a field attached to the royal
            tombs, not inside them, because he was a leper.</strong> Ahaz gets buried in Jerusalem itself, but even he is kept
            out of the royal sepulchres entirely, a harder exclusion than Uzziah&apos;s. A reign built on child sacrifice, a
            locked temple, and borrowed gods earns a verdict the grave itself carries forward.
          </p>
          <p>His son inherits a kingdom with a padlocked temple, and starts exactly there.</p>
        </div>
        <VerseQuote
          text="He in the first year of his reign, in the first month, opened the doors of the house of the LORD, and repaired them."
          reference="2 Chronicles 29:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Hezekiah&apos;s very first recorded act as king is undoing his father&apos;s very last one. The door Ahaz shut
            in verse 24 is the first thing the next chapter reopens.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 2 Chronicles 28 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Why does 2 Kings 16 never mention the prophet Oded or the captives being returned?</strong> What the
            text says: 2 Kings 16 covers Ahaz&apos;s idolatry, the Syro-Ephraimite war, the appeal to Assyria, and in
            unique detail an altar Ahaz copied from Damascus and installed in the temple in place of the original bronze
            altar, but it never names Oded or describes any captives being released. How this is read: both books agree
            completely on Ahaz&apos;s sin and its military cost. Kings, tracking what actually changed inside the temple
            building itself, keeps the altar substitution. Chronicles, written to show a divided nation that repentance and
            mercy are still possible even between estranged brothers, keeps the one scene in this whole reign where someone
            does the right thing. Each book keeps the detail that serves what it is teaching.
          </p>
          <p>
            <strong>Is it fair that Israel, which also worshipped false gods for generations, gets to deliver God&apos;s
            judgment on Judah at all?</strong> What the text says: verse 6 names Judah&apos;s own abandonment of the LORD as
            the reason for the defeat, while Oded&apos;s own speech in verses 9 and 10 states plainly that Israel has
            &quot;sins against the LORD your God&quot; of its own. How this is read: Chronicles does not treat Israel as
            righteous for winning. It treats Israel as an instrument of judgment that still answers for how it used the
            victory, which is exactly why the chapter spends six verses on Oded stopping them from turning it into slavery.
            Being used to judge someone else&apos;s sin is never proof of your own innocence.
          </p>
          <p>
            <strong>Why does Isaiah 7&apos;s offer of a sign, and the Immanuel prophecy, never appear in Chronicles at
            all?</strong> What the text says: Isaiah 7 records Isaiah meeting Ahaz during this same siege, inviting him to
            ask for any sign he wanted, and Ahaz refusing in a show of false humility, &quot;I will not ask, neither will I
            tempt the LORD.&quot; 2 Chronicles 28 covers the same war without ever mentioning that meeting. How this is
            read: Chronicles and Isaiah are written for different purposes, a national history of the kings versus a
            prophet&apos;s own record of his ministry. Chronicles shows you what Ahaz did instead of trusting God, the
            alliance with Assyria and the gods of Damascus. Isaiah shows you the exact moment he was offered a reason to
            trust God and declined it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 2 Chronicles 28
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 2 Chronicles 28:1</h3>
        <VerseQuote
          text="Ahaz was twenty years old when he began to reign, and he reigned sixteen years in Jerusalem: but he did not that which was right in the sight of the LORD, like David his father:"
          reference="2 Chronicles 28:1"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The first king in this stretch of Chronicles measured against David himself instead of his own father, and found
          to fall short from the opening verse.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 2 Chronicles 28:9</h3>
        <VerseQuote
          text="But a prophet of the LORD was there, whose name was Oded: and he went out before the host that came to Samaria, and said unto them, Behold, because the LORD God of your fathers was wroth with Judah, he hath delivered them into your hand, and ye have slain them in a rage that reacheth up unto heaven."
          reference="2 Chronicles 28:9"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A voice of conscience from the one kingdom this stretch of Chronicles almost never shows in a good light,
          interrupting a victory before it turns into a massacre.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 2 Chronicles 28:21</h3>
        <VerseQuote
          text="For Ahaz took away a portion out of the house of the LORD, and out of the house of the king, and of the princes, and gave it unto the king of Assyria: but he helped him not."
          reference="2 Chronicles 28:21"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The full price of a rescue paid in full, with none of the rescue actually delivered.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 2 Chronicles 28:22</h3>
        <VerseQuote
          text="And in the time of his distress did he trespass yet more against the LORD: this is that king Ahaz."
          reference="2 Chronicles 28:22"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that names the whole pattern of this reign, pressure making a bad king worse instead of humbling him.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 2 Chronicles 28:24</h3>
        <VerseQuote
          text="And Ahaz gathered together the vessels of the house of God, and cut in pieces the vessels of the house of God, and shut up the doors of the house of the LORD, and he made him altars in every corner of Jerusalem."
          reference="2 Chronicles 28:24"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The single most direct act of hostility toward the temple by any king in this family, undone the very next chapter
          by his own son.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 2 Chronicles 28
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What is 2 Chronicles 28 about?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Ahaz becomes king of Judah and leads the nation into its worst idolatry yet, including burning his own children as
          offerings. Judah is defeated by Syria and Israel, a prophet named Oded stops Israel from enslaving the Judean
          captives, and Ahaz&apos;s appeal to Assyria for help costs him everything and gains him nothing. He ends his reign by
          shutting the temple doors and is denied burial among the kings.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Ahaz in the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Ahaz was king of Judah for sixteen years, the son of Jotham and father of Hezekiah. He is remembered as one of the
          most idolatrous kings in David&apos;s line, the first in this stretch of Chronicles with no period of faithfulness to
          balance against his failures.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Ahaz really sacrifice his own children?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 3 says plainly that he &quot;burnt his children in the fire,&quot; following the practice of the nations God had
          removed from the land. This was worship associated with the god Molech, explicitly forbidden in Leviticus 18:21,
          and no earlier king in this family is recorded doing it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was the prophet Oded?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Oded was a prophet of the LORD active in the northern kingdom of Israel, not Judah. He confronted Israel&apos;s own
          victorious army as they brought Judean captives to Samaria, warning them that their own sins left them in no
          position to enslave their defeated brothers.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Israel release the captives instead of keeping them?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Oded&apos;s warning was backed by four named leaders of Ephraim, who told the returning army plainly that enslaving
          Judah would add to sins Israel had already committed against the LORD. Convinced, the army clothed, fed, and
          carried the weakest captives home to Jericho rather than keeping them.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why didn&apos;t Assyria actually help Ahaz?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 20 says Assyria&apos;s king &quot;distressed him, but strengthened him not.&quot; Ahaz paid heavily in treasure from the
          temple, the palace, and the nobles for an alliance that added pressure rather than relief, even though Assyria did
          deal with Syria as a separate matter of its own interest.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How does this chapter connect to Isaiah 7 and the Immanuel prophecy?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Isaiah 7 records the same war, Syria and Israel marching against Jerusalem, and the same king Ahaz. Isaiah offered
          Ahaz any sign he wanted as proof God would deliver Judah; Ahaz refused to ask, and Isaiah gave the Immanuel
          prophecy anyway, which Christians read as the first clear promise of Jesus&apos;s virgin birth.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why does 2 Chronicles 28:19 call Ahaz &quot;king of Israel&quot; when he ruled Judah?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The verse&apos;s wording is unusual, and the text itself never explains it directly. Some Bible teachers read it as a
          deliberate jab, grouping Ahaz with the northern kings whose ways he had already copied rather than with David&apos;s
          line he was supposed to represent.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What did Ahaz do to the temple itself?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 24 says he cut up the temple&apos;s own vessels and shut its doors entirely, then built altars to other gods in
          every corner of Jerusalem and high places in every city of Judah. This went further than any earlier king,
          closing the one place of true worship rather than merely neglecting it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why was Ahaz denied burial with the other kings?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Verse 27 says he was buried in Jerusalem but not brought into the sepulchres of the kings, a harder exclusion than
          even Uzziah received for his leprosy one family earlier. It stands as the chapter&apos;s final verdict on a reign built
          around child sacrifice and a locked temple.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happened to the temple after Ahaz died?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          His son Hezekiah&apos;s first recorded act as king, in the very first month of his reign, was opening and repairing the
          temple doors his father had shut. The next chapter of Chronicles begins exactly where this one locked the door.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>2 Chronicles 28 is the floor this family of kings hits before Hezekiah starts building back up from it.</p>
          <p>
            📌 <strong>Pressure reveals direction, it does not create it.</strong> Ahaz did not turn to child sacrifice and
            foreign gods because Syria and Israel attacked him. He was already doing both before the armies ever moved, and
            the pressure only pushed him further the same way.
          </p>
          <p>
            📌 <strong>Being used by God to judge someone else is not the same as being innocent yourself.</strong>{" "}
            Oded&apos;s warning to Israel&apos;s own army is the one moment of mercy in the whole chapter, and it comes from exactly
            the kingdom you would least expect to deliver it.
          </p>
          <p>
            📌 <strong>A rescue that costs you everything and changes nothing is not a rescue.</strong> Ahaz emptied the
            temple and the palace to buy Assyria&apos;s help and got distress instead of strength for the payment.
          </p>
          <p>You probably are not locking a literal building to keep God out of it.</p>
          <p>So here is your one next step.</p>
          <p>
            Look at whatever you have been leaning on for rescue that keeps costing you more while helping you less, and ask
            honestly whether it was ever going to be the answer at all.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
