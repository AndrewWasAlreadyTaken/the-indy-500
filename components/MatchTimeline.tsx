"use client";

import type { MatchEvent, PlayerName } from "@/types/game";
import { toTimeline } from "@/lib/match-engine";

interface MatchTimelineProps {
  events: MatchEvent[];
  player1: PlayerName;
  player2: PlayerName;
}

const KIND_DOT: Record<MatchEvent["type"], string> = {
  match_start: "bg-zinc-500",
  cup_hit: "bg-fuchsia-400",
  formation_change: "bg-cyan-400",
};

function formatTime(at: number): string {
  return new Date(at).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function MatchTimeline({ events, player1, player2 }: MatchTimelineProps) {
  const entries = toTimeline(events);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="font-arcade text-[10px] uppercase tracking-[0.3em] text-cyan-400">
          Score progression
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {entries.map((entry) => (
            <span
              key={entry.index}
              className="rounded-md border border-zinc-700 bg-black/40 px-2 py-1 font-score text-sm tabular-nums text-zinc-200"
            >
              {entry.score.player1}
              <span className="px-1 text-zinc-600">-</span>
              {entry.score.player2}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-arcade text-[10px] uppercase tracking-[0.3em] text-cyan-400">
          Event timeline
        </h3>
        <p className="mt-1 text-[11px] text-zinc-500">
          {player1} <span className="text-zinc-700">vs</span> {player2}
        </p>
        <ol className="mt-3 flex flex-col gap-px overflow-hidden rounded-xl border border-zinc-800">
          {[...entries].reverse().map((entry) => (
            <li
              key={entry.index}
              className="flex items-center gap-3 bg-black/40 px-3 py-2.5"
            >
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${KIND_DOT[entry.kind]}`}
              />
              <span className="w-6 shrink-0 text-right font-arcade text-[10px] text-zinc-600">
                {entry.index}
              </span>
              <span className="flex-1 text-sm text-zinc-200">{entry.label}</span>
              <span className="shrink-0 font-score text-sm tabular-nums text-zinc-400">
                {entry.score.player1}-{entry.score.player2}
              </span>
              <span className="hidden shrink-0 font-arcade text-[9px] text-zinc-600 sm:inline">
                {formatTime(entry.at)}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
