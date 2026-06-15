"use client";

import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import {
  type FormationType,
  type LiveState,
  type Match,
  type MatchEvent,
  type PlayerKey,
} from "@/types/game";
import { PLAYERS } from "@/lib/players";
import {
  applyFormation,
  applyHit,
  reconstruct,
  remainingInRack,
  scoreOf,
  suggestedWinner,
} from "@/lib/match-engine";
import { completeMatch, deleteMatch, saveProgress } from "@/lib/matches";
import { CupRack } from "./CupRack";
import { FormationPicker } from "./FormationPicker";
import { MatchTimeline } from "./MatchTimeline";

interface MatchRecorderProps {
  match: Match;
}

interface RecorderState {
  live: LiveState;
  events: MatchEvent[];
}

const ACCENT: Record<PlayerKey, "fuchsia" | "cyan"> = {
  player1: "fuchsia",
  player2: "cyan",
};

export function MatchRecorder({ match }: MatchRecorderProps) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  // Seed the working copy once from the persisted match (supports resuming).
  const [state, setState] = useState<RecorderState>(() => ({
    live: reconstruct(match.startingCups, match.events),
    events: match.events,
  }));

  const score = scoreOf(state.live);
  const suggestion = suggestedWinner(state.live);

  const persist = useCallback(
    (next: RecorderState) => {
      void saveProgress(match.id, next.events, next.live, scoreOf(next.live));
    },
    [match.id],
  );

  const recordHit = useCallback(
    (player: PlayerKey, cupIndex: number) => {
      setState((current) => {
        const live = applyHit(current.live, player, cupIndex);
        if (live === current.live) return current;
        const event: MatchEvent = {
          type: "cup_hit",
          at: Date.now(),
          player,
          cupIndex,
          score: scoreOf(live),
        };
        const next = { live, events: [...current.events, event] };
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const recordFormation = useCallback(
    (player: PlayerKey, formation: FormationType) => {
      setState((current) => {
        if (current.live[player].formation === formation) return current;
        const live = applyFormation(current.live, player, formation);
        const event: MatchEvent = {
          type: "formation_change",
          at: Date.now(),
          player,
          formation,
          cups: remainingInRack(live[player]),
          score: scoreOf(live),
        };
        const next = { live, events: [...current.events, event] };
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const undoLast = useCallback(() => {
    setState((current) => {
      if (current.events.length <= 1) return current;
      const events = current.events.slice(0, -1);
      const live = reconstruct(match.startingCups, events);
      const next = { live, events };
      persist(next);
      return next;
    });
  }, [match.id, match.startingCups, persist]);

  const finish = useCallback(
    async (winner: typeof PLAYERS.player1.name | typeof PLAYERS.player2.name) => {
      if (busy) return;
      if (
        !window.confirm(
          `Declare ${winner} as the winner and save this match to the leaderboard?`,
        )
      ) {
        return;
      }
      setBusy(true);
      try {
        await completeMatch(
          match.id,
          winner,
          state.events,
          state.live,
          scoreOf(state.live),
        );
        // The match subscription will swap this view to the replay automatically.
      } catch (error) {
        setBusy(false);
        window.alert(
          `Could not save the match: ${error instanceof Error ? error.message : "unknown error"}`,
        );
      }
    },
    [busy, match.id, state.events, state.live],
  );

  const abandon = useCallback(async () => {
    if (busy) return;
    if (!window.confirm("Discard this match? It will not be saved.")) return;
    setBusy(true);
    try {
      await deleteMatch(match.id);
      router.push("/");
    } catch (error) {
      setBusy(false);
      window.alert(
        `Could not discard the match: ${error instanceof Error ? error.message : "unknown error"}`,
      );
    }
  }, [busy, match.id, router]);

  const racks = useMemo(
    () =>
      (["player1", "player2"] as PlayerKey[]).map((key) => ({
        key,
        name: PLAYERS[key].name,
        remaining: key === "player1" ? score.player1 : score.player2,
        rack: state.live[key],
      })),
    [score.player1, score.player2, state.live],
  );

  return (
    <div className="flex flex-col gap-8">
      <header className="text-center">
        <p className="font-arcade text-[10px] uppercase tracking-[0.4em] text-cyan-400">
          Recording live match
        </p>
        <div className="mt-3 flex items-center justify-center gap-4 font-score">
          <span className="text-fuchsia-300">{match.player1}</span>
          <span className="rounded-lg border border-zinc-700 bg-black/50 px-4 py-1 text-4xl tabular-nums sm:text-5xl">
            {score.player1}
            <span className="px-2 text-zinc-600">-</span>
            {score.player2}
          </span>
          <span className="text-cyan-300">{match.player2}</span>
        </div>
        <p className="mt-2 font-mono text-[10px] text-zinc-600">#{match.id}</p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {racks.map(({ key, name, remaining, rack }) => (
          <section
            key={key}
            className="flex flex-col items-center gap-4 rounded-2xl border-2 border-zinc-800 bg-black/40 p-5"
          >
            <div className="text-center">
              <h2
                className={`font-arcade text-sm uppercase tracking-wider ${
                  key === "player1" ? "text-fuchsia-300" : "text-cyan-300"
                }`}
              >
                {name}
              </h2>
              <p className="font-score text-3xl tabular-nums text-white">
                {remaining}
                <span className="ml-2 font-arcade text-[10px] uppercase tracking-widest text-zinc-500">
                  cups left
                </span>
              </p>
            </div>

            <CupRack
              formation={rack.formation}
              cups={rack.cups}
              accent={ACCENT[key]}
              onHit={(cupIndex) => recordHit(key, cupIndex)}
            />

            <div className="mt-1 w-full border-t border-zinc-800 pt-4">
              <p className="mb-2 text-center font-arcade text-[9px] uppercase tracking-widest text-zinc-500">
                Rerack {name}&apos;s cups
              </p>
              <FormationPicker
                active={rack.formation}
                onChange={(formation) => recordFormation(key, formation)}
                disabled={remaining === 0}
              />
            </div>
          </section>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={undoLast}
          disabled={state.events.length <= 1 || busy}
          className="rounded-full border border-zinc-700 px-5 py-2.5 font-arcade text-[10px] uppercase tracking-widest text-zinc-300 transition-all hover:border-zinc-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Undo last
        </button>
        <button
          type="button"
          onClick={abandon}
          disabled={busy}
          className="rounded-full border border-red-500/40 px-5 py-2.5 font-arcade text-[10px] uppercase tracking-widest text-red-300 transition-all hover:border-red-400 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Discard
        </button>
      </div>

      <section className="rounded-2xl border-2 border-yellow-300/40 bg-yellow-300/5 p-5 text-center">
        <h2 className="font-arcade text-xs uppercase tracking-[0.3em] text-yellow-200">
          Finish the match
        </h2>
        {suggestion && (
          <p className="mt-2 text-sm text-yellow-100/80">
            {suggestion}&apos;s opponent is out of cups — {suggestion} looks like the winner.
          </p>
        )}
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {([PLAYERS.player1.name, PLAYERS.player2.name] as const).map((name) => (
            <button
              key={name}
              type="button"
              disabled={busy}
              onClick={() => finish(name)}
              className={[
                "rounded-full border-2 px-6 py-3 font-arcade text-xs uppercase tracking-widest transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-40",
                suggestion === name
                  ? "border-yellow-300 bg-yellow-300/20 text-yellow-200 shadow-[0_0_24px_rgba(250,204,21,0.4)]"
                  : "border-zinc-700 text-zinc-200 hover:border-yellow-300/60 hover:text-yellow-100",
              ].join(" ")}
            >
              {name} wins
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-black/30 p-5">
        <MatchTimeline
          events={state.events}
          player1={match.player1}
          player2={match.player2}
        />
      </section>
    </div>
  );
}
