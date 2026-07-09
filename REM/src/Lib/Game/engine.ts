import { Rng } from "./rng";
import {
  ABILITIES, ABILITY_MAP, CHOICE_VERBS, DAY_ACTIONS, ENTITIES,
  NIGHTMARE_MOVES, NIGHTMARE_NOUN, NIGHTMARE_PREFIX, PHENOMENA, SETTINGS, TAG_FLAVOR,
} from "./content";
import type {
  Ability, BattleState, DreamChoice, DreamScene, GameState, Nightmare, WakingMod,
} from "./types";

export const BASE_SLOTS = 3;

export function newGame(): GameState {
  return {
    day: 1,
    phase: "day",
    streak: 0,
    sleepReadiness: 50,
    slotsUsed: [],
    abilities: [],
    weirdness: 1,
    dreamSeed: 0,
    scenes: [],
    sceneIndex: 0,
    sceneResolved: null,
    pendingNightmare: null,
    battle: null,
    report: null,
    dreamTags: [],
  };
}

export function wakingMods(state: GameState): Required<WakingMod> {
  const mods: Required<WakingMod> = {
    sleepBonus: 0, extraSlot: false, battleHp: 0, dmgBonus: 0, abilityLuck: 0,
  };
  for (const id of state.abilities) {
    const w = ABILITY_MAP[id]?.waking;
    if (!w) continue;
    mods.sleepBonus += w.sleepBonus ?? 0;
    mods.extraSlot = mods.extraSlot || !!w.extraSlot;
    mods.battleHp += w.battleHp ?? 0;
    mods.dmgBonus += w.dmgBonus ?? 0;
    mods.abilityLuck += w.abilityLuck ?? 0;
  }
  return mods;
}

export function maxSlots(state: GameState) {
  return BASE_SLOTS + (wakingMods(state).extraSlot ? 1 : 0);
}

export function chooseDayAction(state: GameState, actionId: string): GameState {
  if (state.slotsUsed.length >= maxSlots(state) || state.slotsUsed.includes(actionId)) return state;
  const action = DAY_ACTIONS.find((a) => a.id === actionId);
  if (!action) return state;
  return {
    ...state,
    slotsUsed: [...state.slotsUsed, actionId],
    sleepReadiness: clamp(state.sleepReadiness + action.sleepDelta, 0, 100),
    dreamTags: [...state.dreamTags, action.tag],
  };
}

function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, n));
}

function poolUpTo<T>(pools: T[][], tier: number): T[] {
  // Weight toward current tier but allow one tier below
  const idx = tier - 1;
  return [...(pools[Math.max(0, idx - 1)] ?? []), ...(pools[idx] ?? []), ...(pools[idx] ?? [])];
}

function rollOutcome(rng: Rng, state: GameState, luck: number): DreamChoice["outcome"] {
  const owned = new Set(state.abilities);
  const available = ABILITIES.filter((a) => !owned.has(a.id));
  const abilityChance = (0.28 + state.weirdness * 0.06 + luck) * (available.length > 0 ? 1 : 0);
  const r = rng.float();
  if (r < abilityChance && available.length > 0) {
    const rarityRoll = rng.float() + state.weirdness * 0.08;
    const wanted: Ability["rarity"] =
      rarityRoll > 1.15 ? "mythic" : rarityRoll > 0.9 ? "surreal" : rarityRoll > 0.6 ? "rare" : "common";
    const tierPool = available.filter((a) => a.rarity === wanted);
    const pick = rng.pick(tierPool.length > 0 ? tierPool : available);
    return { type: "ability", abilityId: pick.id, text: `Something settles into your hands: ${pick.name}.` };
  }
  if (r < abilityChance + 0.25) {
    const amt = rng.int(4, 8 + state.weirdness * 2);
    return { type: "lucidity", amount: amt, text: `A warmth spreads through you. +${amt} lucidity for tonight.` };
  }
  if (r < abilityChance + 0.45) {
    const amt = rng.int(3, 7);
    return { type: "sleep", amount: amt, text: `Tomorrow feels a little softer already. +${amt} sleep readiness.` };
  }
  return {
    type: "nothing",
    text: rng.pick([
      "It nods, satisfied, and dissolves into the wallpaper.",
      "Nothing happens, in a way that feels significant.",
      "The dream files this away for later. You feel observed, kindly.",
      "A distant applause. You bow, unsure why.",
    ]),
  };
}

function generateScene(rng: Rng, state: GameState, tagFlavor: string | null): DreamScene {
  const setting = rng.pick(poolUpTo(SETTINGS, state.weirdness));
  const entity = rng.pick(poolUpTo(ENTITIES, state.weirdness));
  const phenomenon = rng.pick(poolUpTo(PHENOMENA, state.weirdness));
  const luck = wakingMods(state).abilityLuck;
  const verbs = rng.shuffle(CHOICE_VERBS).slice(0, 3);
  const choices: DreamChoice[] = verbs.map((label) => ({
    label,
    outcome: rollOutcome(rng, state, luck),
  }));
  const flavor = tagFlavor ? ` ${tagFlavor}` : "";
  return {
    text: `You find yourself ${setting}.${flavor} ${entity} ${phenomenon}.`,
    choices,
  };
}

function generateNightmare(rng: Rng, weirdness: number): Nightmare {
  const hp = 34 + weirdness * 16 + rng.int(0, 10);
  return {
    name: `${rng.pick(NIGHTMARE_PREFIX)} ${rng.pick(NIGHTMARE_NOUN)}`,
    epithet: rng.pick([
      "It has been waiting since you were small.",
      "It knows your schedule better than you do.",
      "It is very sorry about all of this, and will do it anyway.",
      "It smells like the inside of an old backpack.",
    ]),
    hp, maxHp: hp,
    minAtk: 4 + weirdness * 2,
    maxAtk: 7 + weirdness * 3,
    moves: rng.shuffle(NIGHTMARE_MOVES).slice(0, 4),
  };
}

export function goToSleep(state: GameState): GameState {
  const seed = (state.day * 7919 + state.sleepReadiness * 131 + state.streak * 17) >>> 0;
  const rng = new Rng(seed);
  const mods = wakingMods(state);
  const quality = clamp(state.sleepReadiness + mods.sleepBonus + rng.int(-8, 8), 0, 100);
  const goodNight = quality >= 55;
  const streak = goodNight ? state.streak + 1 : 0;
  const cheeseBonus = state.dreamTags.filter((t) => t === "cheese").length;
  const weirdness = clamp(1 + Math.floor(streak / 2) + cheeseBonus + (quality >= 85 ? 1 : 0), 1, 5);

  const working: GameState = { ...state, weirdness, streak };
  const sceneCount = 2 + (weirdness >= 3 ? 1 : 0);
  const tags = rng.shuffle(state.dreamTags);
  const scenes: DreamScene[] = [];
  for (let i = 0; i < sceneCount; i++) {
    const tag = tags[i];
    scenes.push(generateScene(rng, working, tag ? (TAG_FLAVOR[tag] ?? null) : null));
  }

  const nightmareChance = 0.15 + weirdness * 0.11;
  const pendingNightmare = rng.chance(nightmareChance) ? generateNightmare(rng, weirdness) : null;

  return {
    ...working,
    phase: "dream",
    dreamSeed: seed,
    scenes,
    sceneIndex: 0,
    sceneResolved: null,
    pendingNightmare,
    battle: null,
    report: {
      quality,
      weirdness,
      gainedAbilities: [],
      nightmareResult: pendingNightmare ? null : "avoided",
      streakBefore: state.streak,
      streakAfter: streak,
    },
  };
}

// tonightLucidityBonus is tracked via report? Keep simple: store in sleepReadiness carry.
let _luBonusKey = "__luBonus";
export function resolveChoice(state: GameState, choiceIdx: number): GameState {
  const scene = state.scenes[state.sceneIndex];
  if (!scene || state.sceneResolved !== null) return state;
  const outcome = scene.choices[choiceIdx]?.outcome;
  if (!outcome) return state;
  let next: GameState = { ...state, sceneResolved: outcome.text };
  if (outcome.type === "ability" && !next.abilities.includes(outcome.abilityId)) {
    next = {
      ...next,
      abilities: [...next.abilities, outcome.abilityId],
      report: next.report
        ? { ...next.report, gainedAbilities: [...next.report.gainedAbilities, outcome.abilityId] }
        : next.report,
    };
  } else if (outcome.type === "lucidity") {
    next = { ...next, [_luBonusKey]: ((next as any)[_luBonusKey] ?? 0) + outcome.amount } as GameState;
  } else if (outcome.type === "sleep") {
    next = { ...next, sleepReadiness: clamp(next.sleepReadiness + outcome.amount, 0, 100) };
  }
  return next;
}

export function nextScene(state: GameState): GameState {
  if (state.sceneResolved === null) return state;
  const nextIndex = state.sceneIndex + 1;
  if (nextIndex < state.scenes.length) {
    return { ...state, sceneIndex: nextIndex, sceneResolved: null };
  }
  // End of scenes: nightmare or wake
  if (state.pendingNightmare) {
    return startBattle(state);
  }
  return finishNight(state, "avoided");
}

function startBattle(state: GameState): GameState {
  const mods = wakingMods(state);
  const luBonus = ((state as any)[_luBonusKey] as number | undefined) ?? 0;
  const playerMax = 45 + mods.battleHp + luBonus + Math.floor(state.streak * 2);
  const battle: BattleState = {
    nightmare: state.pendingNightmare!,
    playerHp: playerMax,
    playerMax,
    shield: 0,
    cooldowns: {},
    bossStunned: false,
    log: [`${state.pendingNightmare!.name} congeals out of the dream. ${state.pendingNightmare!.epithet}`],
    over: null,
  };
  return { ...state, phase: "battle", battle };
}

export type BattleAction = { kind: "ability"; id: string } | { kind: "focus" } | { kind: "breathe" };

export function battleTurn(state: GameState, action: BattleAction): GameState {
  const b = state.battle;
  if (!b || b.over) return state;
  const rng = new Rng((state.dreamSeed + b.playerHp * 31 + b.nightmare.hp * 7) >>> 0);
  const mods = wakingMods(state);
  const log: string[] = [];
  let { playerHp, shield } = b;
  let bossHp = b.nightmare.hp;
  let bossStunned = false;
  const cooldowns = { ...b.cooldowns };
  // tick cooldowns
  for (const k of Object.keys(cooldowns)) {
    cooldowns[k] = Math.max(0, cooldowns[k] - 1);
    if (cooldowns[k] === 0) delete cooldowns[k];
  }

  if (action.kind === "focus") {
    const dmg = rng.int(5, 9) + mods.dmgBonus;
    bossHp -= dmg;
    log.push(`You focus. The dream sharpens around your intent — ${dmg} damage.`);
  } else if (action.kind === "breathe") {
    const heal = rng.int(7, 11);
    playerHp = Math.min(b.playerMax, playerHp + heal);
    log.push(`You breathe like the ocean does. +${heal} lucidity.`);
  } else {
    const ability = ABILITY_MAP[action.id];
    if (!ability || (b.cooldowns[action.id] ?? 0) > 0) return state;
    const c = ability.combat;
    if (c.dmg) {
      const dmg = rng.int(c.dmg[0], c.dmg[1]) + mods.dmgBonus;
      bossHp -= dmg;
      log.push(`${ability.name}: ${dmg} damage.`);
    }
    if (c.heal) {
      const heal = rng.int(c.heal[0], c.heal[1]);
      playerHp = Math.min(b.playerMax, playerHp + heal);
      log.push(`${ability.name}: +${heal} lucidity.`);
    }
    if (c.shield) {
      shield += c.shield;
      log.push(`${ability.name}: +${c.shield} shield.`);
    }
    if (c.stun) {
      bossStunned = true;
      log.push(`${ability.name}: you swallow the nightmare's next turn. It tastes like Sunday.`);
    }
    if (c.selfDmg) {
      playerHp -= c.selfDmg;
      log.push(`The discharge stings you for ${c.selfDmg}.`);
    }
    if (ability.cooldown > 0 && ability.cooldown < 99) cooldowns[action.id] = ability.cooldown + 1;
  }

  if (bossHp <= 0) {
    const battle: BattleState = { ...b, nightmare: { ...b.nightmare, hp: 0 }, playerHp, shield, cooldowns, log: [...b.log, ...log, `${b.nightmare.name} unravels into ribbons of ordinary dark. You did that.`], over: "won" };
    return { ...state, battle };
  }

  // Boss turn
  if (b.bossStunned) {
    log.push(`${b.nightmare.name} opens its mouth — and nothing comes out. It looks betrayed.`);
  } else {
    const atk = rng.int(b.nightmare.minAtk, b.nightmare.maxAtk);
    const absorbed = Math.min(shield, atk);
    shield -= absorbed;
    const through = atk - absorbed;
    playerHp -= through;
    log.push(`${b.nightmare.name} ${rng.pick(b.nightmare.moves)} — ${through} damage${absorbed > 0 ? ` (${absorbed} blocked)` : ""}.`);
  }

  const over = playerHp <= 0 ? "lost" : null;
  if (over === "lost") log.push("Your lucidity gutters out. The dream closes over you like water.");

  const battle: BattleState = {
    ...b,
    nightmare: { ...b.nightmare, hp: bossHp },
    playerHp: Math.max(0, playerHp),
    shield,
    cooldowns,
    bossStunned,
    log: [...b.log, ...log].slice(-12),
    over,
  };
  return { ...state, battle };
}

export function endBattle(state: GameState): GameState {
  const result = state.battle?.over;
  if (!result) return state;
  let next = state;
  if (result === "won") {
    // Guaranteed reward for beating a nightmare
    const owned = new Set(state.abilities);
    const available = ABILITIES.filter((a) => !owned.has(a.id));
    if (available.length > 0) {
      const rng = new Rng((state.dreamSeed + 999) >>> 0);
      const best = available.sort((a, b) => rarityRank(b.rarity) - rarityRank(a.rarity));
      const topSlice = best.slice(0, Math.max(2, Math.ceil(best.length / 3)));
      const reward = rng.pick(topSlice);
      next = {
        ...next,
        abilities: [...next.abilities, reward.id],
        report: next.report
          ? { ...next.report, gainedAbilities: [...next.report.gainedAbilities, reward.id] }
          : next.report,
      };
    }
  }
  return finishNight(next, result);
}

function rarityRank(r: Ability["rarity"]) {
  return r === "mythic" ? 3 : r === "surreal" ? 2 : r === "rare" ? 1 : 0;
}

function finishNight(state: GameState, nightmareResult: "won" | "lost" | "avoided"): GameState {
  const streak = nightmareResult === "lost" ? 0 : state.streak;
  return {
    ...state,
    phase: "wake",
    streak,
    battle: state.battle,
    report: state.report ? { ...state.report, nightmareResult, streakAfter: streak } : state.report,
  };
}

export function startNewDay(state: GameState): GameState {
  const shaken = state.report?.nightmareResult === "lost";
  const cleaned = { ...state } as GameState & Record<string, unknown>;
  delete cleaned[_luBonusKey];
  return {
    ...(cleaned as GameState),
    day: state.day + 1,
    phase: "day",
    sleepReadiness: shaken ? 40 : 50,
    slotsUsed: [],
    dreamTags: [],
    scenes: [],
    sceneIndex: 0,
    sceneResolved: null,
    pendingNightmare: null,
    battle: null,
    report: null,
  };
}
