# Bible Trivia power-up icons: the ChatGPT prompt

Louis, 2026-12-19: "we need icons like we did for Pflege auf Deutsch but for
Bible Buddy trivia". Paste everything in the box below into ChatGPT (image
generation), one power-up per message. Say "next" after each image to get the
following one.

When the images are done, put them in `public/games/trivia/powerups/` named by
id (`red_sea.webp`, `jericho.webp`, ...) and add each id to `POWER_UP_ART` in
`lib/clueGame/quickStudy.ts`. Until a file is there, the card shows the emoji.

```
I'm making a set of 7 power-up icons for a Bible trivia game called Bible
Buddy. Make them one at a time, one image per message, all in exactly the same
style so they look like one set.

STYLE (the same for every icon)
- A glossy, bright cartoon game sticker, like a power-up in a mobile game.
- Thick white sticker outline around the whole thing, on a plain white
  background.
- Square image, 1024x1024, the art filling about 85% of it.
- Big bold rounded title text at the bottom, white letters with a thick
  coloured outline and a soft glow (the colour of the power-up), slightly
  curved.
- Above the title: the scene. Most icons show what the power-up does to the
  answer cards: answer cards are small white rounded rectangles with a blue
  edge, like quiz answer buttons.
- Small sparkles and short "burst" lines around it for energy.
- No people, no faces, no hands, no God or Jesus. Objects and nature only.
- No other words anywhere except the title.

THE 7 ICONS
1. Title "RED SEA". A wall of blue water parting in two, sweeping two white
   answer cards away to each side, a dry path down the middle. Colours: deep
   blue, turquoise, white foam.
2. Title "JERICHO". A stone city wall of tan bricks crumbling and falling,
   with two white answer cards cracking and tumbling with the bricks. A
   ram's-horn trumpet in the corner with sound waves. Colours: sandstone,
   gold, dust.
3. Title "DAVID'S SLING". A leather sling and a smooth round stone flying
   with a motion trail, hitting one white answer card that cracks apart.
   Colours: brown leather, grey stone, a gold impact burst.
4. Title "SUN STANDS STILL". A big bright golden sun over hills, with a
   round clock or stopwatch in front of it, its hands frozen. Colours: gold,
   orange, warm sky blue.
5. Title "SUNDIAL". An old stone sundial with its shadow sweeping backwards,
   a curved arrow showing time going back, and a small "+10" sparkle.
   Colours: stone grey, amber, gold.
6. Title "DOUBLE PORTION". Two golden scrolls or two glowing oil jars side by
   side with a big "2x" in the middle, coins of light around them. Colours:
   gold, royal purple.
7. Title "GRACE". A white dove with wings spread over a soft glowing shield,
   rays of light behind it. Colours: white, soft sky blue, gold light.

Start with icon 1. After each one, wait for me to say "next".
```
