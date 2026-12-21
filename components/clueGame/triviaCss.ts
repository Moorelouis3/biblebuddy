/**
 * Bible Trivia's own look (Louis, 2026-12-20): deep midnight and charcoal,
 * antique gold, warm amber, parchment and ivory. Not Pflege's blue and white,
 * and no longer the reader's Bible Cover: the game is its own world.
 *
 * This sheet comes after QT_CSS (QuickTrivia.tsx), which still carries the
 * round's layout and animations; the colours here win over it.
 */
export const BBT_CSS = `
.qt-root { --g: #E8B64A; --g2: #F7D98C; --gd: #8F6420; --ink: #F7EBD0; --mute: #B9AE95; --night: #0A0E22; --panel: rgba(24,27,54,.88); --line: rgba(232,182,74,.30);
  --qt-card: var(--panel); --qt-navy: var(--ink); --qt-line: var(--line); --qt-muted: var(--mute); --qt-blue: var(--g); }
.bbt-bg, .qt-root.qt-full, .bbt-screen {
  background:
    radial-gradient(120% 60% at 50% -8%, rgba(232,182,74,.20), transparent 60%),
    radial-gradient(90% 50% at 50% 112%, rgba(150,80,30,.30), transparent 62%),
    linear-gradient(180deg, #0C1128 0%, #130F26 55%, #070918 100%);
  color: var(--ink);
}
.qt-root.qt-full { backdrop-filter: none; -webkit-backdrop-filter: none; }
.qt-root.qt-full::before, .bbt-screen::before { content: ""; position: fixed; inset: 0; pointer-events: none; opacity: .55;
  background-image: radial-gradient(1.5px 1.5px at 12% 18%, rgba(255,236,190,.8), transparent), radial-gradient(1px 1px at 78% 12%, rgba(255,236,190,.7), transparent),
    radial-gradient(1.5px 1.5px at 62% 42%, rgba(255,226,160,.55), transparent), radial-gradient(1px 1px at 28% 66%, rgba(255,236,190,.6), transparent),
    radial-gradient(2px 2px at 88% 74%, rgba(255,214,140,.45), transparent), radial-gradient(1px 1px at 44% 88%, rgba(255,236,190,.55), transparent);
  animation: bbt-drift 14s ease-in-out infinite alternate; }
@keyframes bbt-drift { from { transform: translateY(0); } to { transform: translateY(-14px); } }

/* ---------- shared ---------- */
/* the app's menu, top bar and report card step aside on every Bible Trivia screen */
html.bb-game-screen :is(.bb-bottom-pill, .bb-safe-top-header, .bb-report-problem, section[aria-labelledby="home-bible-lock-heading"]) { display: none !important; }
html.bb-native.bb-game-screen body { padding-top: 0 !important; }
html.bb-native.bb-game-screen body::before { display: none !important; }
.bbt-screen { position: fixed; inset: 0; z-index: 60; overflow-y: auto; -webkit-overflow-scrolling: touch;
  padding: calc(env(safe-area-inset-top) + 12px) 16px calc(env(safe-area-inset-bottom) + 28px); }
.bbt-screen > * { position: relative; max-width: 600px; margin-left: auto; margin-right: auto; }
.bbt-round { width: 44px; height: 44px; flex-shrink: 0; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 900;
  color: var(--ink); background: rgba(14,16,36,.72); border: 1.5px solid var(--line); box-shadow: 0 4px 14px rgba(0,0,0,.35); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
.bbt-round.is-small { width: 38px; height: 38px; font-size: 16px; }
.bbt-round:active, .bbt-tool:active, .bbt-chip:active { transform: scale(.96); }
.bbt-eyebrow { display: block; font-size: 11.5px; font-weight: 900; letter-spacing: .14em; text-transform: uppercase; color: var(--g2); }
.bbt-xppill { flex-shrink: 0; padding: 7px 12px; border-radius: 999px; font-weight: 900; font-size: 14px; color: #2B1B05; background: linear-gradient(180deg, #F9DC8E, #E0A93A); box-shadow: 0 3px 0 #8F6420, 0 6px 14px rgba(0,0,0,.3); }
.bbt-bar { height: 12px; border-radius: 99px; background: rgba(255,255,255,.10); overflow: hidden; box-shadow: inset 0 1px 3px rgba(0,0,0,.5); }
.bbt-bar span { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #C98A22, #F5CF6E, #E8B64A); background-size: 200% 100%; animation: qt-schimmer 2.6s linear infinite; transition: width .6s cubic-bezier(.3,1.2,.5,1); }
.bbt-progline { display: flex; justify-content: space-between; gap: 10px; font-size: 12.5px; font-weight: 900; letter-spacing: .04em; color: var(--mute); margin-bottom: 7px; text-transform: uppercase; }
.bbt-progline span:last-child { color: var(--ink); text-transform: none; letter-spacing: 0; }
.bbt-note { font-size: 15px; line-height: 1.45; color: var(--ink); margin: 10px 0 0; font-weight: 700; }
.bbt-small { font-size: 13px; color: var(--mute); margin-top: 10px; font-weight: 700; line-height: 1.4; }
.bbt-error { text-align: center; font-weight: 900; color: #FCA5A5; margin-top: 8px; }

/* ---------- the lobby ---------- */
.bbt-top { display: flex; align-items: center; gap: 12px; }
.bbt-title { flex: 1; text-align: center; font-size: 30px; font-weight: 900; letter-spacing: -.01em; color: var(--g2) !important;
  font-family: Georgia, "Times New Roman", serif; text-shadow: 0 2px 0 #5A3A0C, 0 0 24px rgba(232,182,74,.35); }
.bbt-player { margin-top: 16px; padding: 16px; border-radius: 24px; background: linear-gradient(180deg, rgba(36,38,74,.92), rgba(20,22,46,.92)); border: 1.5px solid var(--line); box-shadow: 0 16px 40px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.06); }
.bbt-playerhead { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; }
.bbt-playername { font-size: 19px; font-weight: 900; line-height: 1.15; color: var(--ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.bbt-playerlevel { font-size: 14px; font-weight: 800; color: var(--g2); margin-top: 2px; }
.bbt-chips { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 14px; }
.bbt-chip { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 9px 4px; border-radius: 16px; background: rgba(255,255,255,.05); border: 1px solid rgba(232,182,74,.18); font-size: 11.5px; font-weight: 800; color: var(--mute); text-align: center; }
.bbt-chip b { font-size: 17px; color: var(--ink); font-weight: 900; }
.bbt-hero { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; width: 100%; margin-top: 16px; min-height: 230px; padding: 20px 18px 18px; border-radius: 26px; overflow: hidden; text-align: left;
  background: linear-gradient(180deg, rgba(8,10,24,.15) 0%, rgba(8,10,24,.55) 45%, rgba(8,10,24,.94) 100%), var(--scene) center/cover no-repeat, #2A2140;
  border: 2px solid rgba(232,182,74,.75); box-shadow: 0 0 0 4px rgba(232,182,74,.12), 0 18px 44px rgba(0,0,0,.5); }
.bbt-hero::after { content: ""; position: absolute; inset: 0; background: linear-gradient(115deg, transparent 30%, rgba(255,240,200,.16) 45%, transparent 60%); background-size: 250% 100%; animation: bbt-sheen 5s ease-in-out infinite; pointer-events: none; }
@keyframes bbt-sheen { 0%, 60% { background-position: 120% 0; } 100% { background-position: -120% 0; } }
.bbt-hero > * { position: relative; z-index: 1; }
.bbt-hero .bbt-eyebrow { margin-top: auto; text-shadow: 0 1px 6px rgba(0,0,0,.8); }
.bbt-herotitle { font-family: Georgia, "Times New Roman", serif; font-size: 32px; font-weight: 900; line-height: 1.05; color: #FFF6DF; text-shadow: 0 2px 12px rgba(0,0,0,.7); }
.bbt-herotext { font-size: 14px; font-weight: 700; color: rgba(255,246,223,.88); line-height: 1.35; max-width: 34ch; text-shadow: 0 1px 6px rgba(0,0,0,.8); }
.bbt-herocta { margin-top: 10px; display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; padding: 15px 18px; border-radius: 18px; font-size: 19px; font-weight: 900; color: #2B1B05;
  background: linear-gradient(180deg, #FBE09A, #E3A93B); box-shadow: 0 5px 0 #8F6420, 0 10px 24px rgba(232,182,74,.35); animation: qt-sway 3s ease-in-out infinite; }
.bbt-herolv { font-size: 13px; font-weight: 900; padding: 4px 9px; border-radius: 99px; background: rgba(43,27,5,.14); white-space: nowrap; }
.bbt-hero:active .bbt-herocta { transform: translateY(4px); box-shadow: 0 1px 0 #8F6420; }
.bbt-modes { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px; }
.bbt-mode { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 3px; min-height: 150px; padding: 14px; border-radius: 22px; overflow: hidden; text-align: left;
  background: linear-gradient(180deg, rgba(8,10,24,.25), rgba(8,10,24,.92) 70%), var(--scene) center/cover no-repeat, #231d38; border: 1.5px solid var(--line); box-shadow: 0 10px 26px rgba(0,0,0,.4); }
.bbt-mode-wide { grid-column: 1 / -1; min-height: 110px; }
.bbt-modeicon { font-size: 26px; margin-bottom: auto; filter: drop-shadow(0 2px 6px rgba(0,0,0,.6)); }
.bbt-modetitle { font-size: 18px; font-weight: 900; color: #FFF6DF; text-shadow: 0 1px 8px rgba(0,0,0,.8); }
.bbt-modetext { font-size: 12.5px; font-weight: 700; color: rgba(255,246,223,.82); line-height: 1.3; text-shadow: 0 1px 6px rgba(0,0,0,.8); }
.bbt-mode:active { transform: scale(.98); }
.bbt-tools { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-top: 16px; }
.bbt-tool { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 2px 10px; border-radius: 18px; background: rgba(255,255,255,.05); border: 1px solid rgba(232,182,74,.18); color: var(--mute); font-size: 11px; font-weight: 800; line-height: 1.15; text-align: center; }
.bbt-tool span, .bbt-tool img { font-size: 24px; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; object-fit: contain; }
@media (max-width: 380px) { .bbt-tools { grid-template-columns: repeat(3, 1fr); } }

/* ---------- the journey map ---------- */
.bbt-mapscreen { position: fixed; inset: 0; z-index: 60; overflow: hidden; color: var(--ink);
  background: linear-gradient(180deg, color-mix(in srgb, var(--sky1) 35%, #070918), color-mix(in srgb, var(--sky3) 30%, #070918)); transition: background .8s ease; }
.bbt-mapscroll { position: absolute; inset: 0; overflow-y: auto; overflow-x: hidden; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; scrollbar-width: none; }
.bbt-mapscroll::-webkit-scrollbar { display: none; }
.bbt-mapcol { width: min(100vw, 600px); margin: 0 auto; box-shadow: 0 0 80px rgba(0,0,0,.6); }
.bbt-world { position: relative; width: 100%; aspect-ratio: 9 / 16; overflow: hidden; background-size: cover; background-position: center;
  background-color: var(--s2); background-image: linear-gradient(180deg, var(--s1) 0%, var(--s2) 42%, var(--s3) 100%); }
/* a painting fades at its foot into the top of the one below, so two worlds never meet on a line */
.bbt-world.has-art { background: none; overflow: visible; margin-bottom: -14%; }
.bbt-world.has-art:last-child { margin-bottom: 0; }
.bbt-art { position: absolute; inset: 0; background-size: cover; background-position: center; -webkit-mask-image: linear-gradient(180deg, #000 92.5%, transparent 99.5%); mask-image: linear-gradient(180deg, #000 92.5%, transparent 99.5%); }
.bbt-world.has-art:last-child .bbt-art { -webkit-mask-image: none; mask-image: none; }
/* worlds blend into the one above instead of meeting on a line */
.bbt-world:not(.has-art)::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 9%; z-index: 1; pointer-events: none; background: linear-gradient(180deg, var(--above), transparent); }
.bbt-scene { position: absolute; inset: 0; pointer-events: none; }
.bbt-hill { position: absolute; left: -25%; width: 150%; border-radius: 50% 50% 0 0; }
.bbt-hill.h1 { top: 30%; height: 40%; background: var(--h1); opacity: .55; }
.bbt-hill.h2 { top: 52%; height: 40%; left: -45%; background: var(--h2); opacity: .55; }
.bbt-hill.h3 { top: 74%; height: 40%; left: -10%; background: var(--h2); opacity: .7; filter: brightness(.85); }
.bbt-path { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.bbt-path path { fill: none; stroke: var(--path); stroke-width: 26; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; opacity: .92; }
.bbt-path path.edge { stroke: rgba(70,42,12,.30); stroke-width: 36; }
.bbt-fx { position: absolute; inset: 0; pointer-events: none; }
.fx-sun .bbt-fx { background: radial-gradient(40% 22% at 80% 8%, rgba(255,247,214,.9), rgba(253,230,138,.35) 45%, transparent 70%); animation: qt-glanz 6s ease-in-out infinite; }
.fx-rays .bbt-fx { background: repeating-conic-gradient(from 200deg at 50% -6%, rgba(255,240,190,.20) 0 6deg, transparent 6deg 16deg); animation: bbt-rays 9s ease-in-out infinite alternate; }
.fx-stars .bbt-fx { background-image: radial-gradient(2px 2px at 14% 10%, #fff, transparent), radial-gradient(1.5px 1.5px at 32% 22%, #fff, transparent), radial-gradient(2px 2px at 70% 8%, #fff, transparent),
  radial-gradient(1.5px 1.5px at 86% 26%, #fff, transparent), radial-gradient(1px 1px at 52% 16%, #fff, transparent), radial-gradient(5px 5px at 58% 5%, #FFF7D6, rgba(255,247,214,.25) 60%, transparent); animation: bbt-twinkle 3.5s ease-in-out infinite alternate; }
.fx-mist .bbt-fx { background: linear-gradient(180deg, transparent 20%, rgba(255,255,255,.22) 38%, transparent 52%, rgba(255,255,255,.16) 70%, transparent 82%); background-size: 100% 200%; animation: bbt-mist 12s ease-in-out infinite alternate; }
.fx-water .bbt-fx { background: repeating-linear-gradient(170deg, transparent 0 22px, rgba(255,255,255,.10) 22px 24px); mask-image: linear-gradient(180deg, transparent 10%, #000 30%, transparent 60%); -webkit-mask-image: linear-gradient(180deg, transparent 10%, #000 30%, transparent 60%); animation: bbt-water 6s linear infinite; }
@keyframes bbt-rays { from { opacity: .6; transform: rotate(-2deg); } to { opacity: 1; transform: rotate(2deg); } }
@keyframes bbt-twinkle { from { opacity: .55; } to { opacity: 1; } }
@keyframes bbt-mist { from { background-position: 0 0; } to { background-position: 0 100%; } }
@keyframes bbt-water { from { background-position: 0 0; } to { background-position: 0 48px; } }
.bbt-worldtag { position: absolute; left: 4%; bottom: 2.5%; z-index: 2; align-items: flex-start !important; display: flex; flex-direction: column; align-items: center; gap: 1px;
  padding: 7px 18px 8px; border-radius: 14px; background: rgba(14,12,30,.72); border: 1.5px solid rgba(232,182,74,.55); color: #FFF3D6; font-family: Georgia, serif; font-weight: 900; font-size: 16px; white-space: nowrap; box-shadow: 0 6px 18px rgba(0,0,0,.4); }
.bbt-worldtag span { font-family: system-ui, sans-serif; font-size: 10px; letter-spacing: .16em; text-transform: uppercase; color: var(--g2); }
.bbt-stop { position: absolute; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; gap: 5px; z-index: 3; }
.bbt-node { position: relative; width: 62px; height: 62px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; font-weight: 900; }
.bbt-node.is-done { background: radial-gradient(circle at 35% 30%, #FFF2C2, #E8B64A 55%, #9A6B1E); border: 3px solid #FFF4D2; box-shadow: 0 5px 0 #6E4A12, 0 8px 18px rgba(0,0,0,.35); color: #4A2E06; font-size: 26px; }
.bbt-node.is-locked { background: radial-gradient(circle at 35% 30%, #6D6A78, #3F3B4E 60%, #26232F); border: 3px solid rgba(255,255,255,.35); box-shadow: 0 5px 0 #17151E, 0 8px 18px rgba(0,0,0,.35); color: rgba(255,255,255,.85); font-size: 20px; }
.bbt-node.is-here { width: 70px; height: 70px; border-radius: 999px; padding: 0; background: none; animation: qt-hop .5s ease-out, qt-breathe 2.4s ease-in-out .5s infinite; }
.bbt-node.is-here .qt-photo { width: 70px !important; height: 70px !important; border: 4px solid #FFF4D2; box-shadow: 0 0 0 4px #E8B64A, 0 0 26px 6px rgba(255,214,120,.75), 0 8px 18px rgba(0,0,0,.4); }
.bbt-ring { position: absolute; inset: -10px; border-radius: 999px; border: 3px solid rgba(255,214,120,.95); animation: qt-here 1.8s ease-out infinite; pointer-events: none; }
.bbt-ring.r2 { animation-delay: .9s; }
.bbt-pointer { position: absolute; top: -34px; left: 50%; transform: translateX(-50%); color: #FDE68A; font-size: 22px; text-shadow: 0 2px 6px rgba(0,0,0,.6); animation: qt-point 1s ease-in-out infinite; }
.bbt-nodename { font-size: 12.5px; font-weight: 900; padding: 3px 10px; border-radius: 999px; background: rgba(20,14,30,.74); color: #FFF3D6; white-space: nowrap; box-shadow: 0 2px 8px rgba(0,0,0,.3); }
.is-here + .bbt-nodename { background: linear-gradient(180deg, #FBE09A, #E3A93B); color: #2B1B05; font-size: 13.5px; }
.bbt-maphead { position: absolute; top: 0; left: 0; right: 0; z-index: 10; display: flex; align-items: center; gap: 10px; padding: calc(env(safe-area-inset-top) + 10px) 12px 18px;
  background: linear-gradient(180deg, rgba(7,9,24,.82), rgba(7,9,24,.45) 70%, transparent); pointer-events: none; }
.bbt-maphead > * { pointer-events: auto; }
.bbt-worldbtn { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; padding: 5px 10px; border-radius: 16px; background: rgba(14,16,36,.6); border: 1px solid var(--line); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
.bbt-worldname { font-family: Georgia, serif; font-size: 17px; font-weight: 900; color: #FFF3D6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
.bbt-worldname span { font-size: 12px; color: var(--g2); }
.bbt-picker { position: absolute; z-index: 11; top: calc(env(safe-area-inset-top) + 66px); left: 50%; transform: translateX(-50%); width: min(92vw, 420px); max-height: min(70dvh, 560px); overflow-y: auto;
  padding: 8px; border-radius: 22px; background: rgba(16,18,40,.96); border: 1.5px solid var(--line); box-shadow: 0 20px 50px rgba(0,0,0,.6); animation: qt-rein .25s ease-out; }
.bbt-pick { display: flex; align-items: center; gap: 12px; width: 100%; padding: 10px; border-radius: 14px; color: var(--ink); }
.bbt-pick.is-on { background: rgba(232,182,74,.14); }
.bbt-picknum { width: 34px; height: 34px; border-radius: 99px; display: inline-flex; align-items: center; justify-content: center; font-weight: 900; flex-shrink: 0; background: rgba(255,255,255,.08); }
.bbt-pick.is-done .bbt-picknum { background: linear-gradient(180deg, #FBE09A, #E3A93B); color: #2B1B05; }
.bbt-pick.is-here .bbt-picknum { background: #fff; color: #2B1B05; box-shadow: 0 0 0 3px #E8B64A; }
.bbt-pick.is-locked { opacity: .7; }
.bbt-pickname { display: block; font-weight: 900; font-size: 15px; }
.bbt-pickbooks { display: block; font-size: 12.5px; color: var(--mute); font-weight: 700; }
.bbt-mapfoot { position: absolute; left: 0; right: 0; bottom: 0; z-index: 10; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 30px 12px calc(env(safe-area-inset-bottom) + 12px);
  background: linear-gradient(0deg, rgba(7,9,24,.9), rgba(7,9,24,.55) 70%, transparent); pointer-events: none; }
.bbt-mapfoot > * { pointer-events: auto; }
.bbt-footcard { flex: 1; min-width: 0; padding: 10px 12px; border-radius: 18px; background: rgba(14,16,36,.78); border: 1px solid var(--line); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
.bbt-footcard .bbt-progline span:first-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.bbt-playbtn { flex-shrink: 0; padding: 16px 22px; border-radius: 20px; font-size: 19px; font-weight: 900; color: #2B1B05; background: linear-gradient(180deg, #FBE09A, #E3A93B); box-shadow: 0 5px 0 #8F6420, 0 10px 26px rgba(232,182,74,.4); animation: qt-sway 3s ease-in-out infinite; }
.bbt-playbtn:active { transform: translateY(4px); box-shadow: 0 1px 0 #8F6420; animation: none; }
.bbt-mapfoot .bbt-error { flex-basis: 100%; }

/* ---------- sheets ---------- */
.bbt-sheetwrap { position: fixed; inset: 0; z-index: 90; background: rgba(3,4,12,.6); display: flex; align-items: flex-end; justify-content: center; animation: bbt-fade .2s ease-out; }
@keyframes bbt-fade { from { opacity: 0; } to { opacity: 1; } }
.bbt-sheet { position: relative; width: 100%; max-width: 560px; max-height: 90dvh; overflow-y: auto; color: var(--ink); border-radius: 28px 28px 0 0; padding: 10px 18px calc(env(safe-area-inset-bottom) + 20px);
  background: linear-gradient(180deg, #1D1F3E, #121330); border: 1.5px solid var(--line); border-bottom: 0; box-shadow: 0 -20px 50px rgba(0,0,0,.6); animation: bbt-up .32s cubic-bezier(.2,1.1,.4,1); }
.bbt-sheet.is-wide { max-width: 680px; }
@media (min-width: 700px) { .bbt-sheetwrap { align-items: center; } .bbt-sheet { border-radius: 28px; border-bottom: 1.5px solid var(--line); max-height: 86dvh; } }
@keyframes bbt-up { from { transform: translateY(40px); opacity: 0; } to { transform: none; opacity: 1; } }
.bbt-grab { width: 44px; height: 5px; border-radius: 99px; background: rgba(255,255,255,.22); margin: 0 auto 8px; }
.bbt-sheethead { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 8px; min-height: 38px; }
.bbt-sheethead h2 { font-family: Georgia, serif; font-size: 22px; font-weight: 900; color: var(--g2); }
.bbt-list { display: flex; flex-direction: column; gap: 10px; margin-top: 12px; }
.bbt-list.is-tight { gap: 6px; }
.bbt-toggle { display: flex; align-items: center; gap: 14px; width: 100%; padding: 12px 14px; border-radius: 16px; background: rgba(255,255,255,.05); border: 1px solid rgba(232,182,74,.16); color: var(--ink); }
.bbt-list.is-tight .bbt-toggle { padding: 9px 12px; }
.bbt-togglelabel { display: block; font-weight: 900; font-size: 15.5px; }
.bbt-togglenote { display: block; font-size: 12.5px; color: var(--mute); font-weight: 700; margin-top: 1px; }
.bbt-switch { position: relative; width: 50px; height: 30px; border-radius: 99px; background: rgba(255,255,255,.16); flex-shrink: 0; transition: background .2s; }
.bbt-switch i { position: absolute; top: 3px; left: 3px; width: 24px; height: 24px; border-radius: 99px; background: #fff; box-shadow: 0 2px 4px rgba(0,0,0,.4); transition: transform .2s; }
.bbt-switch.is-on { background: linear-gradient(180deg, #F2CB6A, #D49A2E); }
.bbt-switch.is-on i { transform: translateX(20px); }
.bbt-purow { display: flex; align-items: center; gap: 14px; padding: 10px 12px; border-radius: 18px; background: rgba(255,255,255,.05); border: 1px solid rgba(232,182,74,.18); }
.bbt-purow img { width: 64px; height: 64px; object-fit: contain; flex-shrink: 0; filter: drop-shadow(0 4px 8px rgba(0,0,0,.4)); }
.bbt-purow.is-empty img { filter: grayscale(1) brightness(.8); opacity: .6; }
.bbt-puname { font-weight: 900; font-size: 16px; }
.bbt-putext { font-size: 13.5px; color: var(--ink); opacity: .85; line-height: 1.35; font-weight: 700; margin-top: 1px; }
.bbt-puref { font-size: 11.5px; color: var(--g2); font-weight: 800; margin-top: 3px; letter-spacing: .04em; }
.bbt-count { min-width: 44px; padding: 6px 10px; border-radius: 99px; text-align: center; font-weight: 900; font-size: 15px; color: #2B1B05; background: linear-gradient(180deg, #FBE09A, #E3A93B); flex-shrink: 0; }
.bbt-count.is-zero { background: rgba(255,255,255,.1); color: var(--mute); }
.bbt-achgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; margin-top: 10px; }
.bbt-ach { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; padding: 12px 8px; border-radius: 18px; background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.08); }
.bbt-ach img { width: 100%; max-width: 120px; height: 84px; object-fit: contain; filter: grayscale(1) brightness(.55); opacity: .55; }
.bbt-ach.is-on { background: rgba(232,182,74,.10); border-color: rgba(232,182,74,.45); }
.bbt-ach.is-on img { filter: drop-shadow(0 4px 10px rgba(0,0,0,.4)); opacity: 1; }
.bbt-achicon { font-size: 40px; height: 84px; display: flex; align-items: center; }
.bbt-achname { font-weight: 900; font-size: 14.5px; line-height: 1.2; }
.bbt-achtext { font-size: 12px; color: var(--mute); font-weight: 700; line-height: 1.3; }
.bbt-achstate { margin-top: auto; padding-top: 4px; font-size: 11.5px; font-weight: 900; color: var(--mute); letter-spacing: .04em; }
.bbt-ach.is-on .bbt-achstate { color: var(--g2); }
.bbt-statgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px; }
.bbt-stat { display: flex; flex-direction: column; gap: 2px; padding: 14px; border-radius: 18px; background: rgba(255,255,255,.05); border: 1px solid rgba(232,182,74,.16); }
.bbt-stat b { font-size: 26px; font-weight: 900; color: var(--g2); line-height: 1.1; }
.bbt-stat span { font-size: 12.5px; font-weight: 800; color: var(--mute); }
.bbt-how p { display: flex; gap: 12px; margin: 12px 0; line-height: 1.45; font-size: 15px; font-weight: 700; }
.bbt-how p span:first-child { font-size: 22px; flex-shrink: 0; }
.bbt-levelart { position: relative; display: flex; flex-direction: column; justify-content: flex-end; min-height: 180px; margin: 0 -18px; padding: 16px 20px;
  background: linear-gradient(180deg, rgba(18,19,48,0) 20%, rgba(18,19,48,.95) 100%), var(--scene) center/cover no-repeat, #2a2140; }
.bbt-sheet:has(.bbt-levelart) .bbt-sheethead { position: absolute; top: 14px; right: 14px; z-index: 2; margin: 0; }
.bbt-sheet:has(.bbt-levelart) { padding-top: 0; overflow-x: hidden; }
.bbt-sheet:has(.bbt-levelart) .bbt-grab { position: absolute; top: 8px; left: 50%; transform: translateX(-50%); z-index: 2; margin: 0; }
.bbt-status { position: absolute; top: 16px; left: 18px; padding: 6px 12px; border-radius: 99px; font-size: 12.5px; font-weight: 900; }
.bbt-status.is-here { background: linear-gradient(180deg, #FBE09A, #E3A93B); color: #2B1B05; }
.bbt-status.is-done { background: #166534; color: #F0FDF4; }
.bbt-status.is-locked { background: rgba(20,14,30,.8); color: #E5E7EB; }
.bbt-levelname { font-family: Georgia, serif; font-size: 40px; font-weight: 900; line-height: 1; color: #FFF6DF; text-transform: uppercase; letter-spacing: .02em; text-shadow: 0 2px 14px rgba(0,0,0,.8); margin-top: 4px; }
.bbt-levelbody { padding-top: 14px; }
.bbt-bigplay { display: block; width: 100%; margin-top: 16px; padding: 18px; border-radius: 20px; font-size: 22px; font-weight: 900; color: #2B1B05;
  background: linear-gradient(180deg, #FBE09A, #E3A93B); box-shadow: 0 6px 0 #8F6420, 0 12px 30px rgba(232,182,74,.35); }
.bbt-bigplay:active:not(:disabled) { transform: translateY(5px); box-shadow: 0 1px 0 #8F6420; }
.bbt-bigplay:disabled { background: rgba(255,255,255,.1); color: var(--mute); box-shadow: none; }

/* ---------- chapter and study screens ---------- */
.bbt-pagehead { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
.bbt-pagehead h1 { flex: 1; font-family: Georgia, serif; font-size: 24px; font-weight: 900; color: var(--g2) !important; }
.bbt-screen .qt-card { margin-bottom: 14px; }

/* ---------- the round, in the game's colours ---------- */
.qt-root .qt-card, .qt-root .qt-journeybar { background: var(--panel); border: 1.5px solid var(--line); color: var(--ink); box-shadow: 0 14px 40px rgba(0,0,0,.4); }
.qt-root .qt-small, .qt-root .qt-note, .qt-root .qt-link, .qt-root .qt-label { color: var(--mute); }
.qt-root .qt-label { color: var(--g2); }
.qt-root .qt-x { color: var(--ink); background: rgba(255,255,255,.06); border-radius: 99px; border: 1px solid var(--line); }
.qt-root .qt-photo { background: #3A2C5E; box-shadow: 0 0 0 3px var(--g); border-color: #FFF4D2; }
.qt-root .qt-arcade { overflow-x: hidden; scrollbar-width: none; background: transparent; border: 0; box-shadow: none; padding: 6px 6px 8px; max-width: 640px; }
.qt-root .qt-qcount { color: var(--mute); }
.qt-root .qt-xp { color: var(--g2); }
.qt-root .qt-badge { background: rgba(232,182,74,.14); border-color: rgba(232,182,74,.6); color: var(--g2); }
.qt-root .qt-combo.is-hot { background: linear-gradient(180deg, #FB923C, #C2410C); color: #fff; border-color: #FDBA74; }
.qt-root .qt-badge.is-grace { background: rgba(147,197,253,.16); border-color: rgba(147,197,253,.6); color: #DBEAFE; }
.qt-root .qt-xpbar, .qt-root .qt-clock { background: rgba(255,255,255,.10); box-shadow: inset 0 1px 3px rgba(0,0,0,.5); }
.qt-root .qt-xpbar span, .qt-root .qt-xpfill { background: linear-gradient(90deg, #C98A22, #F5CF6E, #E8B64A); background-size: 200% 100%; animation: qt-schimmer 2.6s linear infinite; }
.qt-root .qt-clockicon, .qt-root .qt-clocknum { color: var(--g2); }
.qt-root .qt-clockfill { background: linear-gradient(90deg, #E8B64A, #F7D98C); }
.qt-root .qt-clockrow.is-low .qt-clockfill { background: #EF4444; }
.qt-root .qt-clockrow.is-low .qt-clocknum { color: #FCA5A5; }
.qt-root .qt-ref { color: var(--g2); opacity: .9; }
.qt-root .qt-qtext { color: #FFF6DF; font-size: clamp(20px, 2.6vh + 8px, 27px); font-weight: 800; line-height: 1.3; text-shadow: 0 2px 10px rgba(0,0,0,.4); margin: 10px 4px 20px; }
.qt-root .qt-count { color: #FFF6DF; text-shadow: 0 0 30px rgba(232,182,74,.6); }
.qt-root .qt-count.is-go { color: var(--g); }
.qt-root .qt-answer { background: linear-gradient(180deg, #FFF9EA, #F2E2BC); color: #2B1D0A; border: 2px solid #D9B562; box-shadow: 0 5px 0 #9C7426, 0 8px 18px rgba(0,0,0,.3);
  font-size: clamp(16px, 1.6vh + 7px, 19px); font-weight: 800; min-height: 60px; border-radius: 18px; }
.qt-root .qt-answer:active:not(:disabled) { transform: translateY(4px); box-shadow: 0 1px 0 #9C7426; }
.qt-root .qt-answer.is-right { background: linear-gradient(180deg, #4ADE80, #16A34A); color: #fff; border-color: #BBF7D0; box-shadow: 0 5px 0 #14532D, 0 0 24px rgba(74,222,128,.55); }
.qt-root .qt-answer.is-wrong { background: linear-gradient(180deg, #F87171, #B91C1C); color: #fff; border-color: #FECACA; box-shadow: 0 5px 0 #7F1D1D; }
.qt-root .qt-answer.is-dim { opacity: .3; }
/* after an answer the wrong ones, red, leave in this question's way (--exit), one after another (--d) */
.qt-root .qt-answer.bbt-out { pointer-events: none; animation: var(--exit) .5s ease-in var(--d) forwards; }
.qt-root .qt-answer.bbt-out.is-picked { animation: qt-shake .4s ease-in-out, var(--exit) .5s ease-in var(--d) forwards; }
.qt-root .qt-wrongbox { background: rgba(60,12,18,.85); color: #FEE2E2; border: 1.5px solid rgba(248,113,113,.5); }
.qt-root .qt-wrongref { color: #FCA5A5; }
.qt-root .qt-pop-xp, .qt-root .qt-pop-lob { color: var(--g2); text-shadow: 0 2px 10px rgba(0,0,0,.7); }
.qt-root .qt-pop-time { color: #86EFAC; text-shadow: 0 2px 10px rgba(0,0,0,.7); }
.qt-root .qt-pop-combo { color: #FDBA74; text-shadow: 0 2px 10px rgba(0,0,0,.7); }
.qt-root .qt-pop-earned, .qt-root .qt-pop-power, .qt-root .qt-pop-shield { background: rgba(20,18,44,.92); color: var(--ink); border: 1.5px solid var(--line); box-shadow: 0 8px 24px rgba(0,0,0,.5); }
.qt-flash-good .qt-arcade, .qt-flash-bad .qt-arcade { animation: none; }
.qt-root.qt-flash-good::after, .qt-root.qt-flash-bad::after { content: ""; position: fixed; inset: 0; pointer-events: none; animation: bbt-flash .55s ease-out forwards; }
.qt-root.qt-flash-good::after { box-shadow: inset 0 0 90px rgba(74,222,128,.55); }
.qt-root.qt-flash-bad::after { box-shadow: inset 0 0 90px rgba(239,68,68,.55); }
@keyframes bbt-flash { from { opacity: 1; } to { opacity: 0; } }

/* the stage under the answers: the answers sit up top, every pop-up lands in the room left below them */
.qt-root .qt-stage { flex: 0 0 auto; justify-content: flex-start; }
.qt-root .qt-moments { position: relative; flex: 1 1 auto; min-height: 150px; max-height: none; }
.qt-root .qt-moments .qt-overlay { position: absolute; inset: 8px 0 8px; z-index: 2; overflow: visible; }
.qt-root .qt-moments .qt-mslot { z-index: 3; padding: 0 4px; top: 44px; }
.qt-root .qt-overlay .qt-mcenter { position: absolute; inset: 0; height: auto; display: flex; align-items: center; justify-content: center; }
.qt-root .qt-overlay .qt-sticker { height: 100%; max-height: 100%; width: auto; max-width: 92%; }
.qt-root .bbt-earncard { height: 100%; max-height: 100%; }
/* Louis, 2026-12-21: "the question text and buttons can be smaller to make the power ups and encouragements bigger" */
.qt-root .qt-ref { font-size: 11px; }
.qt-root .qt-stage .qt-qtext { font-size: clamp(16px, 1.1vh + 8px, 19px); line-height: 1.25; margin: 4px 4px 10px; }
.qt-root .qt-answers { gap: 9px; }
.qt-root .qt-answers .qt-answer { min-height: 44px; padding: 7px 10px; font-size: clamp(14px, .8vh + 8px, 16px); line-height: 1.2; border-radius: 14px; box-shadow: 0 4px 0 #9C7426, 0 6px 14px rgba(0,0,0,.3); }
.qt-root .qt-answers .qt-answer.is-right { box-shadow: 0 4px 0 #14532D, 0 0 24px rgba(74,222,128,.55); }
.qt-root .qt-answers .qt-answer.is-wrong { box-shadow: 0 4px 0 #7F1D1D; }
.qt-root .qt-answers .qt-answer.is-mine { border-color: #0056FD; box-shadow: 0 4px 0 #0040BE, 0 0 20px rgba(80,140,255,.6); }
/* short answers (two by two) leave room to breathe: spread out instead of packed at the top */
.qt-root .qt-stage.is-roomy { padding-top: 1.6vh; }
.qt-root .qt-stage.is-roomy .qt-qtext { font-size: clamp(16px, 2.3vh, 22px); margin: 1vh 4px 2.2vh; }
.qt-root .qt-stage.is-roomy .qt-answers { gap: clamp(9px, 1.6vh, 15px); }
.qt-root .qt-stage.is-roomy .qt-answer { min-height: clamp(44px, 7.6vh, 68px); font-size: clamp(14px, 2vh, 19px); }
.bbt-nottime { font-size: clamp(30px, 5.4vh, 50px); font-weight: 900; line-height: 1.05; text-align: center; color: #FCA5A5 !important; text-shadow: 0 3px 0 #5B1420, 0 8px 22px rgba(0,0,0,.5); animation: qt-rein .4s ease-out; }
.bbt-dock { position: relative; }
.bbt-why { position: absolute; inset: 0; z-index: 4; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 14px 20px; border-radius: inherit; text-align: center; font-size: clamp(15px, 2.2vh, 19px); font-weight: 800; line-height: 1.35; color: var(--ink); background: linear-gradient(180deg, #2A1530, #1A1230); animation: qt-rein .3s ease-out; }
.bbt-why em { font-style: normal; font-size: 13.5px; color: var(--g2); }
.bbt-wrongart { height: 100%; max-width: 92%; object-fit: contain; animation: qt-rein .4s ease-out; filter: drop-shadow(0 10px 22px rgba(0,0,0,.45)); }
.qt-root .qt-moments .qt-popmsg.qt-pop-lob { font-size: 52px; }

/* the dock: the XP bar and the power-ups, fixed at the bottom of the round */
.bbt-dock { flex-shrink: 0; width: 100%; max-width: 640px; margin: 0 auto; padding: 10px 10px 4px; border-radius: 22px 22px 18px 18px;
  background: linear-gradient(180deg, rgba(26,28,58,.94), rgba(16,17,40,.96)); border: 1.5px solid var(--line); box-shadow: 0 -10px 30px rgba(0,0,0,.4); }
.bbt-docklv { display: flex; justify-content: space-between; gap: 10px; font-size: 12px; font-weight: 900; letter-spacing: .06em; text-transform: uppercase; color: var(--g2); margin: 0 2px 6px; }
.bbt-docklv span:last-child { color: var(--ink); letter-spacing: 0; }
.bbt-dock .bbt-bar { height: 10px; }
.bbt-dock .bbt-bar.is-bump span { animation: qt-schimmer 2.6s linear infinite, bbt-bump .5s ease-out; }
@keyframes bbt-bump { 0% { filter: brightness(1.6); } 100% { filter: brightness(1); } }
.bbt-dock .qt-inventory { margin-top: 10px; display: flex; flex-wrap: wrap; justify-content: center; gap: 7px; }
.qt-root .bbt-dock .qt-inventory .qt-pc.has-art { flex: 1 1 0; min-width: 0; padding: 4px 2px; }
.qt-root .bbt-dock .qt-inventory .qt-pc.has-art .qt-pcart { width: 100%; height: 78px; }
.qt-root .bbt-dock .qt-inventory .qt-pccount { min-width: 24px; height: 24px; font-size: 13px; right: 2px; top: 2px; }
/* on a phone seven in a row are too small to read: four over three */
@media (max-width: 520px) and (min-height: 700px) { .qt-root .bbt-dock .qt-inventory .qt-pc.has-art { flex: 0 0 calc(25% - 6px); } .qt-root .bbt-dock .qt-inventory .qt-pc.has-art .qt-pcart { height: 62px; } }
@media (max-height: 699px) { .qt-root .bbt-dock .qt-inventory .qt-pc.has-art .qt-pcart { height: 46px; } }
.qt-root .bbt-dock .qt-pc { background: rgba(255,255,255,.05); border: 1.5px solid rgba(232,182,74,.22); box-shadow: 0 3px 0 rgba(0,0,0,.45); border-radius: 16px; min-height: 0; }
.qt-root .bbt-dock .qt-pc.is-held { border-color: rgba(232,182,74,.8); background: radial-gradient(circle at 50% 30%, rgba(232,182,74,.22), rgba(255,255,255,.04) 70%); }
.qt-root .bbt-dock .qt-pc.is-empty .qt-pcart { filter: grayscale(1) brightness(.7); opacity: .4; }
.qt-root .qt-pccount { background: linear-gradient(180deg, #FBE09A, #E3A93B); color: #2B1B05; border-color: #1A1B3A; }
.qt-root .qt-pccount.is-zero { background: #3A3B58; color: var(--mute); }
.qt-pc.bbt-got { animation: bbt-got .6s cubic-bezier(.3,1.6,.5,1); }
@keyframes bbt-got { 0% { transform: scale(1); } 40% { transform: scale(1.25); box-shadow: 0 0 24px rgba(255,214,120,.9); } 100% { transform: scale(1); } }
.bbt-fly { position: fixed; z-index: 75; translate: -50% -50%; max-width: none; pointer-events: none; object-fit: contain;
  filter: drop-shadow(0 0 20px rgba(255,214,120,.85)); animation: bbt-fly .75s cubic-bezier(.5,0,.75,.4) forwards; }
@keyframes bbt-fly { 0% { transform: translate(0,0) scale(1); opacity: 1; } 100% { transform: translate(var(--fx), var(--fy)) scale(.28); opacity: .9; } }
.bbt-gotnote { display: block; font-size: 12px; font-weight: 900; letter-spacing: .12em; text-transform: uppercase; color: var(--g2); text-align: center; margin-top: 4px; text-shadow: 0 1px 6px rgba(0,0,0,.8); }
.bbt-earncard { display: flex; flex-direction: column; align-items: center; height: 100%; }
.bbt-earncard img { flex: 1; min-height: 0; width: auto; max-width: 92%; object-fit: contain; filter: drop-shadow(0 0 26px rgba(255,214,120,.8)); animation: qt-sticker-big 1.6s cubic-bezier(.3,1.4,.5,1) forwards; }
.bbt-earncard p { font-weight: 900; color: #FFF6DF; text-shadow: 0 2px 8px rgba(0,0,0,.9); font-size: 15px; max-width: 30ch; text-align: center; animation: qt-rein .4s ease-out; }

/* ---------- a live room: the players in the dock ---------- */
.bbt-livedock { display: flex; justify-content: center; gap: 8px; padding: 9px 10px 7px; }
.bbt-liveplayer { flex: 1 1 0; min-width: 0; max-width: 130px; display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 14px; font-weight: 900; color: var(--g2); }
.bbt-liveplayer b { margin-top: 5px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--ink); }
.bbt-liveplayer em { font-style: normal; font-size: 11.5px; font-weight: 800; color: var(--mute); white-space: nowrap; }
.bbt-liveplayer.is-locked em { color: var(--g2); }
.bbt-liveplayer.is-right em { color: #86EFAC; font-size: 15px; }
.bbt-liveplayer.is-wrong em { color: #FCA5A5; font-size: 15px; }
.qt-root .bbt-livestage { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-align: center; }
.qt-root .qt-moments:has(.bbt-livepraise) { min-height: 210px; }
.bbt-livepraise { flex: 1 1 0; min-height: 0; width: 100%; object-fit: contain; animation: qt-rein .5s cubic-bezier(.3,1.5,.5,1); filter: drop-shadow(0 10px 22px rgba(0,0,0,.45)); }
.bbt-livewhy { font-size: 13px; line-height: 1.3; color: var(--mute) !important; }
.bbt-livewhy b { color: var(--g2); white-space: nowrap; }
.bbt-liverow { display: flex; align-items: center; justify-content: center; gap: 6px; }
.bbt-livedock .bbt-liveplayer > div { min-width: 0; max-width: 100%; display: flex; flex-direction: column; align-items: center; }
.bbt-livedock.is-few .bbt-liveplayer { max-width: 220px; flex-direction: row; justify-content: center; gap: 12px; }
.bbt-livedock.is-few .bbt-liveplayer > div { align-items: flex-start; }
.bbt-livedock.is-few .bbt-liveplayer b { margin-top: 0; }
.bbt-liveoutcome { font-size: 19px; line-height: 1.2; font-weight: 900; color: #FFF6DF !important; }
.qt-root .bbt-livestage .bbt-small { margin-top: 0; }
.bbt-livelink { pointer-events: auto; padding: 6px 12px; font-weight: 800; color: var(--g2); text-decoration: underline; }

/* ---------- painted boards: the number, tick or photo sits on the painted stone ---------- */
.has-art .bbt-stop { display: block; }
.has-art .bbt-node { width: 100%; height: auto; aspect-ratio: 4 / 3; border-radius: 50%; }
.has-art .bbt-node.is-locked { background: none; border: 0; box-shadow: none; color: rgba(92,62,20,.75); font-size: 24px; }
.has-art .bbt-node.is-done { background: radial-gradient(ellipse at 45% 35%, #FFF2C2, #EDC15A 60%, #C08A2A); border: 0; box-shadow: none; transform: scale(.88); font-size: 28px; }
.has-art .bbt-node.is-here { width: 80%; height: auto; aspect-ratio: 1; margin: 0 auto; display: flex; }
.has-art .bbt-node.is-here .qt-photo { width: 100% !important; height: 100% !important; }
.has-art .bbt-nodename { position: absolute; top: 100%; left: 50%; transform: translateX(-50%); margin-top: 3px; background: rgba(20,14,30,.84); }

.has-art .is-here + .bbt-nodename { background: linear-gradient(180deg, #FBE09A, #E3A93B); }
.has-art .bbt-worldtag { bottom: .7%; padding: 4px 12px 5px; font-size: 14px; }
.has-art .bbt-worldtag span { display: none; }
.bbt-progline span:last-child { white-space: nowrap; }

/* ---------- Screen 5: results ---------- */
.bbt-score { text-align: center; font-size: 22px; font-weight: 900; color: var(--g2) !important; margin: -4px 0; }
.bbt-score b { font-size: 44px; line-height: 1; color: #FFF6DF; }
.bbt-results { display: flex; flex-direction: column; gap: 14px; width: 100%; max-width: 560px; margin: auto; padding: 8px 0 24px; }
.bbt-restitle { text-align: center; font-family: Georgia, serif; font-size: 36px; font-weight: 900; color: var(--g2); text-shadow: 0 2px 0 #5A3A0C, 0 0 30px rgba(232,182,74,.45); }
.bbt-ressub { text-align: center; font-size: 14px; font-weight: 800; color: var(--mute); margin-top: -8px; letter-spacing: .06em; text-transform: uppercase; }
.bbt-resgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.bbt-rescell { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 12px 4px; border-radius: 18px; background: var(--panel); border: 1.5px solid var(--line); animation: qt-rein .4s ease-out both; }
.bbt-rescell b { font-size: 24px; font-weight: 900; color: #FFF6DF; line-height: 1.1; }
.bbt-rescell.is-good b { color: #86EFAC; }
.bbt-rescell.is-bad b { color: #FCA5A5; }
.bbt-rescell.is-gold b { color: var(--g2); }
.bbt-rescell span { font-size: 11.5px; font-weight: 800; color: var(--mute); text-align: center; }
.bbt-rescard { padding: 14px 16px; border-radius: 20px; background: var(--panel); border: 1.5px solid var(--line); }
.bbt-resach { display: flex; gap: 10px; overflow-x: auto; padding-top: 8px; }
.bbt-resach > div { flex: 0 0 auto; width: 110px; display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center; font-size: 12.5px; font-weight: 900; animation: qt-rein .5s cubic-bezier(.3,1.5,.5,1) both; }
.bbt-resach img { width: 100px; height: 70px; object-fit: contain; filter: drop-shadow(0 4px 10px rgba(0,0,0,.4)); }
.bbt-missed { margin-top: 8px; display: flex; flex-direction: column; gap: 8px; }
.bbt-missed p { font-size: 13.5px; line-height: 1.4; font-weight: 700; }
.bbt-missed b { color: var(--g2); }
.bbt-btns { display: flex; flex-direction: column; gap: 10px; }
.bbt-btnrow { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.bbt-btn { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 15px 10px; border-radius: 18px; font-weight: 900; font-size: 16px; color: var(--ink); background: rgba(255,255,255,.06); border: 1.5px solid var(--line); box-shadow: 0 4px 0 rgba(0,0,0,.45); }
.bbt-btn:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 1px 0 rgba(0,0,0,.45); }
.bbt-btn.is-gold { font-size: 20px; padding: 18px; color: #2B1B05; background: linear-gradient(180deg, #FBE09A, #E3A93B); border-color: #FFF1C4; box-shadow: 0 5px 0 #8F6420, 0 10px 26px rgba(232,182,74,.35); }
.bbt-btn:disabled { opacity: .6; }
.qt-root .qt-stars .qt-star { color: rgba(255,255,255,.18); }
.qt-root .qt-stars .qt-star.is-on { color: #F7D98C; text-shadow: 0 0 22px rgba(232,182,74,.9); }
.qt-root .qt-challenge { border-radius: 20px; }

/* chapter + study tiles in the game's colours */
.qt-root .qt-tabs { background: rgba(255,255,255,.06); }
.qt-root .qt-tabs button { color: var(--mute); }
.qt-root .qt-tabs button.is-on { background: var(--g); color: #2B1B05; }
.qt-root .qt-select, .qt-root .qt-chapters button, .qt-root .qt-study, .qt-root .qt-day { background: rgba(255,255,255,.05); color: var(--ink); border: 1.5px solid rgba(232,182,74,.2); box-shadow: 0 3px 0 rgba(0,0,0,.4); }
.qt-root .qt-select option { background: #1A1B3A; color: var(--ink); }
.qt-root .qt-chapters button.is-done { background: rgba(232,182,74,.14); border-color: rgba(232,182,74,.6); }
.qt-root .qt-chapters button.is-on { background: var(--g); border-color: var(--g2); color: #2B1B05; }
.qt-root .qt-chdots i { background: rgba(255,255,255,.18); }
.qt-root .qt-chdots i.is-e, .qt-root .qt-key.is-e { background: var(--g); }
.qt-root .qt-chdots i.is-m, .qt-root .qt-key.is-m { background: #E07A4A; }
.qt-root .qt-chapters button.is-on .qt-chdots i.is-e, .qt-root .qt-chapters button.is-on .qt-chdots i.is-m { background: #2B1B05; }
.qt-root .qt-lvbtn.is-beginner { background: linear-gradient(180deg, #FBE09A, #E3A93B); color: #2B1B05; box-shadow: 0 5px 0 #8F6420; }
.qt-root .qt-lvbtn.is-medium { background: linear-gradient(180deg, #E8865A, #B4502A); color: #FFF6DF; box-shadow: 0 5px 0 #6E2C12; }
.qt-root .qt-lvbtn .qt-stars-inline { color: rgba(0,0,0,.25); }
.qt-root .qt-lvbtn .qt-stars-inline .is-on { color: #fff; text-shadow: 0 0 6px rgba(255,255,255,.8); }
.qt-root .qt-studytitle, .qt-root .qt-daytitle, .qt-root .qt-book { color: var(--ink); }
.qt-root .qt-studyicon { background: rgba(232,182,74,.12); }
.qt-root .qt-error { color: #FCA5A5; }

/* reduced motion, by the phone or by the game's own switch */
.bbt-calm *, .bbt-calm *::before, .bbt-calm *::after { animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; }
@media (prefers-reduced-motion: reduce) { .qt-root *, .qt-root *::before, .qt-root *::after { animation-iteration-count: 1 !important; } }
`;

/**
 * The new look for the trivia screens that are not a round: a challenge's
 * page and leaderboard, the multiplayer lobby, setup, results, invites
 * (Louis, 2026-12-21: every trivia game uses the new mode). It comes last in
 * CLUE_CSS (ClueParts.tsx) and turns the old library and parchment into
 * midnight and gold. !important only where the old sheet or an inline colour
 * has to give way.
 */
export const CLUE_SKIN = `
.bb-clue-room .bb-clue-btn-big { white-space: normal; line-height: 1.15; padding-top: 8px; padding-bottom: 8px; }
.bb-clue-room { --g2:#F7D98C; color:#F7EBD0; background:#0A0E22; }
.bb-clue-room::before { background:
  radial-gradient(120% 60% at 50% -8%, rgba(232,182,74,.20), transparent 60%), radial-gradient(90% 50% at 50% 112%, rgba(150,80,30,.30), transparent 62%),
  linear-gradient(180deg, #0C1128 0%, #130F26 55%, #070918 100%) !important; }
.bb-clue-parchment { padding:20px 18px; border:1.5px solid rgba(232,182,74,.35); border-image:none; border-radius:26px; background:linear-gradient(180deg, #1D1F3E, #121330); filter:none; box-shadow:0 16px 40px rgba(0,0,0,.45); }
html .bb-clue-parchment, html .bb-clue-parchment :is(p,li,h2,h3,b,label), html[data-bb-cover] .bb-clue-parchment, html[data-bb-cover] .bb-clue-parchment :is(p,li,h2,h3,span:not(.bb-clue-pts):not(.bb-clue-note-tag):not(.bb-clue-pointsbadge):not(.bb-clue-logo-pill)) { color:#F7EBD0 !important; }
html .bb-clue-parchment .bb-clue-title, html .bb-clue-parchment .bb-clue-code, html .bb-clue-parchment .bb-clue-setup-step, html .bb-clue-parchment .bb-clue-vs-side em { color:#F7D98C !important; }
.bb-clue-parchment :is([style*="255, 255, 255"], [style*="255,255,255"]) { background:rgba(255,255,255,.06) !important; }
.bb-clue-parchment [style*="246, 231, 193"], .bb-clue-parchment [style*="#f6e7c1"] { background:rgba(232,182,74,.20) !important; box-shadow:inset 0 0 0 1.5px rgba(232,182,74,.55); }
.bb-clue-parchment [style*="228, 242, 223"], .bb-clue-parchment [style*="233, 241, 220"] { background:rgba(74,222,128,.16) !important; color:#BBF7D0 !important; }
.bb-clue-parchment .bb-clue-vs-mid { color:#E8B64A; text-shadow:0 2px 0 #5A3A0C; }
.bb-clue-btn { border:1.5px solid rgba(232,182,74,.35); border-image:none; border-radius:18px; color:#F7EBD0; font-family:inherit; background:rgba(255,255,255,.06); filter:none; box-shadow:0 4px 0 rgba(0,0,0,.45); }
.bb-clue-btn.bb-clue-btn-green { border:1.5px solid #FFF1C4; border-image:none; color:#2B1B05 !important; text-shadow:none; background:linear-gradient(180deg, #FBE09A, #E3A93B); box-shadow:0 5px 0 #8F6420, 0 10px 24px rgba(232,182,74,.3); }
.bb-clue-btn:active { transform:translateY(3px); box-shadow:0 1px 0 rgba(0,0,0,.45); }
.bb-clue-link { color:#F7D98C !important; }
.bb-clue-ref { background:rgba(232,182,74,.16); color:#F7D98C !important; }
.bb-clue-logo-pill, .bb-clue-logo-badge, .bb-clue-note-tag { background:rgba(232,182,74,.16) !important; color:#F7D98C !important; box-shadow:0 0 0 1.5px rgba(232,182,74,.5); }
.bb-clue-banner { background:none; filter:none; aspect-ratio:auto; padding:6px 0 4px; }
.bb-clue-banner h1 { color:#F7D98C; }
.bb-clue-pointsbadge { background:rgba(232,182,74,.14) !important; border-radius:18px; color:#F7D98C !important; }
.bb-clue-input, .bb-clue-parchment input { background:rgba(255,255,255,.07) !important; color:#F7EBD0 !important; box-shadow:inset 0 0 0 1.5px rgba(232,182,74,.4) !important; }
.bb-clue-input option { background:#1A1B3A; color:#F7EBD0; }
.bb-clue-tabs { background:rgba(255,255,255,.06); box-shadow:0 0 0 1.5px rgba(232,182,74,.35); }
.bb-clue-tabs button { color:#B9AE95; }
.bb-clue-tabs button.is-on, .bb-clue-chapters button.is-on { background:linear-gradient(180deg, #FBE09A, #E3A93B); color:#2B1B05 !important; }
.bb-clue-chapters button:not(.is-on) { background:rgba(255,255,255,.06); color:#F7EBD0 !important; box-shadow:inset 0 0 0 1.5px rgba(232,182,74,.3); }
.bb-clue-setup-summary, .bb-clue-note { background:rgba(255,255,255,.05); border-color:rgba(232,182,74,.35); box-shadow:inset 0 0 0 1.5px rgba(232,182,74,.25); }
.bb-clue-sheet, html[data-bb-cover] .bb-clue-sheet { background:linear-gradient(180deg, #1D1F3E, #121330); }
html .bb-clue-sheet, html .bb-clue-sheet :is(p,h3), html[data-bb-cover] .bb-clue-sheet, html[data-bb-cover] .bb-clue-sheet :is(p,h3) { color:#F7EBD0 !important; }
.bb-clue-x { background:rgba(255,255,255,.10); color:#F7EBD0; }
.bb-clue-review { border-color:rgba(232,182,74,.3); }
.bb-clue-stars span:not(.is-on) { color:rgba(255,255,255,.18) !important; }
`;
