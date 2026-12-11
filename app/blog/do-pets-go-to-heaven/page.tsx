import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("do-pets-go-to-heaven");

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

export default function DoPetsGoToHeavenPage() {
  return (
    <BlogPostShell
      slug="do-pets-go-to-heaven"
      title={<>📖 Do Pets Go to Heaven? What the Bible Actually Says</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>The house is too quiet right now.</p>
            <p>You keep expecting to hear the click of paws on the floor, or a tail against the couch, and it does not come.</p>
            <p>
              📌 <strong>So you typed the question into your phone. Do pets go to heaven? What does the Bible actually say about it?</strong>
            </p>
            <p>
              You have probably already heard both extremes. Someone told you animals do not matter to God at all. Someone else told you with total confidence that your dog is already waiting for you at the gate.
            </p>
            <p>Both of those answers were said with more certainty than Scripture actually gives.</p>
            <p>This guide is not going to do that to you.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>🔲 Promise you something the Bible never promises.</li>
            <li>🔲 Tell you your grief is silly.</li>
            <li>🔲 Pretend the question has a tidy one line answer.</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>Here is the honest starting point, right up front.</p>
            <p>📖 The Bible never says in so many words whether your particular pet will be in heaven.</p>
            <p>Anyone who tells you it does is going further than the text goes.</p>
            <p>But that is not the end of the conversation. It is the beginning of a better one.</p>
            <p>
              Because the Bible says a great deal about how God feels about the animals He made, about what makes a human being different from them, and about what the new creation actually looks like.
            </p>
            <p>
              ✅ By the end of this guide you will know exactly what Scripture says, what it leaves open, and why you can trust God with the part it does not answer.
            </p>
            <p>Take a breath. Let&apos;s go through it together.</p>
          </div>
        </>
      }
    >
      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          💙 Why This Matters for Your Faith
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>You might wonder why a question about a pet deserves a whole guide.</p>
          <p>Because grief is not small just because the one you lost walked on four legs.</p>
          <p>
            <strong>Your pet was part of your actual life.</strong>
          </p>
          <p>Mornings. Bad days. The years nobody else saw up close.</p>
          <p>
            ⚠️ <strong>And here is what is really at stake spiritually.</strong>
          </p>
          <p>
            If you believe God does not care about this question at all, you will quietly start believing He does not care about the small things in your life either.
          </p>
          <p>That is a lie worth catching early.</p>
          <p>
            The world&apos;s answer is to either sentimentalize grief until it means nothing, or to tell you to just get over it and get a new one.
          </p>
          <p>Neither of those is what the God of Scripture does with grief.</p>
          <p>
            He is the God who{" "}
            <ArticleLink href="/blog/why-does-god-allow-suffering">lets us ask hard questions about suffering</ArticleLink>{" "}
            instead of shutting them down.
          </p>
          <p>
            📌 <strong>So this matters because your walk with God is big enough to hold your actual grief, not just the grief that sounds spiritual enough.</strong>
          </p>
          <p>That is where we are starting. Now let&apos;s look at what the Bible actually says.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 What God&apos;s Word Actually Says About Animals and Eternity
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. Be Honest About What the Bible Does Not Say
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Let&apos;s settle this first, because it changes everything that follows.</p>
          <p>
            There is no verse that says, &quot;Your dog will be waiting for you in heaven.&quot; There is also no verse that says, &quot;Animals have no place in eternity.&quot;
          </p>
          <p>⚠️ Neither extreme is in Scripture. Both are added to Scripture.</p>
          <p>
            That can feel unsatisfying if you came here wanting a promise. But an honest answer from God&apos;s Word is worth more than a comforting answer someone invented.
          </p>
          <p>
            💡 The Bible was not written to settle every question we would eventually ask. It was written to reveal who God is.
          </p>
          <p>And on the character of God, Scripture is not quiet at all. That is where we are going next.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. God Cares About Every Creature He Made
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Start with this, because it is certain.</p>
          <p>Your pet was never invisible to God. Not for one day of its life.</p>
        </div>
        <VerseQuote
          text="Thy righteousness is like the great mountains; thy judgments are a great deep: O LORD, thou preservest man and beast."
          reference="Psalm 36:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Notice that. God preserves <strong>man and beast</strong> in the same breath.
          </p>
          <p>His care is not reserved for humanity alone, even though His redemption plan is.</p>
          <p>Proverbs says it even more plainly:</p>
        </div>
        <VerseQuote
          text="A righteous man regardeth the life of his beast: but the tender mercies of the wicked are cruel."
          reference="Proverbs 12:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            How you treated your animal was never a neutral, throwaway part of life. Scripture ties it to righteousness itself.
          </p>
          <p>And Jesus takes it even further than that:</p>
        </div>
        <VerseQuote
          text="Are not two sparrows sold for a farthing? and one of them shall not fall on the ground without your Father."
          reference="Matthew 10:29"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>A sparrow. The cheapest bird in the market. Sold two for a coin that barely bought anything.</p>
          <p>
            📌 <strong>And not one of them falls to the ground without your Father knowing.</strong>
          </p>
          <p>
            If that is true of a sparrow nobody paid attention to, it was true of the animal that slept at the end of your bed every night for years.
          </p>
          <p>Your Father saw it. He never stopped seeing it.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Only You Are Made In God&apos;s Image
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Here is the part of the Bible&apos;s answer that people skip past, and it matters.</p>
          <p>Scripture draws a real line between people and animals, and it draws it in the very first chapter.</p>
        </div>
        <VerseQuote
          text="And God said, Let us make man in our image, after our likeness: and let them have dominion over the fish of the sea, and over the fowl of the air, and over the cattle, and over all the earth, and over every creeping thing that creepeth upon the earth. So God created man in his own image, in the image of God created he him; male and female created he them."
          reference="Genesis 1:26 and 27"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Only humanity is described this way. Not the cattle, not the fish, not the fowl of the air. You can read the whole chapter of{" "}
            <ArticleLink href="/blog/genesis-1-explained">how God made the world</ArticleLink>{" "}
            and watch the pattern build toward this one difference.
          </p>
          <p>That is why the gospel is addressed to people, not to animals.</p>
          <p>⚠️ Jesus did not die for your dog&apos;s sin. Your dog never sinned.</p>
          <p>
            This is not a verse that lowers animals. It is a verse that tells you why this question does not have the same kind of answer the question of your own eternity has.
          </p>
          <p>Your eternity rests on being made in God&apos;s image and redeemed by His Son.</p>
          <p>Your pet&apos;s place in eternity, if it has one, would rest on something else entirely. Something Scripture does not spell out for us.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. Ecclesiastes Asks the Question Honestly and Leaves It Open
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>You are not the first person in Scripture to wonder this.</p>
          <p>The writer of Ecclesiastes wondered too, out loud, in the Bible itself.</p>
        </div>
        <VerseQuote
          text="Who knoweth the spirit of man that goeth upward, and the spirit of the beast that goeth downward to the earth?"
          reference="Ecclesiastes 3:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Read that again. It is a question, not a statement.</p>
          <p>
            <strong>Who knoweth?</strong>
          </p>
          <p>Ecclesiastes is the one book of the Bible written to be honest about the limits of what we can know under the sun.</p>
          <p>
            And here, with this exact question, Scripture itself admits the answer is not fully given to us. You can learn more about what Scripture does and does not reveal about{" "}
            <ArticleLink href="/blog/what-happens-the-moment-you-die">what happens the moment someone dies</ArticleLink>{" "}
            in a separate guide, but even there, the certainty is about people, not animals.
          </p>
          <p>
            💡 God is not hiding the answer from you out of cruelty. He simply did not choose to answer every question we would eventually ask.
          </p>
          <p>That is a hard thing to sit with. It is also an honest thing, and honest is better than invented.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. The New Creation Is Not an Empty One
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Now here is where the picture turns toward hope.</p>
          <p>Whatever the new creation looks like, Scripture is clear it is not a bare, empty place with only human souls floating in it.</p>
          <p>Isaiah paints the picture of God&apos;s coming kingdom like this:</p>
        </div>
        <VerseQuote
          text="The wolf also shall dwell with the lamb, and the leopard shall lie down with the kid; and the calf and the young lion and the fatling together; and a little child shall lead them. And the cow and the bear shall feed; their young ones shall lie down together: and the lion shall eat straw like the ox. And the sucking child shall play on the hole of the asp, and the weaned child shall put his hand on the cockatrice' den. They shall not hurt nor destroy in all my holy mountain: for the earth shall be full of the knowledge of the LORD, as the waters cover the sea."
          reference="Isaiah 11:6 to 9"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Wolves. Lambs. Lions. Calves. A whole peaceable kingdom, full of animals, with not one of them hurting another.</p>
          <p>Isaiah says the same thing again later, almost word for word:</p>
        </div>
        <VerseQuote
          text="The wolf and the lamb shall feed together, and the lion shall eat straw like the bullock: and dust shall be the serpent's meat. They shall not hurt nor destroy in all my holy mountain, saith the LORD."
          reference="Isaiah 65:25"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Twice, God chose to describe His coming kingdom with animals living peacefully in it.</strong>
          </p>
          <p>
            That does not prove any one pet makes it there by name. But it tells you something true about the character of the place. You can read more about{" "}
            <ArticleLink href="/blog/what-is-heaven">what heaven actually is</ArticleLink>{" "}
            and see that it was never pictured as empty of the created world God loved making.
          </p>
          <p>Heaven is not the opposite of this world. It is this world healed.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. All Creation Is Waiting, Not Just You
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Paul writes something remarkable in Romans, and it is bigger than any one animal.</p>
        </div>
        <VerseQuote
          text="For the earnest expectation of the creature waiteth for the manifestation of the sons of God. For the creature was made subject to vanity, not willingly, but by reason of him who hath subjected the same in hope, Because the creature itself also shall be delivered from the bondage of corruption into the glorious liberty of the children of God. For we know that the whole creation groaneth and travaileth in pain together until now."
          reference="Romans 8:19 to 22"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            The word translated <strong>creature</strong> there means the whole created order. Not just people.
          </p>
          <p>Paul says creation itself is groaning, waiting, hoping for the day God sets everything right.</p>
          <p>Your pet lived and died inside a world that is still groaning under the weight of a broken creation.</p>
          <p>
            ❓ Does that mean your pet personally shares in the freedom Paul describes? Scripture does not say so directly. But it tells you the brokenness your pet suffered under was never the final word for creation as a whole.
          </p>
          <p>Something bigger than any single loss is being set right.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. God Makes All Things New
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>And this is where Scripture leaves us. Not with a full map, but with a trustworthy promise.</p>
        </div>
        <VerseQuote
          text="And he that sat upon the throne said, Behold, I make all things new. And he said unto me, Write: for these words are true and faithful."
          reference="Revelation 21:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>All things.</strong> Not just souls. Not just the parts we can categorize neatly.
          </p>
          <p>
            💡 You do not need a verse naming your pet to trust the character of a God who says He is making all things new.
          </p>
          <p>
            So here is where this guide lands, and it is meant honestly. We are not told whether a particular pet will be there.
          </p>
          <p>We are told enough about the God who made it, loved it through you, and holds the whole of creation in His hands, to trust Him with the part He has not spelled out.</p>
          <p>Do not let anyone promise you more than that. And do not let anyone take less than that away from you either.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ✅ Practical Tips: Walking Through Pet Loss With God
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Grief over a pet is not something to push through alone or rush past.</p>
          <p>Here are some honest ways to bring it to God rather than just burying it.</p>
        </div>
        <ol className="mt-4 list-decimal space-y-4 pl-6 text-lg leading-8 text-slate-700">
          <li>
            <strong>Tell God exactly how you feel, out loud.</strong> Not a tidy prayer. Say the real
            thing, the way the Psalms do. &quot;God, this hurts more than I expected, and I don&apos;t
            understand why.&quot; He can handle it.
          </li>
          <li>
            <strong>Refuse to let anyone shrink your grief.</strong> If someone says &quot;it was just
            a dog,&quot; that is their limit, not a biblical fact. Scripture takes the life of a
            sparrow seriously. It will take your loss seriously too.
          </li>
          <li>
            <strong>Thank God for the years you actually had.</strong> Name specific memories in
            prayer. Gratitude does not erase the loss, but it keeps the years from feeling wasted.
            There is good practice for this in learning{" "}
            <ArticleLink href="/blog/thanksgiving-when-the-year-has-been-hard">
              how to give thanks when a season has been hard
            </ArticleLink>
            .
          </li>
          <li>
            <strong>Rest in what is certain before you chase what is not.</strong> You know God is
            good. You know He cares about every creature He made. Start there before you spiral into
            questions nobody can answer for you.
          </li>
          <li>
            <strong>Let the grief point you toward the bigger hope.</strong> Every loss in this life
            is a small picture of why we need the new creation at all. Let this one remind you that
            you are waiting for something, too.
          </li>
          <li>
            <strong>Do something kind for another animal.</strong> Volunteer at a shelter. Foster.
            Feed a stray. Proverbs ties caring for animals to righteousness, and grief often finds its
            healthiest outlet in love given somewhere new.
          </li>
          <li>
            <strong>Avoid building your whole theology on this one question.</strong> It is a real
            question and it deserves an honest answer. It should not become the test of whether you
            trust God&apos;s character.
          </li>
          <li>
            <strong>Give yourself permission to grieve as long as you need to.</strong> There is no
            verse that puts a deadline on missing someone, or something, you loved.
          </li>
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Bible Verses About Animals and Eternity
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>If you only remember a handful of verses from this guide, let it be these five.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. Matthew 10:29</h3>
        <VerseQuote
          text="Are not two sparrows sold for a farthing? and one of them shall not fall on the ground without your Father."
          reference="Matthew 10:29"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>This is the verse to keep closest when you feel silly for grieving an animal this much.</p>
          <p>If God notices a sparrow that cost almost nothing, He noticed every single day you had with your pet.</p>
          <p>Nothing that small to you was ever too small for Him to see.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. Psalm 36:6</h3>
        <VerseQuote
          text="Thy righteousness is like the great mountains; thy judgments are a great deep: O LORD, thou preservest man and beast."
          reference="Psalm 36:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>This verse puts man and beast side by side under the same preserving care of God.</p>
          <p>It does not say they get the same eternity. It says God&apos;s care reaches both.</p>
          <p>That is worth holding onto on the nights the house feels too quiet.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. Ecclesiastes 3:21</h3>
        <VerseQuote
          text="Who knoweth the spirit of man that goeth upward, and the spirit of the beast that goeth downward to the earth?"
          reference="Ecclesiastes 3:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>This is the verse for when you want permission to simply not know.</p>
          <p>Scripture asks this question and does not force an answer onto it.</p>
          <p>You are allowed to leave it open too, the same honest way the Bible does.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. Isaiah 11:6</h3>
        <VerseQuote
          text="The wolf also shall dwell with the lamb, and the leopard shall lie down with the kid; and the calf and the young lion and the fatling together; and a little child shall lead them."
          reference="Isaiah 11:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>This is the verse for hope rather than certainty.</p>
          <p>It does not promise your pet by name. It promises a kingdom where creation itself is at peace.</p>
          <p>Let it widen your picture of what God is actually planning to do with the world He made.</p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. Revelation 21:5</h3>
        <VerseQuote
          text="And he that sat upon the throne said, Behold, I make all things new. And he said unto me, Write: for these words are true and faithful."
          reference="Revelation 21:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>This is the verse to end on, because it is the one Scripture itself tells you to trust.</p>
          <p>&quot;True and faithful&quot; is not a small phrase. God is staking His own character on it.</p>
          <p>Whatever you do not know tonight, you know the one making all things new is trustworthy.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About Pets and Heaven
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Do pets go to heaven according to the Bible?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The Bible never says this directly, in either direction. It does say God cares for every
          creature He made, and it pictures His coming kingdom full of animals living at peace. So
          there is real hope in Scripture, but no verse that promises your specific pet by name. Be
          honest about that difference rather than claiming more certainty than God gave us.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Will I see my dog or cat again in heaven?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Scripture does not answer this specific question. What it does promise is a renewed
          creation, full of life, where God makes all things new. Whether that includes a reunion
          with your particular pet is simply not spelled out. Trust God with that gap rather than
          filling it with a promise He never made.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Do animals have souls?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Genesis describes animals as having the breath of life, the same way it describes people.
          But only people are made in God&apos;s image, which is the real dividing line Scripture
          draws. So animals are living creatures God values, without carrying the same spiritual
          standing before God that a person made in His image carries.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens to animals when they die?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Ecclesiastes 3:21 asks this exact question and leaves it open, which is the most honest
          answer Scripture gives. What is certain is that your pet&apos;s life and death both
          happened under the watchful care of the same God who preserves man and beast. The rest is
          not something the Bible chose to reveal to us.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Is it wrong to grieve a pet this much?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          No. Grief is the proof that love was real, and Scripture never mocks real love. Jesus
          Himself wept at a grave. If God notices a sparrow falling to the ground, He is not going to
          shame you for missing an animal who was part of your daily life for years.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Will there be animals in heaven?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Isaiah describes the coming kingdom full of wolves, lambs, lions, and calves living
          together in peace, so the new creation is clearly not pictured as empty of animal life. That
          does not confirm any one animal&apos;s presence, but it does tell you heaven was never
          imagined as a bare, animal free place.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Jesus say anything about animals?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. Jesus pointed to sparrows and said not one falls to the ground without the Father
          knowing. He also pointed to birds of the air and lilies of the field to teach about God&apos;s
          provision. He never dismissed animals as meaningless; He used them to reveal how closely
          His Father pays attention.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why doesn&apos;t the Bible just answer this clearly?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          The Bible was written to reveal who God is and how to be saved through Christ, not to
          answer every question we would eventually ask. Some questions, like this one, are left for
          us to trust God&apos;s character with rather than find a chapter and verse for. That is not
          a loophole. It is how Scripture itself handles it in Ecclesiastes 3:21.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Can I pray to God about my pet?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Yes. You can thank God for the years you had, bring Him your grief honestly, and ask Him to
          help you trust Him with what you do not know. Nothing about that is foolish or beneath
          prayer. The God who notices a sparrow is not too busy to hear it.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>If you remember nothing else from this guide, remember these three things.</p>
          <p>
            📌 <strong>The Bible never answers this question directly, and anyone who claims it does
            is going beyond the text.</strong>
          </p>
          <p>
            📌 <strong>God cares about every creature He made, preserves man and beast, and will not
            even let a sparrow fall unnoticed.</strong>
          </p>
          <p>
            📌 <strong>The new creation is not pictured as empty. It is pictured full of life, and the
            one making all things new calls His own words true and faithful.</strong>
          </p>
          <p>You came here with a real question, and you deserved a real answer instead of a borrowed promise.</p>
          <p>
            Scripture gives you enough about God&apos;s character to trust Him with the part it does
            not spell out.
          </p>
          <p>That is not a weak answer. It is the same trust Scripture asks of you everywhere else.</p>
          <p>So here is your one next step tonight.</p>
          <p>Thank God, out loud, for the years you actually had.</p>
          <p>Then hand Him the question you cannot answer, and let Him carry it instead of you.</p>
          <p>He has not stopped watching over what He made. Not for one single day.</p>
        </div>
      </section>
    </BlogPostShell>
  );
}
