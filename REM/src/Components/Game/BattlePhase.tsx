import { ABILITY_MAP } from "@/lib/game/content";
import type { BattleAction } from "@/lib/game/engine";
import type { GameState } from "@/lib/game/types";

interface Props {
  state: GameState;
  onAction: (a: BattleAction) => void;
  onEnd: () => void;
}

function Bar({ value, max, tone }: { value: number; max: number; tone: "player" | "boss" }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className="h-3 overflow-hidden rounded-full bg-secondary">
      <div
        className={`h-full rounded-full transition-all duration-500 ${tone === "player" ? "bg-lucid" : "bg-nightmare"}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function BattlePhase({ state, onAction, onEnd }: Props) {
  const b = state.battle;
  if (!b) return null;
  const usableAbilities = state.abilities
    .map((id) => ABILITY_MAP[id])
    .filter((a) => a && a.cooldown < 99);

  return (
    <div className="animate-shimmer-in mx-auto w-full max-w-2xl px-4 pb-16">
      <div className="mt-8 text-center">
        <span className="rounded-full border border-nightmare/60 bg-nightmare/15 px-4 py-1 text-xs uppercase tracking-[0.25em] text-blush animate-breathe">
          Nightmare
        </span>
        <h2 className="mt-3 font-display text-3xl text-cream">{b.nightmare.name}</h2>
        <p className="mt-1 text-sm italic text-muted-foreground">{b.nightmare.epithet}</p>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-blush">{b.nightmare.name}</span>
            <span className="text-muted-foreground">{Math.max(0, b.nightmare.hp)}/{b.nightmare.maxHp}</span>
          </div>
          <Bar value={b.nightmare.hp} max={b.nightmare.maxHp} tone="boss" />
        </div>
        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-lucid">Your lucidity{b.shield > 0 ? ` · 🛡 ${b.shield}` : ""}</span>
            <span className="text-muted-foreground">{b.playerHp}/{b.playerMax}</span>
          </div>
          <Bar value={b.playerHp} max={b.playerMax} tone="player" />
        </div>
      </div>

      <div className="dream-card mt-5 max-h-44 space-y-1.5 overflow-y-auto p-4 text-sm">
        {b.log.slice(-6).map((line, i) => (
          <p key={`${i}-${line.slice(0, 12)}`} className="text-muted-foreground last:text-cream">
            {line}
          </p>
        ))}
      </div>

      {b.over ? (
        <div className="animate-shimmer-in mt-6 text-center">
          <p className="font-display text-xl text-cream">
            {b.over === "won" ? "The nightmare unravels." : "You are shaken awake."}
          </p>
          <button
            onClick={onEnd}
            className="mt-4 rounded-full bg-primary px-8 py-3 font-display text-primary-foreground transition-all hover:scale-105 hover:dream-glow"
          >
            {b.over === "won" ? "Claim what it was guarding" : "Gasp awake"}
          </button>
        </div>
      ) : (
        <div className="mt-5">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onAction({ kind: "focus" })}
              className="dream-card p-3 text-left transition-all hover:-translate-y-0.5 hover:dream-glow"
            >
              <span className="font-display text-sm text-cream">Focus</span>
              <p className="text-xs text-muted-foreground">Sharpen the dream. 5–9 damage.</p>
            </button>
            <button
              onClick={() => onAction({ kind: "breathe" })}
              className="dream-card p-3 text-left transition-all hover:-translate-y-0.5 hover:dream-glow"
            >
              <span className="font-display text-sm text-cream">Lucid Breath</span>
              <p className="text-xs text-muted-foreground">Restore 7–11 lucidity.</p>
            </button>
            {usableAbilities.map((a) => {
              const cd = b.cooldowns[a.id] ?? 0;
              return (
                <button
                  key={a.id}
                  disabled={cd > 0}
                  onClick={() => onAction({ kind: "ability", id: a.id })}
                  className={`dream-card p-3 text-left transition-all ${cd > 0 ? "opacity-40" : "hover:-translate-y-0.5 hover:dream-glow"}`}
                >
                  <span className="font-display text-sm text-primary">
                    {a.name}
                    {cd > 0 && <span className="ml-1 text-xs text-muted-foreground">({cd} turns)</span>}
                  </span>
                  <p className="text-xs text-muted-foreground">{a.dreamDesc}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
