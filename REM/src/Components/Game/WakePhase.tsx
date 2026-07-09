import { ABILITY_MAP } from "@/lib/game/content";
import { WEIRDNESS_TIERS, type GameState } from "@/lib/game/types";
import { RarityBadge } from "./RarityBadge";

interface Props {
  state: GameState;
  onNewDay: () => void;
}

export function WakePhase({ state, onNewDay }: Props) {
  const r = state.report;
  if (!r) return null;
  const tier = WEIRDNESS_TIERS[r.weirdness - 1];
  const nextTier = WEIRDNESS_TIERS[Math.min(4, Math.floor((r.streakAfter + 1) / 2))];

  return (
    <div className="animate-shimmer-in mx-auto w-full max-w-xl px-4 pb-16 text-center">
      <div className="mt-12">
        <span className="animate-drift inline-block text-5xl" aria-hidden>☀️</span>
        <h2 className="mt-4 font-display text-3xl text-gradient-dream">Morning, Night {state.day}</h2>
      </div>

      <div className="dream-card mt-6 space-y-3 p-6 text-left">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Sleep quality</span>
          <span className="text-cream">{r.quality}/100 {r.quality >= 55 ? "· restful ✦" : "· restless"}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Dream tier</span>
          <span className="text-primary">{tier}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Streak</span>
          <span className="text-cream">
            {r.streakBefore} → {r.streakAfter}
            {r.streakAfter > r.streakBefore ? " ✦" : r.streakAfter === 0 && r.streakBefore > 0 ? " (broken)" : ""}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Nightmare</span>
          <span className={r.nightmareResult === "lost" ? "text-blush" : "text-lucid"}>
            {r.nightmareResult === "won" && "defeated 🗡"}
            {r.nightmareResult === "lost" && "it won, this time"}
            {r.nightmareResult === "avoided" && "none tonight"}
          </span>
        </div>
      </div>

      {r.gainedAbilities.length > 0 && (
        <div className="mt-6">
          <h3 className="font-display text-lg text-cream">Brought back from the dream</h3>
          <div className="mt-3 space-y-2">
            {r.gainedAbilities.map((id) => {
              const ab = ABILITY_MAP[id];
              if (!ab) return null;
              return (
                <div key={id} className="dream-card dream-glow p-4 text-left">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base text-primary">{ab.name}</span>
                    <RarityBadge rarity={ab.rarity} />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{ab.wakeDesc}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <p className="mt-6 text-xs text-muted-foreground">
        {r.streakAfter > 0
          ? `Keep the streak going — tomorrow's dreams trend toward ${nextTier}.`
          : "A broken streak resets the weirdness. Sleep well tonight."}
      </p>

      <button
        onClick={onNewDay}
        className="mt-6 rounded-full bg-primary px-10 py-4 font-display text-lg text-primary-foreground transition-all hover:scale-105 hover:dream-glow"
      >
        Begin Night {state.day + 1}
      </button>
    </div>
  );
}
