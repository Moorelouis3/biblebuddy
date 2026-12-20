/**
 * The eleven worlds of the Bible Trivia journey (Louis, 2026-12-20: "an
 * immersive, full-screen game world ... the artwork itself must be the game
 * world"). One entry per board of docs/trivia-art/BOARDS.md: 6 books each,
 * Genesis at the bottom of world 1, Revelation at the top of world 11.
 *
 * Everything the map needs about a world lives here, so the painted boards
 * drop in without touching the map:
 *  - art: switched on per board in BOARD_ART (quickStudy.ts) once
 *    public/games/trivia/boards/board-NN.webp is in;
 *  - stones: where the 6 painted stones sit, % x / % y from the bottom stone
 *    (BOARD_STONES, measured from each painting; DEFAULT_STONES until then);
 *  - sky / ground / path / effect: the stand-in painting drawn in CSS while a
 *    board has no picture, in the colours of the scene the brief asks for.
 */
import type { MessageKey } from "@/lib/i18n/messages/en";
import { BOARD_COUNT, BOARD_STONES_PER, JOURNEY_LEVELS, boardArt, stonesFor } from "./quickStudy";

/** A light layer over the world: sun haze, night stars, drifting mist, light rays, water shimmer. */
export type WorldEffect = "sun" | "stars" | "mist" | "rays" | "water";

export type World = {
  board: number;
  nameKey: MessageKey;
  /** Stand-in painting: sky top, horizon, ground. */
  sky: [string, string, string];
  /** The far hills and the near ground. */
  hills: [string, string];
  path: string;
  effect: WorldEffect;
};

export const WORLDS: World[] = [
  { board: 1, nameKey: "games.bbt.world.1", sky: ["#F7D9A0", "#EFC27C", "#9DBA6A"], hills: ["#C9A060", "#7FA05A"], path: "#FBEBC8", effect: "sun" },
  { board: 2, nameKey: "games.bbt.world.2", sky: ["#F5C38A", "#E39A5C", "#B9773F"], hills: ["#A8653A", "#8C5230"], path: "#F7DDB0", effect: "sun" },
  { board: 3, nameKey: "games.bbt.world.3", sky: ["#BEE6E3", "#F0D9A2", "#D6B26E"], hills: ["#5E9C7C", "#C49A55"], path: "#FAEBC6", effect: "water" },
  { board: 4, nameKey: "games.bbt.world.4", sky: ["#F4A86E", "#D98A6A", "#8E8A5A"], hills: ["#7C6E4E", "#6B7A48"], path: "#F3DDB4", effect: "sun" },
  { board: 5, nameKey: "games.bbt.world.5", sky: ["#F6B9A0", "#C9705A", "#8B4A38"], hills: ["#8A3E2C", "#6E3A2A"], path: "#EBCDA6", effect: "mist" },
  { board: 6, nameKey: "games.bbt.world.6", sky: ["#BFE3F2", "#6FB4D6", "#D9C08E"], hills: ["#3E86B0", "#C2A06A"], path: "#F6E6C2", effect: "water" },
  { board: 7, nameKey: "games.bbt.world.7", sky: ["#0B1433", "#1E2A5A", "#3A3A5E"], hills: ["#262B4E", "#33385A"], path: "#C9C0A2", effect: "stars" },
  { board: 8, nameKey: "games.bbt.world.8", sky: ["#CDEBD8", "#9ACFAE", "#6FA36E"], hills: ["#4E8A6A", "#5C8E4C"], path: "#EFE3C0", effect: "water" },
  { board: 9, nameKey: "games.bbt.world.9", sky: ["#BCD9F0", "#7DB1D9", "#7C9E6A"], hills: ["#4F7FA8", "#6B8E58"], path: "#F1E4C4", effect: "mist" },
  { board: 10, nameKey: "games.bbt.world.10", sky: ["#E9D6B4", "#C7AE86", "#8E8070"], hills: ["#6E6A5E", "#7E745E"], path: "#E2D6BC", effect: "sun" },
  { board: 11, nameKey: "games.bbt.world.11", sky: ["#FFE7A8", "#F3C35E", "#C98E3A"], hills: ["#D7A548", "#B07A30"], path: "#FFF1CC", effect: "rays" },
];

export const worldFor = (board: number): World => WORLDS[Math.min(WORLDS.length, Math.max(1, board)) - 1];

/** A world's painting (null until it is in) and its 6 stones. */
export const worldArt = (board: number) => boardArt(board);
export const worldStones = (board: number) => stonesFor(board);

/** The levels (books) of a world, bottom first. */
export const worldLevels = (board: number) =>
  Array.from({ length: BOARD_STONES_PER }, (_, k) => (board - 1) * BOARD_STONES_PER + k + 1).filter((l) => l <= JOURNEY_LEVELS);

export const WORLD_COUNT = BOARD_COUNT;
