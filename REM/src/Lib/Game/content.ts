import type { Ability, DayAction } from "./types";

export const DAY_ACTIONS: DayAction[] = [
  { id: "tea", name: "Brew herbal tea", desc: "Chamomile fog settles over the evening.", sleepDelta: 12, tag: "warmth", emoji: "🍵" },
  { id: "walk", name: "Dusk walk", desc: "The streetlights hum a little melody.", sleepDelta: 10, tag: "streets", emoji: "🚶" },
  { id: "journal", name: "Write in journal", desc: "Empty the head onto paper.", sleepDelta: 8, tag: "words", emoji: "📓" },
  { id: "stretch", name: "Slow stretching", desc: "Unknot the day from your shoulders.", sleepDelta: 9, tag: "body", emoji: "🧘" },
  { id: "bath", name: "Long warm bath", desc: "Become soup. Briefly.", sleepDelta: 11, tag: "water", emoji: "🛁" },
  { id: "doomscroll", name: "Doomscroll", desc: "Just five more minutes. (-sleep, but the feed whispers strange things.)", sleepDelta: -14, tag: "static", emoji: "📱" },
  { id: "coffee", name: "Late espresso", desc: "A terrible, delicious idea.", sleepDelta: -12, tag: "electric", emoji: "☕" },
  { id: "cheese", name: "Eat weird cheese", desc: "Folk wisdom says this makes dreams stranger. (-sleep, +weird)", sleepDelta: -5, tag: "cheese", emoji: "🧀" },
  { id: "stargaze", name: "Stargaze", desc: "The sky stares back, politely.", sleepDelta: 7, tag: "sky", emoji: "✨" },
  { id: "tidy", name: "Tidy the room", desc: "A calm room is a calm skull.", sleepDelta: 6, tag: "order", emoji: "🧹" },
];

export const ABILITIES: Ability[] = [
  {
    id: "featherfall", name: "Featherfall", rarity: "common", cooldown: 0,
    dreamDesc: "Drift down onto the nightmare. 5–8 damage.",
    wakeDesc: "You descend into sleep gently. +4 sleep readiness each night.",
    combat: { dmg: [5, 8] }, waking: { sleepBonus: 4 },
  },
  {
    id: "mothTongue", name: "Moth Tongue", rarity: "common", cooldown: 1,
    dreamDesc: "Speak the language of lamps. Restore 9–13 lucidity.",
    wakeDesc: "You understand what flickering lights are trying to say. Mostly gossip.",
    combat: { heal: [9, 13] }, waking: {},
  },
  {
    id: "gravityOpinion", name: "Gravity's Opinion", rarity: "rare", cooldown: 1,
    dreamDesc: "Convince gravity to reconsider. 9–14 damage.",
    wakeDesc: "Dropped toast lands butter-side up for you now.",
    combat: { dmg: [9, 14] }, waking: {},
  },
  {
    id: "borrowedWings", name: "Borrowed Wings", rarity: "common", cooldown: 2,
    dreamDesc: "Fold light into a shield. Block the next 12 damage.",
    wakeDesc: "Stairs feel optional. You take them anyway, out of respect.",
    combat: { shield: 12 }, waking: {},
  },
  {
    id: "thirdLung", name: "Third Lung", rarity: "rare", cooldown: 99,
    dreamDesc: "Passive: +12 max lucidity in nightmares.",
    wakeDesc: "You can sigh twice as deeply. Colleagues are impressed.",
    combat: {}, waking: { battleHp: 12 },
  },
  {
    id: "clockEater", name: "Clock Eater", rarity: "surreal", cooldown: 3,
    dreamDesc: "Swallow one of the nightmare's turns. It skips its next move.",
    wakeDesc: "Meetings end four minutes early around you. Nobody knows why.",
    combat: { stun: true }, waking: {},
  },
  {
    id: "staticHands", name: "Static Hands", rarity: "common", cooldown: 1,
    dreamDesc: "Discharge the feed. 8–12 damage, but you take 2.",
    wakeDesc: "You can charge your phone by holding it grudgingly.",
    combat: { dmg: [8, 12], selfDmg: 2 }, waking: {},
  },
  {
    id: "honeyLogic", name: "Honey Logic", rarity: "rare", cooldown: 2,
    dreamDesc: "Argue sweetly. Restore 7 lucidity and gain 6 shield.",
    wakeDesc: "Your excuses are 30% more believable.",
    combat: { heal: [7, 7], shield: 6 }, waking: {},
  },
  {
    id: "doorSense", name: "Door Sense", rarity: "mythic", cooldown: 99,
    dreamDesc: "Passive: you always know where the exit is.",
    wakeDesc: "The day feels wider. +1 evening action slot.",
    combat: {}, waking: { extraSlot: true },
  },
  {
    id: "teethConfetti", name: "Teeth Confetti", rarity: "surreal", cooldown: 3,
    dreamDesc: "The classic falling-teeth dream, weaponized. 13–19 damage.",
    wakeDesc: "Your dentist has stopped asking questions.",
    combat: { dmg: [13, 19] }, waking: {},
  },
  {
    id: "lullabyFists", name: "Lullaby Fists", rarity: "rare", cooldown: 1,
    dreamDesc: "Punch gently, devastatingly. 7–11 damage, restore 4 lucidity.",
    wakeDesc: "Babies fall asleep when you wave at them.",
    combat: { dmg: [7, 11], heal: [4, 4] }, waking: {},
  },
  {
    id: "snoozeField", name: "Snooze Field", rarity: "surreal", cooldown: 3,
    dreamDesc: "Project a nine-minute bubble of safety. Block the next 20 damage.",
    wakeDesc: "Alarms respect you now. They apologize first.",
    combat: { shield: 20 }, waking: {},
  },
  {
    id: "dreamAnchor", name: "Dream Anchor", rarity: "rare", cooldown: 99,
    dreamDesc: "Passive: +2 to all damage in nightmares.",
    wakeDesc: "You remember every dream in unnecessary detail.",
    combat: {}, waking: { dmgBonus: 2 },
  },
  {
    id: "fogPassport", name: "Fog Passport", rarity: "common", cooldown: 99,
    dreamDesc: "Passive: dreams recognize you as a citizen.",
    wakeDesc: "Strange things trust you. +10% ability drop chance in dreams.",
    combat: {}, waking: { abilityLuck: 0.1 },
  },
  {
    id: "mirrorAlibi", name: "Mirror Alibi", rarity: "surreal", cooldown: 2,
    dreamDesc: "Your reflection takes the hit. 10–14 damage and 5 shield.",
    wakeDesc: "Your reflection occasionally waves first. It means well.",
    combat: { dmg: [10, 14], shield: 5 }, waking: {},
  },
  {
    id: "umbralYoyo", name: "Umbral Yo-yo", rarity: "mythic", cooldown: 2,
    dreamDesc: "Throw your own shadow. 16–24 damage.",
    wakeDesc: "Your shadow does tricks at parties.",
    combat: { dmg: [16, 24] }, waking: {},
  },
];

export const ABILITY_MAP: Record<string, Ability> = Object.fromEntries(
  ABILITIES.map((a) => [a.id, a]),
);

// ——— Dream generation pools, indexed by weirdness tier (1..5). Higher tiers include lower pools. ———

export const SETTINGS: string[][] = [
  [
    "in your childhood kitchen, but the counters are slightly too tall",
    "at a bus stop where the timetable is written in your handwriting",
    "in a supermarket aisle that only sells one brand of everything",
    "in your old classroom, where every desk has your name on it",
  ],
  [
    "in a library where the books hum when you walk past",
    "on a train whose windows show yesterday",
    "in a hotel hallway that smells like your grandmother's coat",
    "in an office where all the clocks disagree politely",
  ],
  [
    "in a city folded out of wet newspaper",
    "inside an enormous shoe that functions as a courthouse",
    "on a beach where the tide is made of television static",
    "in a garden where the flowers are tiny rotary phones, all ringing",
  ],
  [
    "inside the concept of Tuesday",
    "on a staircase that ascends in every direction, including inward",
    "in a cathedral built from your unsent text messages",
    "in the space between two seconds, which is furnished",
  ],
  [
    "at the exact center of your own name",
    "in a sea of warm mathematics",
    "before the invention of shape",
    "inside the pause a friend takes before saying something kind",
  ],
];

export const ENTITIES: string[][] = [
  [
    "A neighbor you almost remember",
    "A dog wearing a tiny hat of authority",
    "Your fourth-grade teacher",
    "A mailman with too many letters for you",
  ],
  [
    "A librarian made of soft light",
    "A vending machine that dispenses advice",
    "Your reflection, arriving late",
    "A choir of umbrellas",
  ],
  [
    "A moth the size of a door",
    "The manager of the ocean",
    "A staircase that has opinions",
    "Three ravens sharing one trench coat and one secret",
  ],
  [
    "The number nine, embarrassed",
    "A god of small appliances",
    "Your future self, folded like origami",
    "The silence between elevator floors, given legs",
  ],
  [
    "The architect of your earliest memory",
    "A kindness so old it has grown scales",
    "The last unread notification in the universe",
    "You, but finished",
  ],
];

export const PHENOMENA: string[][] = [
  [
    "offers you something small and warm",
    "asks if you've been sleeping well, with genuine concern",
    "points at a door you hadn't noticed",
    "hands you a key shaped like a question",
  ],
  [
    "sings a note that tastes like rain",
    "shows you a photograph of a moment that hasn't happened yet",
    "opens a suitcase full of gentle weather",
    "teaches you a word for a feeling you've had since childhood",
  ],
  [
    "unzips the horizon a little, to let some light out",
    "pours you a cup of the color blue",
    "folds a paper crane that immediately unionizes",
    "asks you to hold the moon for a second, it needs both hands",
  ],
  [
    "rewrites the rules of falling, with you as an exception",
    "offers to trade one of your memories for one of its wings",
    "conducts the static into a symphony about your teeth",
    "shows you where dreams are manufactured; it is a small kitchen",
  ],
  [
    "speaks your true name, and the room agrees",
    "hands you the pen that wrote you",
    "lets you read one page of the book of sleep",
    "asks, softly, if you'd like to remember this one",
  ],
];

export const CHOICE_VERBS = [
  "Accept it",
  "Ask its name",
  "Reach out",
  "Follow",
  "Refuse politely",
  "Try to wake up",
  "Embrace it",
  "Take notes",
  "Offer something in return",
  "Stay very still",
];

export const NIGHTMARE_PREFIX = [
  "The Unpaid", "The Molting", "The Backwards", "The Hollow-Toothed",
  "The Recurring", "The Damp", "The Overdue", "The Unblinking",
];

export const NIGHTMARE_NOUN = [
  "Landlord", "Exam", "Choir", "Dentist", "Staircase", "Yesterday",
  "Applause", "Deadline", "Reunion", "Voicemail",
];

export const NIGHTMARE_MOVES = [
  "recites your to-do list in your mother's voice",
  "shows you the group chat, still typing",
  "asks a question you answered wrong in 2011",
  "breathes in and takes some of the room with it",
  "smiles with too many of your own teeth",
  "reschedules the exam to right now",
  "plays your alarm tone, slowed down",
  "reads your search history aloud, tenderly",
];

export const TAG_FLAVOR: Record<string, string> = {
  warmth: "Everything is faintly steaming, like a cup left out of time.",
  streets: "Streetlights lean in to listen.",
  words: "Sentences drift by like eels.",
  body: "Your limbs feel borrowed from a taller kindness.",
  water: "The floor ripples when you're not looking at it.",
  static: "Somewhere, a feed is still scrolling itself.",
  electric: "Your heartbeat has a caffeinated opinion.",
  cheese: "The moon looks suspiciously dairy-based.",
  sky: "Constellations rearrange themselves to spell almost-words.",
  order: "Everything here is neatly labeled, including the wind.",
};
