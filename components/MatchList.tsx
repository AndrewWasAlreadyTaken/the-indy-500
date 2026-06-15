"use client";

import Link from "next/link";
import type { Match } from "@/types/game";

interface MatchListProps {
  matches: Match[];
}

function formatDate(match: Match): string {
  const date = (match.completedAt ?? match.createdAt)?.toDate();
  if (!date) return "Just now";
  return date.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
}

export function MatchList({ matches }: MatchListProps) {
  return (
    <ul className="flex flex-col gap-2">
      {matches.map((match) => {
        const live = match.status === "in_progress";
        return (
          <li key={match.id}>
            <Link
              href={`/match/${match.id}`}
              className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-black/40 px-4 py-3 transition-all hover:border-zinc-600 hover:bg-black/60"
            >
              <span
                className={[
                  "shrink-0 rounded-full px-2.5 py-1 font-arcade text-[8px] uppercase tracking-widest",
                  live
                    ? "border border-yellow-300/60 bg-yellow-300/10 text-yellow-300"
                    : "border border-zinc-700 text-zinc-400",
                ].join(" ")}
              >
                {live ? "Live" : "Final"}
              </span>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-zinc-200">
                  {live ? (
                    <span className="text-zinc-400">
                      {match.player1} vs {match.player2}
                    </span>
                  ) : (
                    <>
                      <span className="font-semibold text-yellow-300">
                        {match.winner}
                      </span>
                      <span className="text-zinc-500"> won</span>
                    </>
                  )}
                </p>
                <p className="truncate font-mono text-[10px] text-zinc-600">
                  #{match.id}
                </p>
              </div>

              <div className="shrink-0 text-right">
                <p className="font-score text-lg tabular-nums text-white">
                  {match.finalScore.player1}
                  <span className="px-1 text-zinc-600">-</span>
                  {match.finalScore.player2}
                </p>
                <p className="font-arcade text-[8px] uppercase tracking-wider text-zinc-600">
                  {formatDate(match)}
                </p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
