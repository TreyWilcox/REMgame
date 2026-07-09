import { WEIRDNESS_TIERS, type GameState } from "@/lib/game/types";
import { maxSlots } from "@/lib/game/engine";

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center px-3 sm:px-5">
      <span className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      <span className="font-display text-lg text-cream">{value}</span>
      {hint && <span className="text-[0.65rem] text-muted-foreground">{hint}</span>}
    </div>
  );
}

export function Hud({ state }: { state: GameState }) {
  const tier = WEIRDNESS_TIERS[state.weirdness - 1];
  return (
    <header className="mx-auto flex w-full max-w-3xl items-center justify-between gap-2 px-4 pt-6">
      <div className="flex items-baseline gap-2">
        <span className="animate-drift text-2xl" aria-hidden>🌙</span>
        <h1 className="font-display text-xl tracking-tight text-gradient-dream">REM</h1>
      </div>
      <div className="dream-card flex divide-x divide-border/60 py-2">
        <Stat label="Night" value={String(state.day)} />
        <Stat label="Streak" value={`${state.streak}✦`} hint="good sleep" />
        <Stat
          label={state.phase === "day" ? "Readiness" : "Weirdness"}
          value={state.phase === "day" ? `${state.sleepReadiness}` : tier}
        />
        {state.phase === "day" && (
          <Stat label="Evening" value={`${state.slotsUsed.length}/${maxSlots(state)}`} hint="actions" />
        )}
      </div>
    </header>
  );
}
