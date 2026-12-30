import Link from "next/link";
import BlogPostShell from "@/components/blog/BlogPostShell";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("who-was-peter");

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

export default function WhoWasPeterPage() {
  return (
    <BlogPostShell
      slug="who-was-peter"
      title={<>📖 Who Was Peter? The Disciple Who Failed and Was Restored</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>You said something you cannot take back.</p>
            <p>You walked away from someone when they needed you to stay.</p>
            <p>And now a quiet voice tells you that you proved who you really are.</p>
            <p>
              📌 <strong>That voice is lying. Peter is the proof.</strong>
            </p>
            <p>He is one of the most famous names in the Bible.</p>
            <p>And he got there by failing in public, not by never failing at all.</p>
            <p>He sank in front of everyone. He denied knowing Jesus three times in one night.</p>
            <p>Then Jesus looked at him, and later built His church on him anyway.</p>
            <p>Maybe you have heard his name a hundred times and still could not tell anyone his story.</p>
            <p>You know the rooster crowed. You might not know why, or what happened after.</p>
            <p>
              You might not know that the same mouth that denied Jesus three times also preached the
              sermon that saved three thousand people in a single day.
            </p>
            <p>
              This is the full story of Peter in the Bible, walked through in order, straight from
              the text. Who he was. What he actually did. And how one honest conversation on a
              beach turned a frightened man into a bold preacher.
            </p>
            <p>Let&apos;s meet him where it started.</p>
          </div>
        </>
      }
    >
      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🕰️ Who Peter Was</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Peter&apos;s birth name was Simon.</p>
          <p>He was a fisherman from Bethsaida, working the Sea of Galilee with his brother Andrew.</p>
          <p>Later Scripture places his home in Capernaum, where he and his family likely moved for the fishing trade.</p>
          <p>He was married. Scripture mentions his mother in law, so he had a wife.</p>
          <p>
            📌 His story runs through all four Gospels, into the book of Acts, and he wrote two
            letters that carry his name: <strong>1 Peter</strong> and <strong>2 Peter</strong>.
          </p>
          <p>He was loud, impulsive, and usually the first one to speak.</p>
          <p>Luke records that James and John were partners with Simon in the fishing business, so the three of them already knew each other well before Jesus called any of them.</p>
          <p>Out of the twelve disciples, Peter, James, and John were the three Jesus kept closest.</p>
          <p>They were the only ones with Him at the Mount of Transfiguration and in Gethsemane.</p>
          <p>
            💡 Understand this and the rest makes sense: Jesus did not pick Peter because he was
            already steady. He picked him and then spent three years making him steady.
          </p>
          <p>Now here is how it actually went.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">📖 The Life of Peter</h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. The Fisherman Jesus Renamed</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Peter does not meet Jesus by accident.</p>
          <p>
            His brother Andrew had been following John the Baptist, and when John pointed at Jesus
            and called Him the Lamb of God, Andrew left to go find his brother first.
          </p>
          <p>📌 Andrew&apos;s very first recorded act as a disciple was bringing Simon to Jesus.</p>
          <p>The first time Jesus meets Simon, He does something strange.</p>
          <p>He looks at him and gives him a new name on the spot.</p>
        </div>
        <VerseQuote
          text="And he brought him to Jesus. And when Jesus beheld him, he said, Thou art Simon the son of Jona: thou shalt be called Cephas, which is by interpretation, A stone."
          reference="John 1:42"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Cephas is Aramaic. Peter is the Greek version. Both mean the same thing.</p>
          <p>
            📌 <strong>Rock.</strong> Jesus named a loud, unsteady fisherman after something solid,
            before he had done a single thing to earn it.
          </p>
          <p>Later, by the shore, Jesus calls him properly.</p>
        </div>
        <VerseQuote
          text="And Jesus, walking by the sea of Galilee, saw two brethren, Simon called Peter, and Andrew his brother, casting a net into the sea: for they were fishers. And he saith unto them, Follow me, and I will make you fishers of men. And they straightway left their nets, and followed him."
          reference="Matthew 4:18 to 20"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>No resume check. No waiting period.</p>
          <p>Just a net dropped on the shore and a life that changed direction that afternoon.</p>
          <p>
            💡 God calls you by what He is going to make you, not by what you already are.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Walking on Water, and Sinking</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jesus had sent the disciples ahead by boat while He prayed alone on a mountain.</p>
          <p>A storm came up in the night, and the boat was fighting the waves.</p>
          <p>Then they saw Him walking toward them on the water, and they were terrified.</p>
          <p>Peter answers that fear with a request nobody else in the boat makes.</p>
        </div>
        <VerseQuote
          text="And Peter answered him and said, Lord, if it be thou, bid me come unto thee on the water. And he said, Come. And when Peter was come down out of the ship, he walked on the water, to go to Jesus."
          reference="Matthew 14:28 and 29"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>For a few steps, it worked.</strong> He was actually doing it.
          </p>
          <p>Then he noticed the wind.</p>
        </div>
        <VerseQuote
          text="But when he saw the wind boisterous, he was afraid; and beginning to sink, he cried, saying, Lord, save me. And immediately Jesus stretched forth his hand, and caught him, and said unto him, O thou of little faith, wherefore didst thou doubt?"
          reference="Matthew 14:30 and 31"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Notice what Jesus does not do.</p>
          <p>He does not let him sink first and lecture him after.</p>
          <p>
            <strong>He stretches out His hand the moment Peter cries out, mid fall.</strong>
          </p>
          <p>⚠️ The sinking was real. So was the hand that caught him before he went under.</p>
          <p>
            💡 Peter is still the only one who got out of the boat. Eleven other men stayed seated
            and dry, and none of them are remembered for sinking.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. &quot;Thou Art the Christ,&quot; and a Rebuke a Few Verses Later
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>At Caesarea Philippi, Jesus asks His disciples a direct question.</p>
          <p>Who do people say that I am? Then, who do you say that I am?</p>
          <p>Peter answers first, and he answers right.</p>
        </div>
        <VerseQuote
          text="And Simon Peter answered and said, Thou art the Christ, the Son of the living God."
          reference="Matthew 16:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jesus tells him flesh and blood did not reveal that. His Father in heaven did.</p>
          <p>Then comes one of the most debated verses in the whole Bible.</p>
        </div>
        <VerseQuote
          text="And I say also unto thee, That thou art Peter, and upon this rock I will build my church; and the gates of hell shall not prevail against it."
          reference="Matthew 16:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Christians read that rock differently, and it is worth saying plainly rather than
            picking a side for you.
          </p>
          <p>
            Many Catholic readers take Peter himself as the rock, the first in an unbroken line of
            leadership for the whole church, which is the foundation for the papacy.
          </p>
          <p>
            Many Protestant readers point to the wordplay in the Greek, where Peter is petros, a
            stone, and rock is petra, bedrock, and take the rock as Peter&apos;s confession that
            Jesus is the Christ, the truth the whole church stands on rather than one man&apos;s
            office.
          </p>
          <p>Both readings agree on this much: the church is not built on a man who never fails.</p>
          <p>Because six verses later, the same mouth says something very different.</p>
          <p>Jesus starts telling the disciples He must suffer, be killed, and rise again.</p>
        </div>
        <VerseQuote
          text="Then Peter took him, and began to rebuke him, saying, Be it far from thee, Lord: this shall not be unto thee. But he turned, and said unto Peter, Get thee behind me, Satan: thou art an offence unto me: for thou savourest not the things that be of God, but those that be of men."
          reference="Matthew 16:22 and 23"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>From Blessed art thou to Get thee behind me, Satan, in the same conversation.</p>
          <p>
            ⚠️ Getting one thing wonderfully right does not make you safe from getting the next
            thing badly wrong.
          </p>
          <p>Peter wanted a Christ with no cross. Jesus would not trade the plan for his comfort.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. The Sword in the Garden</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The night Jesus is betrayed, He warns Peter plainly what is coming.</p>
        </div>
        <VerseQuote
          text="And the Lord said, Simon, Simon, behold, Satan hath desired to have you, that he may sift you as wheat: but I have prayed for thee, that thy faith fail not: and when thou art converted, strengthen thy brethren."
          reference="Luke 22:31 and 32"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Jesus prayed for Peter before Peter ever failed Him.</strong> The failure was
            coming, and the prayer came first.
          </p>
          <p>Peter insists he is ready to go to prison, even to death, with Jesus.</p>
        </div>
        <VerseQuote
          text="Peter answered and said unto him, Though all men shall be offended because of thee, yet will I never be offended. Jesus said unto him, Verily I say unto thee, That this night, before the cock crow, thou shalt deny me thrice. Peter said unto him, Though I should die with thee, yet will I not deny thee."
          reference="Matthew 26:33 to 35"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Notice that is not a small promise. He said it twice, and meant it both times.</p>
          <p>
            ⚠️ Sincerity is not the same as strength. Peter was not lying about his love. He was
            simply wrong about how strong it would be in the moment that mattered.
          </p>
          <p>Hours later, soldiers come for Jesus in the garden of Gethsemane.</p>
          <p>Peter does exactly what he said he would do. He fights.</p>
        </div>
        <VerseQuote
          text="Then Simon Peter having a sword drew it, and smote the high priest's servant, and cut off his right ear. The servant's name was Malchus."
          reference="John 18:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>One man against an armed crowd. It was brave. It was also exactly the wrong fight.</p>
        </div>
        <VerseQuote
          text="Then said Jesus unto Peter, Put up thy sword into the sheath: the cup which my Father hath given me, shall I not drink it?"
          reference="John 18:11"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jesus heals the servant&apos;s ear with His own hands, undoing the damage His friend caused.</p>
          <p>
            💡 Peter was ready to die fighting for Jesus. What Jesus actually needed from him that
            night was something much harder: to stay, watch, and not run the plan his own way.
          </p>
          <p>
            A man who had drawn a sword minutes earlier could not keep that courage up for long.
            <ArticleLink href="/blog/who-was-judas"> Judas</ArticleLink> had already walked away from
            Jesus that same night and never came back. Peter was about to walk away too, and his
            story would go very differently.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Three Denials by a Fire</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>They arrest Jesus and take Him to the high priest&apos;s house.</p>
          <p>Peter follows, but Scripture is honest about how.</p>
        </div>
        <VerseQuote
          text="Then took they him, and led him, and brought him into the high priest's house. And Peter followed afar off."
          reference="Luke 22:54"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Afar off. Close enough to watch, far enough to deny he was there if asked.</p>
          <p>He sits by a fire in the courtyard with strangers to warm himself.</p>
          <p>Then a servant girl looks at him closely.</p>
        </div>
        <VerseQuote
          text="But a certain maid beheld him as he sat by the fire, and earnestly looked upon him, and said, This man was also with him. And he denied him, saying, Woman, I know him not."
          reference="Luke 22:56 and 57"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Not a soldier. Not a priest. A servant girl, and he denies it instantly.</p>
          <p>About an hour later, two more people recognize him. He denies it twice more.</p>
          <p>
            ⚠️ <strong>Three denials, each one easier than the last.</strong> That is how it usually
            goes. The first compromise is the hardest one.
          </p>
          <p>Then the sound Jesus had warned him about.</p>
        </div>
        <VerseQuote
          text="And Peter said, Man, I know not what thou sayest. And immediately, while he yet spake, the cock crew. And the Lord turned, and looked upon Peter. And Peter remembered the word of the Lord, how he had said unto him, Before the cock crow, thou shalt deny me thrice. And Peter went out, and wept bitterly."
          reference="Luke 22:60 to 62"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>The Lord turned, and looked upon Peter.</strong> Not a word. Just a look, from
            a man already beaten and bound, across a courtyard.
          </p>
          <p>That look did more than any accusation could have.</p>
          <p>
            💡 Conviction does not always come loud. Sometimes it comes as one quiet look that you
            cannot explain away.
          </p>
          <p>He went out and wept bitterly. That is where this part of the story leaves him.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. Restored by Another Fire: &quot;Lovest Thou Me?&quot;
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jesus rose from the dead. The women found the empty tomb and ran to tell the others.</p>
          <p>
            Peter and John ran to see it for themselves, after{" "}
            <ArticleLink href="/blog/who-was-mary-magdalene">Mary Magdalene</ArticleLink> brought the
            news, and found the tomb empty, exactly as she said.
          </p>
          <p>
            But Jesus and Peter still had something unfinished between them. So one morning, Peter
            goes back to what he knows and takes some of the others fishing on the Sea of Galilee.
          </p>
          <p>They fish all night and catch nothing, until a stranger on the shore tells them where to cast.</p>
          <p>John recognizes Him first and says the words that change everything: It is the Lord.</p>
        </div>
        <VerseQuote
          text="Therefore that disciple whom Jesus loved saith unto Peter, It is the Lord. Now when Simon Peter heard that it was the Lord, he girt his fisher's coat unto him, (for he was naked,) and did cast himself into the sea."
          reference="John 21:7"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>He did not wait for the boat.</strong> He put his coat on and jumped straight
            into the water to get to Jesus faster.
          </p>
          <p>
            💡 That is still the same impulsive man who tried to walk on water years earlier. Some
            things about you Jesus never asks you to change.
          </p>
          <p>Back on shore, Jesus already has breakfast cooking over a charcoal fire.</p>
          <p>
            📌 <strong>A charcoal fire.</strong> The same kind of fire Peter stood beside when he
            denied Him three times.
          </p>
          <p>Jesus does not avoid the memory. He walks Peter straight back into it, on purpose.</p>
        </div>
        <VerseQuote
          text="So when they had dined, Jesus saith to Simon Peter, Simon, son of Jonas, lovest thou me more than these? He saith unto him, Yea, Lord; thou knowest that I love thee. He saith unto him, Feed my lambs."
          reference="John 21:15"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Then He asks again. Then a third time.</p>
        </div>
        <VerseQuote
          text="He saith unto him the third time, Simon, son of Jonas, lovest thou me? Peter was grieved because he said unto him the third time, Lovest thou me? And he said unto him, Lord, thou knowest all things; thou knowest that I love thee. Jesus saith unto him, Feed my sheep."
          reference="John 21:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Three denials. Three questions. That is not a coincidence, and Peter felt every bit of it.</p>
          <p>
            📌 <strong>Jesus does not undo the denials with a speech. He rebuilds Peter with
            questions, and hands him work to do.</strong> Feed my lambs. Feed my sheep.
          </p>
          <p>
            If you have ever wondered whether God can really forgive what you have done, this is
            the Bible&apos;s answer in one scene:{" "}
            <ArticleLink href="/blog/can-god-forgive-what-ive-done">
              God can forgive what you have done
            </ArticleLink>
            , and He does not just forgive. He puts you back to work.
          </p>
          <p>Then Jesus adds something about the cost still ahead of him.</p>
        </div>
        <VerseQuote
          text="Verily, verily, I say unto thee, When thou wast young, thou girdedst thyself, and walkedst whither thou wouldest: but when thou shalt be old, thou shalt stretch forth thy hands, and another shall gird thee, and carry thee whither thou wouldest not."
          reference="John 21:18"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            John explains this was a hint at what death Peter would die, glorifying God. Scripture
            does not say more than that about his actual end.
          </p>
          <p>
            Church tradition says Peter was crucified in Rome, upside down at his own request,
            because he said he was not worthy to die the same way his Lord did. That detail is
            tradition, honestly held by the early church, not a line you can point to in Scripture.
          </p>
          <p>Jesus closes the whole conversation with the same two words He opened with years earlier.</p>
        </div>
        <p className="mt-5 text-lg leading-8 text-slate-700">Follow me.</p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. From a Frightened Man to a Bold Preacher
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Fifty days later, the Holy Spirit falls on the disciples at Pentecost.</p>
          <p>
            The same man who could not answer a servant girl without lying now stands up in front of
            a crowd in Jerusalem.
          </p>
        </div>
        <VerseQuote
          text="But Peter, standing up with the eleven, lifted up his voice, and said unto them, Ye men of Judaea, and all ye that dwell at Jerusalem, be this known unto you, and hearken to my words."
          reference="Acts 2:14"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            He preaches Christ crucified and risen, to the very city that had just crucified Him.
          </p>
          <p>The crowd is cut to the heart, and they ask what they should do.</p>
        </div>
        <VerseQuote
          text="Then Peter said unto them, Repent, and be baptized every one of you in the name of Jesus Christ for the remission of sins, and ye shall receive the gift of the Holy Ghost. For the promise is unto you, and to your children, and to all that are afar off, even as many as the LORD our God shall call. And with many other words did he testify and exhort, saying, Save yourselves from this untoward generation. Then they that gladly received his word were baptized: and the same day there were added unto them about three thousand souls."
          reference="Acts 2:38 to 41"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Three thousand people, baptized in a single day, because{" "}
            <ArticleLink href="/blog/why-is-baptism-important">baptism matters</ArticleLink> enough
            that Peter put it at the center of his very first sermon.
          </p>
          <p>Later the religious leaders notice something about Peter and John that should not be possible.</p>
        </div>
        <VerseQuote
          text="Now when they saw the boldness of Peter and John, and perceived that they were unlearned and ignorant men, they marvelled; and they took knowledge of them, that they had been with Jesus."
          reference="Acts 4:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Unlearned, ignorant, and unmistakably bold.</strong> The only explanation
            anyone could find was that he had been with Jesus.
          </p>
          <p>
            Peter later becomes the first apostle to take the gospel to a Gentile, a Roman officer
            named Cornelius, after God shows him in a vision that the good news was never meant to
            stay inside one nation.
          </p>
        </div>
        <VerseQuote
          text="Then Peter opened his mouth, and said, Of a truth I perceive that God is no respecter of persons: but in every nation he that feareth him, and worketh righteousness, is accepted with him."
          reference="Acts 10:34 and 35"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Years later, <ArticleLink href="/blog/paul">Paul</ArticleLink> would carry that same news
            to the whole Gentile world, and the two apostles did not always agree on how to apply
            it. Scripture records Paul correcting Peter to his face over treating Gentile believers
            as second class, and Peter is never shown resenting the correction.
          </p>
          <p>
            He went on to write two letters that still carry his name, 1 Peter and 2 Peter, written
            to believers scattered and suffering. And listen to what the man who once sank in fear
            now tells frightened people to do with their fear.
          </p>
        </div>
        <VerseQuote
          text="Humble yourselves therefore under the mighty hand of God, that he may exalt you in due time: casting all your care upon him; for he careth for you. Be sober, be vigilant; because your adversary the devil, as a roaring lion, walketh about, seeking whom he may devour."
          reference="1 Peter 5:6 to 8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Cast all your care upon him.</strong> The same word pictures a man throwing
            something off himself. Peter learned that lesson the hard way, sinking under a weight he
            was never meant to carry alone, and he never stopped teaching it to others.
          </p>
          <p>
            💡 The man who once could not stand up to a servant girl spent the rest of his life
            standing up in front of kings, councils, and whole cities.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">💡 Lessons From Peter&apos;s Life</h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Failure is not the end of your story</h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Peter&apos;s worst night is one chapter. It is not the whole book.</p>
          <p>He went from weeping bitterly in a courtyard to preaching to thousands within weeks.</p>
          <p>📌 Whatever you did last night does not get to write your last chapter either.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Jesus prays for you before you fall, not only after
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jesus prayed for Peter&apos;s faith before the denials ever happened.</p>
          <p>He did not pray that Peter would never fall. He prayed that his faith would not fail.</p>
          <p>💡 The prayer came first. The failure did not catch God by surprise.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Restoration comes through an honest conversation, not avoidance
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jesus could have skipped the three questions and just moved on.</p>
          <p>Instead He walked Peter straight back to the fire and the memory on purpose.</p>
          <p>⚠️ Skipping the hard conversation feels kinder. It almost never actually heals anything.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Boldness is something you receive, not something you work up
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Peter did not grit his teeth and decide to be braver after Pentecost.</p>
          <p>The Holy Spirit came, and the courage came with Him.</p>
          <p>Nothing about his circumstances changed. The city was the same. The danger was the same.</p>
          <p>📌 Ask God for boldness. Do not just demand it of yourself.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. God still uses people who have badly failed Him
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The church was not built on a man with a clean record.</p>
          <p>It was built on a forgiven one who got back up and went to work.</p>
          <p>
            That is also why <ArticleLink href="/blog/who-was-judas">Judas</ArticleLink> and Peter
            matter side by side. One disciple&apos;s failure ended in despair. The other&apos;s ended
            in a beach breakfast and a new assignment.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The difference was never talent. It was what each man did next
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Peter and Judas both failed Jesus in the same twenty four hours.</p>
          <p>Judas felt remorse and went away to deal with it alone.</p>
          <p>Peter wept bitterly too, but he stayed close enough for Jesus to find him again.</p>
          <p>
            ❓ <strong>When you fail, do you run toward Jesus or away from Him?</strong> That one
            choice is the whole difference between these two men.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">📖 Key Verses From Peter&apos;s Story</h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. John 1:42</h3>
        <VerseQuote
          text="And he brought him to Jesus. And when Jesus beheld him, he said, Thou art Simon the son of Jona: thou shalt be called Cephas, which is by interpretation, A stone."
          reference="John 1:42"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>A new name, given before a single sermon, miracle, or failure.</p>
          <p>It was spoken over an ordinary fisherman the very first time they met.</p>
          <p>📌 God names you by what He plans to build, not by your current résumé.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Matthew 16:16</h3>
        <VerseQuote
          text="And Simon Peter answered and said, Thou art the Christ, the Son of the living God."
          reference="Matthew 16:16"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The clearest confession in the Gospels, spoken by the same man who later denied Him.</p>
          <p>💡 Right belief and a steady walk are not automatically the same thing.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Luke 22:61 and 62</h3>
        <VerseQuote
          text="And the Lord turned, and looked upon Peter. And Peter went out, and wept bitterly."
          reference="Luke 22:61 and 62"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>No shouted rebuke. Just a look, and it broke him open.</p>
          <p>📌 Sometimes the most painful correction is the quietest one.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. John 21:17</h3>
        <VerseQuote
          text="He saith unto him the third time, Simon, son of Jonas, lovest thou me? Peter was grieved because he said unto him the third time, Lovest thou me? And he said unto him, Lord, thou knowest all things; thou knowest that I love thee. Jesus saith unto him, Feed my sheep."
          reference="John 21:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Three questions for three denials, and a job handed back at the end of each one.</p>
          <p>💡 Forgiveness here does not just erase the past. It hands you a future.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Acts 4:13</h3>
        <VerseQuote
          text="Now when they saw the boldness of Peter and John, and perceived that they were unlearned and ignorant men, they marvelled; and they took knowledge of them, that they had been with Jesus."
          reference="Acts 4:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>No formal training. No credentials. Just time spent with Jesus, and it showed.</p>
          <p>The council could not argue with the boldness, so they could only marvel at where it came from.</p>
          <p>📌 The clearest evidence of a changed life is still a life that has been with Jesus.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">❓ Frequently Asked Questions About Peter</h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Peter a real person?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. He appears across all four Gospels, the book of Acts, and wrote the two letters that
          carry his name, 1 Peter and 2 Peter. Ancient writers outside the New Testament also
          describe him as a real, known leader of the early church in Jerusalem and Rome.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Peter the first pope?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          That depends on which tradition you ask. The Catholic Church traces the papacy back to
          Peter through Matthew 16:18, &quot;upon this rock I will build my church,&quot; reading
          Peter himself as the rock and the first in an unbroken line of leadership. Many Protestant
          readers read the rock as Peter&apos;s confession that Jesus is the Christ rather than an
          office passed down through him. Both sides agree the church is not built on a man with a
          clean record.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was Peter&apos;s real name?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          His birth name was Simon, son of Jonas. Jesus gave him the name Cephas, Aramaic for rock,
          the first time they met. Peter is simply the Greek translation of that same word, and
          Scripture uses Simon, Simon Peter, and Peter almost interchangeably after that.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Peter deny Jesus three times?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Fear, in a tense courtyard where admitting he knew Jesus could have gotten him arrested
          too. He had drawn a sword for Jesus just hours earlier, so this was not a coward by
          nature. It was a brave man caught somewhere he had not prepared his heart for, and each
          denial made the next one easier.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Why did Jesus ask Peter &quot;lovest thou me&quot; three times?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Most readers see a direct match to the three denials, one question undoing each one.
          Jesus does not simply forgive Peter in a sentence. He walks him back through the exact
          number of failures and hands him work after every answer, which is why the moment reads
          as restoration and not just a pardon.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Was Peter married?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. The Gospels mention Jesus healing Peter&apos;s wife&apos;s mother of a fever in his
          own house, which only makes sense if Peter had a wife. Paul also mentions Cephas, another
          name for Peter, traveling with a believing wife, so this was not a brief or hidden detail
          of his life.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">How did Peter die?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Scripture itself only hints at it. Jesus told him in John 21 that in old age he would
          stretch out his hands and be carried where he did not want to go, which John says pointed
          to the death Peter would die. Church tradition, not Scripture, says he was crucified in
          Rome and asked to be hung upside down, feeling unworthy to die the same way as his Lord.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          Did Peter write the books of 1 Peter and 2 Peter?
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Both letters open by naming Peter as the author, writing to believers scattered across
          Asia Minor who were suffering for their faith. The letters read like a man who had
          personally failed under pressure and come out the other side, which fits exactly who
          Peter was.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Peter and Paul ever disagree?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes, openly. Paul describes confronting Peter to his face for withdrawing from eating with
          Gentile believers under pressure from a certain group. Peter is never shown pushing back
          or holding a grudge over it, and both men are honored together as pillars of the early
          church.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Peter really walk on water?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Scripture says yes, for a short distance, before fear and the wind pulled his focus off
          Jesus. Matthew records it plainly: he got out of the boat and walked on the water toward
          Jesus, then began to sink when he noticed the storm around him. The point was never that
          he sank. Every other disciple stayed in the boat, and he is the one remembered for trying.
        </p>

      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Peter&apos;s story asks you two questions you probably already know the answers to.</p>
          <p>
            ❓ <strong>What is the failure you think disqualifies you?</strong>
          </p>
          <p>
            ❓ <strong>Have you ever let Jesus actually look at you about it, instead of hiding from
            Him?</strong>
          </p>
          <p>Peter sank. Peter drew a sword at the wrong moment. Peter denied Him three times.</p>
          <p>None of that was the end of him.</p>
          <p>Within weeks he was preaching the sermon that brought three thousand people to Christ.</p>
          <p>The turn came by a fire, with three honest questions and three honest answers.</p>
          <p>Not a speech. A conversation, and a job handed back to him.</p>
          <p>
            📌 <strong>The same Jesus who looked at Peter in that courtyard is still in the business
            of looking at failed, frightened people and calling them forward anyway.</strong>
          </p>
          <p>He is not waiting for you to clean yourself up before He will speak to you again.</p>
          <p>He is waiting by a fire, with a question only you can answer.</p>
          <p>
            Read John 21 tonight and let Jesus ask you the same question He asked Peter. Then read{" "}
            <ArticleLink href="/blog/who-was-judas">Judas&apos;s story</ArticleLink> and notice the
            one choice that made his ending so different from Peter&apos;s.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
