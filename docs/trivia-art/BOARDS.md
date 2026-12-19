# Bible Trivia journey boards: the art brief

Louis, 2026-12-19: "when you click on Bible Trivia as the game, I want it to
be levels, 66 levels for each book ... a real board, like Bible Match ...
PNG for this too, that it's like traveling through the desert ... just Bible
stuff around. It doesn't always have to match exactly where you're at." He
chose **11 boards of 6 levels** (11 x 6 = 66).

Two parts: one for the image chat (ChatGPT), one for Claude.

---

## Part 1: for the image chat

### Step 1: attach the reference

Attach `docs/trivia-art/reference/pflege-boards.jpg`. It shows three boards
from Louis's other game: a tall picture, a winding path, and round empty
stones on it. We copy that idea and that quality, but set in Bible lands.

### Step 2: paste this first message

```
I'm making the level boards for a Bible trivia game called Bible Buddy.
The attached picture shows boards from my other game: copy that idea and
quality, but every board is a journey through Bible lands.

EVERY BOARD
- Tall portrait picture, 900 x 1600 px (9:16), PNG.
- Rich, warm, painterly cartoon style like the attached boards: soft light,
  lots of detail, bright but not neon.
- A winding sandy path that starts at the BOTTOM CENTRE and climbs to the
  TOP, curving left and right.
- EXACTLY 6 round, flat stepping stones on the path. Each stone is an EMPTY
  disc of smooth light sandstone with a gold rim, about 150 px wide, clearly
  visible, nothing written or drawn on it (the game puts the numbers and the
  player's photo on top).
- Put the 6 stones at roughly these spots, counted from the bottom
  (x = from the left, y = from the top, as a % of the picture):
    1: x 50%, y 88%
    2: x 72%, y 73%
    3: x 30%, y 58%
    4: x 68%, y 43%
    5: x 32%, y 28%
    6: x 55%, y 13%
- Keep about 120 px around each stone free of tall objects, so a name label
  fits under it.
- Bible-world scenery around the path: tents, palms, a well, clay jars,
  camels, sheep, donkeys, olive trees, stone walls, scrolls, oil lamps.
- NO people, NO faces, NO God or Jesus. Animals are fine.
- NO text, letters, numbers or signs anywhere.
- The path at the top edge should look like it carries on, so boards feel
  like one long journey.

I'll ask for 11 boards, one per message. Reply only with the picture.
```

### Step 3: the 11 boards (one per message)

Copy the line for each board. The scenes are a loose journey and don't have
to match the books exactly.

| File | Levels (books) | Scene |
|---|---|---|
| `board-01.png` | Genesis – Joshua | The edge of Egypt: green Nile reeds and palms at the bottom, turning into open golden desert, pyramids small on the far horizon, early morning light. |
| `board-02.png` | Judges – 2 Kings | A desert camp: goat-hair tents, camels resting, cooking pots, clay jars, a small fire, warm afternoon light. |
| `board-03.png` | 1 Chronicles – Job | A desert oasis: a stone well, tall palms, a blue pool, sheep drinking, date baskets. |
| `board-04.png` | Psalms – Jeremiah | Rocky hills with a shepherd's sheepfold, a harp leaning on a rock, wildflowers, a gentle sunset. |
| `board-05.png` | Lamentations – Amos | Mount Sinai at dawn: red granite mountain behind, smoke and soft light at the peak, rocky desert path. |
| `board-06.png` | Obadiah – Zephaniah | The seashore at Joppa: a wooden boat on the sand, nets, a big fish splash far out at sea, a rocky coast path. |
| `board-07.png` | Haggai – Luke | The hills of Bethlehem at night: starry sky, one bright star, a stone stable with a manger, sheep on the hillside. |
| `board-08.png` | John – Galatians | The Jordan River: the path crosses on flat stones, reeds, palm trees, a dove in the sky, green banks. |
| `board-09.png` | Ephesians – 1 Timothy | The Sea of Galilee: fishing boats and nets on the shore, hills around the lake, olive trees, calm blue water. |
| `board-10.png` | 2 Timothy – 1 Peter | An old Roman road: paved stones, milestones, arches, cypress trees, a harbour with a sailing ship below. |
| `board-11.png` | 2 Peter – Revelation | Jerusalem on the horizon in golden light: city walls and gates glowing, light rays from the sky, the path climbing up to the gate. |

### Step 4: hand them over

Put the 11 PNGs in one folder and give them to Claude: "here are the trivia
boards".

---

## Part 2: for Claude (installing the boards)

1. **Read every picture.** It must have no people, no text, and exactly 6
   stones. Tell Louis about any that fail.
2. **Convert** each one to WebP, 900 px wide, under about 250 KB:
   `public/games/trivia/boards/board-01.webp` … `board-11.webp`.
3. **Measure the 6 stone centres** on each board, as % x / % y counted from
   the bottom stone. Write them in `BOARD_STONES` in
   `lib/clueGame/quickStudy.ts`, one array per board; the default is the
   layout above.
4. **Switch them on** in `BOARD_ART` (same file): list each board number
   whose picture is in.
5. **Check it** on localhost: the number, check mark and photo must sit
   centred on each painted stone, on a phone and on desktop.
