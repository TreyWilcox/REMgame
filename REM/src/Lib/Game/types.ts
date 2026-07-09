export type Rarity = "common" | "rare" | "surreal" | "mythic";

export interface WakingMod {
  sleepBonus?: number; // added to nightly sleep readiness
  extraSlot?: boolean; // +1 day action slot
  battleHp?: number; // + max lucidity in nightmares
  dmgBonus?: number; // + damage in nightmares
  abilityLuck?: number; // + chance of ability drops in dreams
}

export interface Ability {
  id: string;
  name: string;
  rarity: Rarity;
  dreamDesc: string; // what it does in dreams (combat)
  wakeDesc: string; // what it does in the real world
  cooldown: number; // turns
  combat: {
    dmg?: [number, number];
    heal?: [number, number];
    shield?: number;
    stun?: boolean;
    selfDmg?: number;
  };
  waking: WakingMod;
}

export interface DayAction {
  id: string;
  name: string;
  desc: string;
  sleepDelta: number;
  tag: string; // seeds dream flavor
  emoji: string;
}

export interface DreamChoice {
  label: string;
  outcome: DreamOutcome;
}

export type DreamOutcome =
  | { type: "ability"; abilityId: string; text: string }
  | { type: "lucidity"; amount: number; text: string }
  | { type: "sleep"; amount: number; text: string }
  | { type: "nothing"; text: string };

export interface DreamScene {
  text: string;
  choices: DreamChoice[];
}

export interface Nightmare {
  name: string;
  epithet: string;
  hp: number;
  maxHp: number;
  minAtk: number;
  maxAtk: number;
  moves: string[];
}

export interface BattleState {
  nightmare: Nightmare;
  playerHp: number;
  playerMax: number;
  shield: number;
  cooldowns: Record<string, number>;
  bossStunned: boolean;
  log: string[];
  over: null | "won" | "lost";
}

export type Phase = "day" | "dream" | "battle" | "wake";

export interface NightReport {
  quality: number;
  weirdness: number;
  gainedAbilities: string[];
  nightmareResult: null | "won" | "lost" | "avoided";
  streakBefore: number;
  streakAfter: number;
}

export interface GameState {
  day: number;
  phase: Phase;
  streak: number; // consecutive good-sleep nights
  sleepReadiness: number; // built during the day
  slotsUsed: string[]; // day action ids chosen today
  abilities: string[]; // owned ability ids
  weirdness: number; // 1..5, set at sleep time
  dreamSeed: number;
  scenes: DreamScene[];
  sceneIndex: number;
  sceneResolved: string | null; // outcome text after choosing
  pendingNightmare: Nightmare | null;
  battle: BattleState | null;
  report: NightReport | null;
  dreamTags: string[];
}

export const WEIRDNESS_TIERS = [
  "Mundane",
  "Lucid",
  "Surreal",
  "Feverish",
  "Transcendent",
] as const;
