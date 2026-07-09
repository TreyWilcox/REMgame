import { DAY_ACTIONS, ABILITY_MAP } from "@/lib/game/content";
import { maxSlots, wakingMods } from "@/lib/game/engine";
import type { GameState } from "@/lib/game/types";
import { RarityBadge } from "./RarityBadge";

interface Props {
  state: GameState;
  onChoose: (id: string) => void;
  onSleep: () => void;
}

export function DayPhase({ state, onChoose, onSleep }: Props) {
  const slots = maxSlots(state);
  const full = state.slotsUsed.length >= slots;
  const mods = wakingMods(state);

  return (
    <div className="animate-shimmer-in mx-auto w-full max-w-3xl px-4 pb-16">
      <div className="mt-8 text-center">
        <h2 className="font-display text-3xl text-cream">Evening, Night {state.day}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Choose how you spend the hours before sleep. Better readiness means better sleep —
          and the longer your streak, the <em className="text-blush">weirder</em> the dreams get.
        </p>
      </div>

      {/* Sleep readiness bar */}
      <div className="mt-6">
        <div className="mb-1 flex justify-between text-xs text-muted-foreground">
          <span>Sleep readiness</span>
          <span className="text-cream">{state.sleepReadiness}/100</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500 dream-glow"
            style={{ width: `${state.sleepReadiness}%` }}
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {DAY_ACTIONS.map((a) => {
          const used = state.slotsUsed.includes(a.id);
          const disabled = used || full;
          return (
            <button
              key={a.id}
              onClick={() => onChoose(a.id)}
              disabled={disabled}
              className={`dream-card group flex items-start gap-3 p-4 text-left transition-all duration-300 ${
                used
                  ? "opacity-40"
                  : disabled
                    ? "opacity-60"
                    : "hover:-translate-y-0.5 hover:dream-glow"
              }`}
            >
              <span className="text-2xl" aria-hidden>{a.emoji}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base text-cream">{a.name}</span>
                  <span className={`text-xs font-semibold ${a.sleepDelta >= 0 ? "text-lucid" : "text-blush"}`}>
                    {a.sleepDelta >= 0 ? `+${a.sleepDelta}` : a.sleepDelta} 💤
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{a.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={onSleep}
          className="rounded-full bg-primary px-10 py-4 font-display text-lg text-primary-foreground transition-all duration-300 hover:scale-105 hover:dream-glow"
        >
          {full ? "Fall asleep 🌙" : `Fall asleep early (${slots - state.slotsUsed.length} actions left)`}
        </button>
      </div>

      {state.abilities.length > 0 && (
        <div className="mt-10">
          <h3 className="font-display text-lg text-cream">Dream souvenirs</h3>
          <p className="text-xs text-muted-foreground">Abilities you brought back. They work here now.</p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {state.abilities.map((id) => {
              const ab = ABILITY_MAP[id];
              if (!ab) return null;
              return (
                <div key={id} className="dream-card flex flex-col gap-1 p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm text-cream">{ab.name}</span>
                    <RarityBadge rarity={ab.rarity} />
                  </div>
                  <p className="text-xs text-muted-foreground">{ab.wakeDesc}</p>
                </div>
              );
            })}
          </div>
          {(mods.sleepBonus > 0 || mods.extraSlot || mods.battleHp > 0 || mods.dmgBonus > 0 || mods.abilityLuck > 0) && (
            <p className="mt-3 text-xs text-primary">
              Passive: {[
                mods.sleepBonus > 0 && `+${mods.sleepBonus} nightly readiness`,
                mods.extraSlot && "+1 evening action",
                mods.battleHp > 0 && `+${mods.battleHp} lucidity in nightmares`,
                mods.dmgBonus > 0 && `+${mods.dmgBonus} nightmare damage`,
                mods.abilityLuck > 0 && `+${Math.round(mods.abilityLuck * 100)}% dream luck`,
              ].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
