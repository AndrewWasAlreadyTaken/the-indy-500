"use client";

import type { Match, PlayerKey } from "@/types/game";
import { ConfettiEffect } from "./ConfettiEffect";
import { CupRack } from "./CupRack";
import { MatchTimeline } from "./MatchTimeline";

interface MatchReplayProps {
  match: Match;
}

const ACCENT: Record<PlayerKey, "fuchsia" | "cyan"> = {
  player1: "fuchsia",
  player2: "cyan",
};

function formatDate(match: Match): string {
  const date = (match.completedAt ?? match.createdAt)?.toDate();
  if (!date) return "—";
  return date.toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function MatchReplay({ match }: MatchReplayProps) {
  const racks: { key: PlayerKey; name: string; remaining: number }[] = [
    { key: "player1", name: match.player1, remaining: match.finalScore.player1 },
    { key: "player2", name: match.player2, remaining: match.finalScore.player2 },
  ];

  return (
    <div className="flex flex-col gap-8">
      <ConfettiEffect active={Boolean(match.winner)} />

      <header className="rounded-2xl border-2 border-yellow-300/60 bg-yellow-300/10 p-6 text-center shadow-[0_0_30px_rgba(250,204,21,0.25)]">
        <p className="font-arcade text-[10px] uppercase tracking-[0.4em] text-yellow-200">
          Final result
        </p>
        <p className="mt-3 font-score text-3xl text-yellow-300 sm:text-4xl">
          {match.winner ? `${match.winner} wins!` : "Match complete"}
        </p>
        <div className="mt-4 flex items-center justify-center gap-4 font-score">
          <span className="text-fuchsia-300">{match.player1}</span>
          <span className="rounded-lg border border-zinc-700 bg-black/50 px-4 py-1 text-3xl tabular-nums sm:text-4xl">
            {match.finalScore.player1}
            <span className="px-2 text-zinc-600">-</span>
            {match.finalScore.player2}
          </span>
          <span className="text-cyan-300">{match.player2}</span>
        </div>
        <p className="mt-4 text-xs text-zinc-400">{formatDate(match)}</p>
        <p className="mt-1 font-mono text-[10px] text-zinc-600">#{match.id}</p>
      </header>

      <section>
        <h2 className="mb-4 text-center font-arcade text-[10px] uppercase tracking-[0.3em] text-cyan-400">
          Final state of the table
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {racks.map(({ key, name, remaining }) => (
            <div
              key={key}
              className="flex flex-col items-center gap-4 rounded-2xl border-2 border-zinc-800 bg-black/40 p-5"
            >
              <h3
                className={`font-arcade text-sm uppercase tracking-wider ${
                  key === "player1" ? "text-fuchsia-300" : "text-cyan-300"
                }`}
              >
                {name}
              </h3>
              <CupRack
                formation={match.liveState[key].formation}
                cups={match.liveState[key].cups}
                accent={ACCENT[key]}
              />
              <p className="font-score text-2xl tabular-nums text-white">
                {remaining}
                <span className="ml-2 font-arcade text-[10px] uppercase tracking-widest text-zinc-500">
                  cups left
                </span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-black/30 p-5">
        <MatchTimeline
          events={match.events}
          player1={match.player1}
          player2={match.player2}
        />
      </section>
    </div>
  );
}
