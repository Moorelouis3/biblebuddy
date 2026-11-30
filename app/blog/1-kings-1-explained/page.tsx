import BlogPostShell from "@/components/blog/BlogPostShell";
import Link from "next/link";
import { buildBlogArticleMetadata } from "@/lib/blogContent";

export const metadata = buildBlogArticleMetadata("1-kings-1-explained", {
  title: "1 Kings 1 Explained: Adonijah&apos;s Coup and Solomon&apos;s Anointing",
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

export default function OneKingsOneExplainedPage() {
  return (
    <BlogPostShell
      slug="1-kings-1-explained"
      title={<>📖 1 Kings 1 Explained: Adonijah&apos;s Coup and Solomon&apos;s Anointing</>}
      intro={
        <>
          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
            <p>An old king cannot get warm in his own bed. His son is already throwing a party to celebrate becoming king in his place.</p>
            <p>
              <strong>1 Kings 1 explained</strong> opens the book with David too feeble to rule and a palace already
              splitting into two camps while he is still alive to see it happen. One son holds a feast and calls
              himself king. One mother and one prophet slip into the king&apos;s own bedroom to stop him. And the whole
              future of Israel&apos;s throne gets decided in a single, tense afternoon, while David lies under blankets
              that cannot warm him.
            </p>
            <p>Maybe you have watched people move on from someone before that someone was actually gone.</p>
          </div>
          <ul className="mt-4 space-y-3 text-lg leading-8 text-slate-700">
            <li>❓ Why does a dying king need a young woman brought to lie beside him?</li>
            <li>❓ Why does Adonijah think he can simply announce himself king?</li>
            <li>❓ How do Nathan and Bathsheba actually pull this off?</li>
            <li>❓ And why does Adonijah end up grabbing the horns of an altar?</li>
          </ul>
          <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
            <p>
              📌 <strong>This chapter is a coup attempt stopped not by an army, but by one prophet, one mother, and
              one promise David had already made.</strong>
            </p>
            <p>
              This walkthrough goes through the whole chapter in order: David&apos;s failing body, Adonijah crowning
              himself while his father still breathes, the counter plan Nathan and Bathsheba run in the king&apos;s own
              chamber, the oath David finally speaks out loud, Solomon&apos;s anointing at Gihon, and Adonijah&apos;s run to
              the altar once he hears the trumpet he was not expecting.
            </p>
            <p>Read it slowly. This is how a kingdom almost changed hands by force, and did not.</p>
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
            <ArticleLink href="/blog/2-samuel-24-explained">2 Samuel 24</ArticleLink> closed the previous book with
            David still strong enough to buy land, build an altar, and stop a plague with his own hands. The last
            time Scripture showed him, he was paying full price for a sacrifice because a gift that cost him nothing
            was not worship enough.
          </p>
          <p>
            1 Kings 1 opens on a very different David. No years are counted for us, but the king who once ran through
            troops and leaped over walls can no longer keep his own body warm. The throne he has held for decades is
            about to be decided while he is still alive to hear the argument over it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 1 Kings 1 Explained Verse by Verse
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          1. An Old King Who Cannot Get Warm (verses 1 to 4)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>The chapter opens with a plain, almost clinical description of David&apos;s condition.</p>
        </div>
        <VerseQuote
          text="Now king David was old and stricken in years; and they covered him with clothes, but he gat no heat."
          reference="1 Kings 1:1"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Blankets alone cannot fix what is wrong with him. His servants propose a solution that sounds strange to
            modern ears but reflects real ancient medical thinking about warming an elderly body with another
            person&apos;s.
          </p>
        </div>
        <VerseQuote
          text="Wherefore his servants said unto him, Let there be sought for my lord the king a young virgin: and let her stand before the king, and let her cherish him, and let her lie in thy bosom, that my lord the king may get heat."
          reference="1 Kings 1:2"
        />
        <VerseQuote
          text="So they sought for a fair damsel throughout all the coasts of Israel, and found Abishag a Shunammite, and brought her to the king."
          reference="1 Kings 1:3"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Abishag came from Shunem, a town in the territory of Issachar. The text is careful to state exactly what
            her role was not.
          </p>
        </div>
        <VerseQuote
          text="And the damsel was very fair, and cherished the king, and ministered to him: but the king knew her not."
          reference="1 Kings 1:4"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;The king knew her not&quot; is the one line that makes everything that follows matter
            later.</strong> David never took Abishag as a wife or a concubine. She nursed him and nothing more. That
            single detail becomes the whole reason a request about her, after this chapter ends, reads as a claim on
            the throne rather than a simple favor.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          2. Adonijah Crowns Himself While His Father Still Breathes (verses 5 to 10)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>With David weak and distracted, one of his sons decides the throne is already open.</p>
        </div>
        <VerseQuote
          text="Then Adonijah the son of Haggith exalted himself, saying, I will be king: and he prepared him chariots and horsemen, and fifty men to run before him."
          reference="1 Kings 1:5"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ <strong>Chariots, horsemen, and fifty runners going ahead of him is almost the exact move{" "}
            <ArticleLink href="/blog/2-samuel-15-explained">Absalom made before his own coup against
            David</ArticleLink>.</strong> Adonijah watched that rebellion end in his own brother&apos;s death and still
            copied the opening move, royal display built to make a claim look settled before anyone can argue with it.
          </p>
          <p>The next verse explains why David never stopped him, and where Adonijah actually stands in the family.</p>
        </div>
        <VerseQuote
          text="And his father had not displeased him at any time in saying, Why hast thou done so? and he also was a very goodly man; and his mother bare him after Absalom."
          reference="1 Kings 1:6"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 David never once corrected Adonijah about anything, his whole life. &quot;His mother bare him after
            Absalom&quot; also places him in the birth order. <ArticleLink href="/blog/2-samuel-13-explained">Amnon,
            the firstborn, was already dead</ArticleLink>, killed by Absalom, and Absalom himself was dead too,
            killed in his own failed rebellion against David. By this point in the story, Adonijah is the oldest son
            David has left alive. He has
            a real claim by the usual custom of the oldest son inheriting. He simply never has David&apos;s or God&apos;s word
            behind it.
          </p>
          <p>He also lines up the right people behind him.</p>
        </div>
        <VerseQuote
          text="And he conferred with Joab the son of Zeruiah, and with Abiathar the priest: and they following Adonijah helped him."
          reference="1 Kings 1:7"
        />
        <VerseQuote
          text="But Zadok the priest, and Benaiah the son of Jehoiada, and Nathan the prophet, and Shimei, and Rei, and the mighty men which belonged to David, were not with Adonijah."
          reference="1 Kings 1:8"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>David&apos;s own government splits cleanly down the middle before he has said a word.</strong> Joab,
            the general who has run David&apos;s army for decades, and Abiathar, one of the two chief priests, back
            Adonijah. Zadok the other priest, Benaiah the commander of David&apos;s personal guard, Nathan the prophet, and
            David&apos;s own mighty men do not.
          </p>
          <p>Adonijah throws the celebration to match.</p>
        </div>
        <VerseQuote
          text="And Adonijah slew sheep and oxen and fat cattle by the stone of Zoheleth, which is by Enrogel, and called all his brethren the king's sons, and all the men of Judah the king's servants:"
          reference="1 Kings 1:9"
        />
        <VerseQuote
          text="But Nathan the prophet, and Benaiah, and the mighty men, and Solomon his brother, he called not."
          reference="1 Kings 1:10"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Enrogel sits just outside Jerusalem, the same spring where{" "}
            <ArticleLink href="/blog/2-samuel-17-explained">David&apos;s own spies hid during Absalom&apos;s
            rebellion</ArticleLink> to pass word back to the king. Adonijah picks a feast large enough to invite every
            royal son and every official of Judah, and small enough to leave out the four people who could actually
            stop him. That guest list is the real announcement.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          3. Nathan and Bathsheba Move Fast (verses 11 to 27)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Nathan hears about the feast and goes straight to the one person with the most to lose.</p>
        </div>
        <VerseQuote
          text="Wherefore Nathan spake unto Bathsheba the mother of Solomon, saying, Hast thou not heard that Adonijah the son of Haggith doth reign, and David our lord knoweth it not?"
          reference="1 Kings 1:11"
        />
        <VerseQuote
          text="Now therefore come, let me, I pray thee, give thee counsel, that thou mayest save thine own life, and the life of thy son Solomon."
          reference="1 Kings 1:12"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 This is the same Nathan who once confronted{" "}
            <ArticleLink href="/blog/2-samuel-12-explained">David over Bathsheba and the death of
            Uriah</ArticleLink>, and the same Bathsheba whose son by David was born in the aftermath of that sin. Here
            the two of them work together, not against each other, to protect the son Nathan himself had announced
            God loved. Nathan warns her that a new king on the throne, hostile to her and her son, would almost
            certainly mean both their deaths. This is not an overstatement. It is how royal successions in the
            ancient world usually went for a losing rival&apos;s family.
          </p>
          <p>Nathan lays out the plan in detail, built on something David had apparently promised before this chapter ever opens.</p>
        </div>
        <VerseQuote
          text="Go and get thee in unto king David, and say unto him, Didst not thou, my lord, O king, swear unto thine handmaid, saying, Assuredly Solomon thy son shall reign after me, and he shall sit upon my throne? why then doth Adonijah reign?"
          reference="1 Kings 1:13"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Scripture never records the exact moment David first swore this oath to Bathsheba. It is simply
            assumed here as something both of them already know happened. What the record does show is God&apos;s own
            choice of Solomon stated plainly elsewhere: 1 Chronicles 22:9 and 10 has David tell Solomon directly that
            the LORD named him as the one to build the temple and sit on the throne. The private oath to Bathsheba
            and the public word through Nathan point at the same decision from two different directions.
          </p>
          <p>Bathsheba goes in and repeats almost word for word what Nathan told her to say.</p>
        </div>
        <VerseQuote
          text="And she said unto him, My lord, thou swarest by the LORD thy God unto thine handmaid, saying, Assuredly Solomon thy son shall reign after me, and he shall sit upon my throne."
          reference="1 Kings 1:17"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>She tells him plainly what is already happening without his knowledge, and what it will cost her and Solomon if he does nothing.</p>
        </div>
        <VerseQuote
          text="And thou, my lord, O king, the eyes of all Israel are upon thee, that thou shouldest tell them who shall sit on the throne of my lord the king after him."
          reference="1 Kings 1:20"
        />
        <VerseQuote
          text="Otherwise it shall come to pass, when my lord the king shall sleep with his fathers, that I and my son Solomon shall be counted offenders."
          reference="1 Kings 1:21"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>&quot;Counted offenders&quot; is Bathsheba naming the real stakes out loud.</strong> If
            Adonijah takes the throne first, her own son will not just lose a crown. He will be treated as a rival
            worth eliminating. Right on cue, exactly as planned, Nathan arrives while she is still speaking and backs
            up every word of it.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          4. David Finally Speaks the Oath Out Loud (verses 28 to 31)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David does not hesitate once he hears the full picture.</p>
        </div>
        <VerseQuote
          text="Then king David answered and said, Call me Bathsheba. And she came into the king's presence, and stood before the king."
          reference="1 Kings 1:28"
        />
        <VerseQuote
          text="And the king sware, and said, As the LORD liveth, that hath redeemed my soul out of all distress, Even as I sware unto thee by the LORD God of Israel, saying, Assuredly Solomon thy son shall reign after me, and he shall sit upon my throne in my stead; even so will I certainly do this day."
          reference="1 Kings 1:29 and 30"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 The frail king who could not warm his own body a few verses earlier still has enough strength left to
            swear a binding oath by the LORD&apos;s own name and act on it the same day. David&apos;s body is failing. His word
            is not.
          </p>
        </div>
        <VerseQuote
          text="Then Bathsheba bowed with her face to the earth, and did reverence to the king, and said, Let my lord king David live for ever."
          reference="1 Kings 1:31"
        />

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          5. Solomon Anointed King at Gihon (verses 32 to 40)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>David gives exact instructions, naming the three men whose loyalty had already been clear since verse 8.</p>
        </div>
        <VerseQuote
          text="Take with you the servants of your lord, and cause Solomon my son to ride upon mine own mule, and bring him down to Gihon: And let Zadok the priest and Nathan the prophet anoint him there king over Israel: and blow ye with the trumpet, and say, God save king Solomon."
          reference="1 Kings 1:33 and 34"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Riding the king&apos;s own mule was not a minor detail.</strong> It publicly marked Solomon as
            David&apos;s chosen successor before a single word of the ceremony was spoken, the same way a modern leader
            handing over an office or a seal announces a transition without a speech.
          </p>
          <p>Benaiah answers David with the kind of loyalty that has already cost him standing with Adonijah&apos;s camp.</p>
        </div>
        <VerseQuote
          text="And Benaiah the son of Jehoiada answered the king, and said, Amen: the LORD God of my lord the king say so too."
          reference="1 Kings 1:36"
        />
        <VerseQuote
          text="As the LORD hath been with my lord the king, even so be he with Solomon, and make his throne greater than the throne of my lord king David."
          reference="1 Kings 1:37"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>The anointing itself happens exactly as David ordered.</p>
        </div>
        <VerseQuote
          text="And Zadok the priest took an horn of oil out of the tabernacle, and anointed Solomon. And they blew the trumpet; and all the people said, God save king Solomon."
          reference="1 Kings 1:39"
        />
        <VerseQuote
          text="And all the people came up after him, and the people piped with pipes, and rejoiced with great joy, so that the earth rent with the sound of them."
          reference="1 Kings 1:40"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            ⚠️ Oil drawn specifically from the tabernacle, not from any private supply, ties this anointing directly
            to{" "}
            <ArticleLink href="/blog/1-samuel-16-explained">the same kind of anointing Samuel once gave the
            young, unlikely David</ArticleLink>. The noise alone, loud enough that the text says the earth itself
            split with the sound, is about to become the first warning Adonijah&apos;s own feast receives.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          6. The Party Breaks Up in Fear (verses 41 to 49)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Across the valley, Adonijah&apos;s guests hear the celebration they were not invited to.</p>
        </div>
        <VerseQuote
          text="And Adonijah and all the guests that were with him heard it as they had made an end of eating. And when Joab heard the sound of the trumpet, he said, Wherefore is this noise of the city being in an uproar?"
          reference="1 Kings 1:41"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Jonathan, son of Abiathar the priest, arrives with the answer. He is the same messenger who once carried
            urgent news to David during Absalom&apos;s rebellion, and this time the news runs the opposite direction.
          </p>
        </div>
        <VerseQuote
          text="And Jonathan answered and said to Adonijah, Verily our lord king David hath made Solomon king."
          reference="1 Kings 1:43"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Jonathan reports the mule, the anointing, and the people&apos;s joy in full, and the feast ends the only way it could.</p>
        </div>
        <VerseQuote
          text="And all the guests that were with Adonijah were afraid, and rose up, and went every man his way."
          reference="1 Kings 1:49"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            📌 <strong>Nobody at that feast fights for Adonijah&apos;s claim once Solomon&apos;s anointing is confirmed.</strong>{" "}
            Every guest simply leaves. A crown announced with chariots and sacrifices collapses the moment it meets a
            crown actually given by the king and confirmed by a prophet and a priest.
          </p>
        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-950">
          7. Adonijah Grabs the Horns of the Altar (verses 50 to 53)
        </h3>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>Alone and afraid, Adonijah runs for the one place he thinks might still protect him.</p>
        </div>
        <VerseQuote
          text="And Adonijah feared because of Solomon, and arose, and went, and caught hold on the horns of the altar."
          reference="1 Kings 1:50"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Word reaches Solomon of exactly what Adonijah is asking for.</p>
        </div>
        <VerseQuote
          text="And it was told Solomon, saying, Behold, Adonijah feareth king Solomon: for, lo, he hath caught hold on the horns of the altar, saying, Let king Solomon swear unto me today that he will not slay his servant with the sword."
          reference="1 Kings 1:51"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>Solomon&apos;s first ruling as king is conditional mercy, not revenge.</p>
        </div>
        <VerseQuote
          text="And Solomon said, If he will shew himself a worthy man, there shall not an hair of him fall to the earth: but if wickedness shall be found in him, he shall die."
          reference="1 Kings 1:52"
        />
        <VerseQuote
          text="So king Solomon sent, and they brought him down from the altar. And he came and bowed himself to king Solomon: and Solomon said unto him, Go to thine house."
          reference="1 Kings 1:53"
        />
        <div className="mt-5 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            💡 Solomon could have ordered Adonijah&apos;s death on the spot for crowning himself while David still lived.
            Instead, his very first act as king is to send his brother home alive, on the condition that he actually
            behaves from here on. The chapter that opened with one brother seizing a throne ends with the other
            choosing restraint over the sword.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ⚠️ Hard Questions 1 Kings 1 Raises
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>
            <strong>Did Adonijah have a real right to the throne?</strong> What the text says: verse 6 notes he was
            born after Absalom, and by this point in the story Amnon and Absalom, the two older sons, were both
            dead, making Adonijah the oldest surviving son. How this is read: most readers take this as a genuine
            claim by birth order and custom, which is exactly why it is dangerous. Adonijah was not an outsider
            grabbing for something with no basis at all. He was the obvious human choice, acting ahead of God&apos;s own
            stated choice of Solomon.
          </p>
          <p>
            <strong>Was it wrong for David to bring Abishag to his bed, even without taking her as a wife?</strong>{" "}
            What the text says: verse 4 states plainly that the king did not know her, meaning no physical
            relationship took place. How this is read: the chapter itself passes no judgment on the arrangement one
            way or the other. It simply records it, and its real narrative purpose only becomes clear later in 1
            Kings, when a request connected to Abishag is treated as a serious political claim rather than a
            personal one.
          </p>
          <p>
            <strong>Why does Solomon spare Adonijah here instead of treating the coup as a capital crime?</strong>{" "}
            What the text says: verse 52 has Solomon offer conditional protection, hair for behavior, tied to whether
            Adonijah proves himself worthy going forward. How this is read: most readers see this as Solomon choosing
            mercy at the start of his reign rather than weakness, giving his brother a real chance to settle rather
            than opening his kingship with an execution. The condition attached to that mercy is still serious, and
            whether Adonijah actually keeps his end of it is a question for what comes after this chapter.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          📖 Top Verses From 1 Kings 1
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">1. 1 Kings 1:5</h3>
        <VerseQuote
          text="Then Adonijah the son of Haggith exalted himself, saying, I will be king: and he prepared him chariots and horsemen, and fifty men to run before him."
          reference="1 Kings 1:5"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The verse that starts the whole chapter&apos;s crisis, a son declaring himself king while his father is still
          alive to hear it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">2. 1 Kings 1:20</h3>
        <VerseQuote
          text="And thou, my lord, O king, the eyes of all Israel are upon thee, that thou shouldest tell them who shall sit on the throne of my lord the king after him."
          reference="1 Kings 1:20"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Bathsheba naming the real weight of the moment, a whole nation waiting on one old man&apos;s word.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">3. 1 Kings 1:29 and 30</h3>
        <VerseQuote
          text="And the king sware, and said, As the LORD liveth, that hath redeemed my soul out of all distress, Even as I sware unto thee by the LORD God of Israel, saying, Assuredly Solomon thy son shall reign after me, and he shall sit upon my throne in my stead; even so will I certainly do this day."
          reference="1 Kings 1:29 and 30"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          A failing body with one more act of real strength left in it, a king keeping his word the same day he is reminded of it.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">4. 1 Kings 1:39</h3>
        <VerseQuote
          text="And Zadok the priest took an horn of oil out of the tabernacle, and anointed Solomon. And they blew the trumpet; and all the people said, God save king Solomon."
          reference="1 Kings 1:39"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          The moment a private family decision becomes a public, confirmed kingship, oil from the tabernacle itself.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">5. 1 Kings 1:52</h3>
        <VerseQuote
          text="And Solomon said, If he will shew himself a worthy man, there shall not an hair of him fall to the earth: but if wickedness shall be found in him, he shall die."
          reference="1 Kings 1:52"
        />
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Solomon&apos;s first recorded ruling as king, mercy offered with a real condition attached to it.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">
          ❓ Frequently Asked Questions About 1 Kings 1
        </h2>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What happens in 1 Kings 1?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          David is old and failing, and his son Adonijah declares himself king with a feast and his own supporters
          while David is still alive. Nathan the prophet and Bathsheba move quickly to remind David of his earlier
          oath that Solomon would reign, and David has Solomon anointed king at Gihon the same day, ending Adonijah&apos;s
          attempt before it can take hold.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who was Abishag?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Abishag was a young woman from Shunem brought to care for David in his old age and keep him warm. The text
          states plainly that David never had a physical relationship with her, a detail that matters for how a
          later request connected to her is read.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Adonijah think he could become king?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He was the oldest of David&apos;s surviving sons at this point, since both Amnon and Absalom were already dead,
          which gave him a real claim by custom. David had also never corrected him about anything his whole life, so
          nothing in his own experience had ever told him no.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Who supported Adonijah, and who opposed him?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Joab, David&apos;s longtime general, and Abiathar, one of the two chief priests, backed Adonijah. Zadok the
          other priest, Benaiah the commander of David&apos;s guard, Nathan the prophet, and David&apos;s own mighty men did
          not, and Adonijah left all four off his guest list.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Nathan go to Bathsheba instead of David directly?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Bathsheba had the most at stake and the most standing to approach the king directly as his wife. Nathan&apos;s
          plan used her to raise the issue first, then arrived himself while she was still speaking to confirm
          everything she said.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What was the oath David had sworn about Solomon?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Scripture never records the exact moment David first made this promise to Bathsheba. Both Nathan and
          Bathsheba refer to it as something David had already sworn, and 1 Chronicles 22 separately records God
          telling David that Solomon was the one chosen to build the temple and take the throne.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Solomon ride David&apos;s own mule to be anointed?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Using the king&apos;s personal mule publicly marked Solomon as David&apos;s chosen successor before the anointing
          ceremony even began, the same way handing over a personal seal or office announces a transfer of authority
          without needing a speech.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Why did Adonijah&apos;s guests run away once they heard the trumpet?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          Once Jonathan confirmed that David himself had made Solomon king, with a priest&apos;s anointing and the
          people&apos;s open rejoicing behind it, Adonijah&apos;s claim had nothing left to stand on. Staying at that feast
          would have meant publicly backing a lost and now dangerous cause.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">What did grabbing the horns of the altar mean?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          It was an appeal for protection, treating the altar as sacred ground where Adonijah hoped Solomon would not
          have him killed. Solomon let him go, but only on the condition that he actually prove himself trustworthy
          afterward.
        </p>

        <h3 className="mt-8 text-2xl font-black text-slate-950">Did Solomon forgive Adonijah completely in this chapter?</h3>
        <p className="mt-4 text-lg leading-8 text-slate-700">
          He spared his life, but the mercy came with a clear condition attached, good behavior for his safety rather
          than a blanket pardon with no strings on it. The chapter ends with Adonijah sent home, not with the matter
          declared fully settled.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950">🔑 Final Thoughts</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700">
          <p>1 Kings opens with a kingdom that almost changed hands by force, over an old man too weak to warm his own body.</p>
          <p>
            📌 <strong>A real claim is not the same as the right claim.</strong> Adonijah had birth order and custom
            on his side. He did not have God&apos;s word or his father&apos;s actual blessing, and the difference decided
            everything.
          </p>
          <p>
            📌 <strong>One quiet promise, kept at the right moment, outran an entire feast built to look
            unstoppable.</strong> Adonijah had chariots, guests, and sacrifices. David had a word he had already given,
            and that word was enough once he finally spoke it.
          </p>
          <p>
            📌 <strong>Power handed over with mercy still comes with real conditions.</strong> Solomon&apos;s first act as
            king was restraint, not revenge, but the restraint he showed Adonijah was never unconditional.
          </p>
          <p>So here is your one next step.</p>
          <p>
            Think of one promise you have already made and not yet kept. David&apos;s oath to Bathsheba sat unspoken until
            someone needed him to act on it. Do not wait for someone else to come remind you of yours.
          </p>
        </div>
      </section>
    </BlogPostShell>
  );
}
