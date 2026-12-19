# Bible Trivia pop-up art: the full brief

Louis, 2026-12-19: "in Pflege auf Deutsch we have like 50 different icons
that pop up when someone does good ... and the power up and milestone icons
that pop up. We need those for this version ... as a Bible study version ...
of course everything in English."

This file has two parts:

1. **For the image chat (ChatGPT).** The style, the reference pictures, and
   every picture we need, batch by batch.
2. **For Claude (the coding agent).** Where the finished files go and how
   they switch on.

Everything in the pictures is in **English**.

---

## Part 1: for the image chat

### Step 1: attach the reference pictures

Start a new ChatGPT chat. Attach these 6 files from `docs/trivia-art/reference/`.
They are the Pflege auf Deutsch stickers, the look we are copying:

| File | What it shows |
|---|---|
| `pflege-praise-stickers-1.jpg` | 25 of the 50 praise stickers ("Genial!", "Super!", ...) |
| `pflege-praise-stickers-2.jpg` | the other 25 |
| `pflege-milestones.jpg` | the 6 streak milestones (5, 10, 25, 50, 75, 100 in a row) |
| `pflege-powerups.jpg` | the 11 power-ups |
| `pflege-powerup-example.jpg` | one power-up, big |
| `pflege-milestone-example.jpg` | one milestone, big |

### Step 2: paste this first message

```
I'm making the pop-up art for a Bible trivia game called Bible Buddy. The
attached pictures are from my other game (a German one). Copy that exact
style for every picture I ask for: same sticker look, same shine, same
thick white outline, same bold rounded lettering, same energy.

STYLE (every picture)
- A glossy, bright cartoon game sticker, like a mobile arcade game.
- Thick clean white outline around the whole sticker.
- Bold rounded 3D lettering with a dark outline, slightly tilted, exactly
  like the attached ones.
- Soft 3D shading, a light shine on top, small sparkles and short burst
  lines for energy.
- Bible-themed objects where I name them: a glowing open Bible, a scroll, an
  oil lamp, a crown, a ram's-horn trumpet, a harp, a dove, an olive branch,
  laurel leaves, stars, a lion, a mountain, a stone, rays of light.
- NO people, NO faces, NO hands, NO God or Jesus shown. Objects only.
- All text in ENGLISH, spelled exactly as I give it. No other words.
- Fully transparent background. PNG. Square.
- The art must look good on a DARK background too (the game has dark
  themes), so keep the white outline and strong colours.

I'll ask for them in batches. Reply only with the pictures. Ready?
```

### Step 3: the batches

Paste one batch per message. For the praise stickers, ask for **one picture
per sticker** (cleaner than a sheet). If the chat makes a sheet anyway,
that's fine, send it over and Claude will cut it up.

Download each picture and name it exactly as in the **File** column.

#### Batch A: power-ups (7)

Same layout as the attached power-ups: the effect in the middle, often
hitting the answer cards (small white rounded rectangles with a blue edge),
and a big title banner along the bottom.

| File | Title on the banner | What's in it | Colours |
|---|---|---|---|
| `powerup-red_sea.png` | RED SEA | A wall of water parting in two, sweeping two answer cards away to the sides, a dry path down the middle | deep blue, turquoise, white foam |
| `powerup-jericho.png` | WALLS OF JERICHO | Tan stone city walls crumbling, two answer cards cracking and falling with the bricks, a ram's-horn trumpet with sound waves | sandstone, gold, dust |
| `powerup-sling.png` | DAVID'S SLING | A leather sling and a round stone flying with a motion trail, hitting one answer card that cracks apart | brown leather, grey stone, gold burst |
| `powerup-sun_still.png` | SUN STANDS STILL | A huge golden sun over hills with a stopwatch in front, its hands frozen | gold, orange, sky blue |
| `powerup-sundial.png` | SUNDIAL +10 SEC | An old stone sundial, its shadow sweeping backwards, a curved green "back" arrow | stone grey, amber, green |
| `powerup-double_portion.png` | DOUBLE PORTION | Two glowing oil jars side by side with a big "2x" between them, light pouring out | gold, royal purple |
| `powerup-grace.png` | GRACE | A white dove with wings spread over a glowing shield, rays of light behind | white, sky blue, gold |

#### Batch B: streak milestones (6)

Same layout as the attached milestones: a big number in gold in the middle,
laurel leaves, a ribbon banner with the phrase, an emblem on top.

| File | Number | Ribbon text | Emblem on top | Colours |
|---|---|---|---|---|
| `milestone-005.png` | 5 | Keep Going! | three gold stars | blue and gold |
| `milestone-010.png` | 10 | Well Done! | a small gold crown | blue and gold |
| `milestone-025.png` | 25 | On a Roll! | a glowing open Bible | red, gold |
| `milestone-050.png` | 50 | Unstoppable! | a gold lion's head | purple, gold |
| `milestone-075.png` | 75 | Mighty Faith! | a mountain with light on its peak | purple, gold |
| `milestone-100.png` | x100 | Legendary! | a gold trophy with a crown, confetti | gold, purple |

#### Batch C: XP badges (4)

Like the attached "+10 XP" style: a wavy banner with the number, glowing.

| File | Text | Look |
|---|---|---|
| `xp-10.png` | +10 XP | blue banner, a lightning bolt |
| `xp-20.png` | +20 XP | green banner, an upward arrow |
| `xp-50.png` | +50 XP | gold banner, a star and laurels |
| `xp-100.png` | +100 XP | purple banner, a big gem |

#### Batch D: big moments (6)

| File | Text | Look |
|---|---|---|
| `moment-level-up.png` | LEVEL UP! | a gold up-arrow bursting through a ribbon, stars |
| `moment-perfect.png` | PERFECT ROUND! | three gold stars over a crown, confetti |
| `moment-chapter-done.png` | CHAPTER COMPLETE! | an open Bible with a green check mark, light rays |
| `moment-time-up.png` | TIME'S UP! | a stopwatch ringing, orange burst |
| `moment-new-best.png` | NEW BEST! | a gold medal with a ribbon, sparkles |
| `moment-go.png` | GO! | a bold green burst, speed lines |

#### Batch E: praise stickers (50)

These pop up on every second right answer in a row. 25 phrases, 2 designs
each (`-v1` and `-v2`: different colours and a different emblem, same
phrase). **Tier** is how loud it is: tier 1 shows from the start, tier 2
after a 6-answer streak, tier 3 after 15. Louder means bigger burst, more
sparkle, hotter colours.

Ask for about 5 phrases (10 pictures) per message.

| Phrase on the sticker | Files | Tier | Emblem ideas (v1 / v2) |
|---|---|---|---|
| Great! | `praise-great-v1.png`, `-v2` | 1 | gold star / a burst of sunlight |
| Nice! | `praise-nice-v1.png`, `-v2` | 1 | sparkles / a small dove |
| Correct! | `praise-correct-v1.png`, `-v2` | 1 | green check mark / check on a scroll |
| Well Done! | `praise-well-done-v1.png`, `-v2` | 1 | laurel / a small crown |
| Good Job! | `praise-good-job-v1.png`, `-v2` | 1 | stars / a ribbon |
| Keep Going! | `praise-keep-going-v1.png`, `-v2` | 1 | double arrows (like "WEITER SO!") / a path of light |
| That's Right! | `praise-thats-right-v1.png`, `-v2` | 1 | check in a target / an open Bible |
| Spot On! | `praise-spot-on-v1.png`, `-v2` | 1 | target with an arrow / a gold coin |
| Amen! | `praise-amen-v1.png`, `-v2` | 1 | rays of light / an olive branch |
| Awesome! | `praise-awesome-v1.png`, `-v2` | 2 | trophy / crown |
| Excellent! | `praise-excellent-v1.png`, `-v2` | 2 | three stars / a gem |
| Bullseye! | `praise-bullseye-v1.png`, `-v2` | 2 | target with an arrow (like "VOLLTREFFER!") / a sling stone hitting a target |
| You're on a Roll! | `praise-on-a-roll-v1.png`, `-v2` | 2 | flames (like "DU BIST IN FAHRT!") / a rolling chariot wheel |
| Wonderful! | `praise-wonderful-v1.png`, `-v2` | 2 | rainbow / stars |
| Strong! | `praise-strong-v1.png`, `-v2` | 2 | a lion / a shield |
| Hallelujah! | `praise-hallelujah-v1.png`, `-v2` | 2 | a trumpet with music notes / a harp |
| Faithful! | `praise-faithful-v1.png`, `-v2` | 2 | an oil lamp / a dove |
| Rock Solid! | `praise-rock-solid-v1.png`, `-v2` | 2 | a big stone / a mountain |
| Amazing! | `praise-amazing-v1.png`, `-v2` | 3 | three stars (like "GENIAL!") / burst of light |
| Brilliant! | `praise-brilliant-v1.png`, `-v2` | 3 | a glowing oil lamp (like the light bulb in "BRILLANT!") / a shining star |
| Fantastic! | `praise-fantastic-v1.png`, `-v2` | 3 | a crown (like "FANTASTISCH!") / fireworks |
| Unstoppable! | `praise-unstoppable-v1.png`, `-v2` | 3 | a rocket-fast streak of light / a roaring lion |
| BOOM! | `praise-boom-v1.png`, `-v2` | 3 | explosion burst with rocks (like "BÄM!") / a crumbling wall |
| Bible Scholar! | `praise-bible-scholar-v1.png`, `-v2` | 3 | an open Bible with a graduation-style laurel / a scroll and quill |
| Mighty! | `praise-mighty-v1.png`, `-v2` | 3 | a lion / a mountain with lightning |

**Total: 7 + 6 + 4 + 6 + 50 = 73 pictures.**

### Step 4: hand them over

Put all the PNGs in one folder (or a zip) and give it to Claude in the
Bible Buddy chat: "here is the trivia art".

---

## Part 2: for Claude (installing the art)

The game already has a place for every picture. Until a picture exists,
that moment shows as text, so pictures can arrive in any order.

1. **Check each picture.** Read every image before installing it (the repo
   is public). The text must be in English and spelled right, with no
   people or faces. Tell Louis about any that fail, and don't install them.
2. **Cut sheets apart** if the chat sent a sheet: split it into single
   stickers and remove the background around each one. Keep the white
   outline.
3. **Convert** each to WebP: about 512 px on the long side, transparent,
   under about 60 KB. Power-ups also need a small one at 160 px.
4. **Put the files here:**
   - `public/games/trivia/praise/<phrase>-v1.webp`
   - `public/games/trivia/milestone-005.webp` … `milestone-100.webp`
   - `public/games/trivia/xp-10.webp` … `xp-100.webp`
   - `public/games/trivia/moment-<name>.webp`
   - `public/games/trivia/powerups/<id>.webp` (the ids: `red_sea`,
     `jericho`, `sling`, `sun_still`, `sundial`, `double_portion`,
     `grace`)
5. **Switch them on** in `lib/clueGame/triviaArt.ts`:
   - `PRAISE`: one entry per sticker, with `id`, `phrase` (the slug, shared
     by v1 and v2), `tier` from the table above, and `src`;
   - `MILESTONE_ART`, `XP_ART`, `MOMENT_ART`.

   Power-ups are switched on in `POWER_UP_ART` in
   `lib/clueGame/quickStudy.ts`.
6. **Check it.** Play a round on localhost (see memory
   `trivia-quick-study`) and confirm each kind of picture shows on the stage
   under the answers. Then commit untagged.

`MOMENT_ART` is already read for `level_up`. `perfect`, `chapter_done`,
`time_up`, `new_best` and `go` still need wiring on the end screen and the
count-in when those pictures arrive.
