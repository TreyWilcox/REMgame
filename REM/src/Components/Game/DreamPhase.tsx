import { WEIRDNESS_TIERS, type GameState } from "@/lib/game/types";

interface Props {
  state: GameState;
  onChoose: (idx: number) => void;
  onNext: () => void;
}

export function DreamPhase({ state, onChoose, onNext }: Props) {
  const scene = state.scenes[state.sceneIndex];
  if (!scene) return null;
  const tier = WEIRDNESS_TIERS[state.weirdness - 1];
  const last = state.sceneIndex === state.scenes.length - 1;

  return (
    <div className="animate-shimmer-in mx-auto w-full max-w-2xl px-4 pb-16" key={state.sceneIndex}>
      <div className="mt-10 text-center">
        <span className="rounded-full border border-primary/40 bg-primary/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-primary animate-breathe">
          {tier} dream · scene {state.sceneIndex + 1}/{state.scenes.length}
        </span>
      </div>

      <div className="dream-card mt-6 p-8 sm:p-10" style={{ background: "var(--gradient-dream)" }}>
        <p className="font-display text-xl leading-relaxed text-cream sm:text-2xl">
          {scene.text}
        </p>
      </div>

      {state.sceneResolved === null ? (
        <div className="mt-6 grid gap-3">
          {scene.choices.map((c, i) => (
            <button
              key={i}
              onClick={() => onChoose(i)}
              className="dream-card p-4 text-left font-display text-base text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-cream hover:dream-glow"
            >
              ✦ {c.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="animate-shimmer-in mt-6 text-center">
          <p className="mx-auto max-w-md text-base italic text-blush">{state.sceneResolved}</p>
          <button
            onClick={onNext}
            className="mt-6 rounded-full bg-primary px-8 py-3 font-display text-primary-foreground transition-all duration-300 hover:scale-105 hover:dream-glow"
          >
            {last
              ? state.pendingNightmare
                ? "Something is coming…"
                : "Drift toward morning"
              : "Drift deeper"}
          </button>
        </div>
      )}
    </div>
  );
}
