import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  battleTurn, chooseDayAction, endBattle, goToSleep, newGame,
  nextScene, resolveChoice, startNewDay, type BattleAction,
} from "@/lib/game/engine";
import type { GameState } from "@/lib/game/types";
import { Hud } from "@/components/game/Hud";
import { DayPhase } from "@/components/game/DayPhase";
import { DreamPhase } from "@/components/game/DreamPhase";
import { BattlePhase } from "@/components/game/BattlePhase";
import { WakePhase } from "@/components/game/WakePhase";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "REM" },
      { name: "description", content: "Fall asleep, wander procedurally generated dreams, collect abilities that work while awake, and fight your nightmares. The better your sleep, the weirder it gets." },
      { property: "og:title", content: "REM" },
      { property: "og:description", content: "Fall asleep, wander procedurally generated dreams, collect abilities that work while awake, and fight your nightmares. The better your sleep, the weirder it gets." },
    ],
  }),
  component: Game,
});

const SAVE_KEY = "rem-save-v1";

function Game() {
  const [state, setState] = useState<GameState | null>(null);
  const [started, setStarted] = useState(false);

  // Load save after hydration
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as GameState & { __started?: boolean };
        setState(parsed);
        setStarted(true);
        return;
      }
    } catch {
      // corrupted save — start fresh
    }
    setState(newGame());
  }, []);

  // Persist
  useEffect(() => {
    if (state && started) {
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(state));
      } catch {
        // storage unavailable
      }
    }
  }, [state, started]);

  const update = (fn: (s: GameState) => GameState) =>
    setState((s) => (s ? fn(s) : s));

  const restart = () => {
    localStorage.removeItem(SAVE_KEY);
    setState(newGame());
    setStarted(true);
  };

  if (!state) {
    return <div className="min-h-screen" aria-hidden />;
  }

  if (!started) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <span className="animate-drift text-6xl" aria-hidden>🌙</span>
        <h1 className="mt-6 font-display text-6xl tracking-tight text-gradient-dream sm:text-7xl">REM</h1>
        <p className="mt-4 max-w-md text-base text-muted-foreground">
          Every night, you fall asleep. Dreams are generated fresh. Abilities you find there
          work in the waking world. Nightmares become bosses.
        </p>
        <p className="mt-2 max-w-md text-sm italic text-blush">
          The better your sleep schedule, the weirder your dreams become.
        </p>
        <button
          onClick={() => setStarted(true)}
          className="mt-8 rounded-full bg-primary px-12 py-4 font-display text-xl text-primary-foreground transition-all duration-300 hover:scale-105 hover:dream-glow"
        >
          Go to bed
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <Hud state={state} />
      {state.phase === "day" && (
        <DayPhase
          state={state}
          onChoose={(id) => update((s) => chooseDayAction(s, id))}
          onSleep={() => update(goToSleep)}
        />
      )}
      {state.phase === "dream" && (
        <DreamPhase
          state={state}
          onChoose={(i) => update((s) => resolveChoice(s, i))}
          onNext={() => update(nextScene)}
        />
      )}
      {state.phase === "battle" && (
        <BattlePhase
          state={state}
          onAction={(a: BattleAction) => update((s) => battleTurn(s, a))}
          onEnd={() => update(endBattle)}
        />
      )}
      {state.phase === "wake" && (
        <WakePhase state={state} onNewDay={() => update(startNewDay)} />
      )}
      <footer className="pb-8 text-center">
        <button
          onClick={restart}
          className="text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-blush hover:underline"
        >
          start a new life
        </button>
      </footer>
    </main>
  );
}
