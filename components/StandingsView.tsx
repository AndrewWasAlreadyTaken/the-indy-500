"use client";

import Link from "next/link";
import { useMatches } from "@/hooks/useMatches";
import type { Standing } from "@/lib/standings";
import { PLAYERS } from "@/lib/players";
import { PageShell } from "./PageShell";
import { NewMatchButton } from "./NewMatchButton";
import { MatchList } from "./MatchList";

function StandingCard({
  standing,
  accent,
  isLeader,
}: {
  standing: Standing;
  accent: "fuchsia" | "cyan";
  isLeader: boolean;
}) {
  const ring =
    accent === "fuchsia"
      ? "border-fuchsia-500/40 shadow-[0_0_20px_rgba(217,70,239,0.15)]"
      : "border-cyan-500/40 shadow-[0_0_20px_rgba(34,211,238,0.15)]";
  const title = accent === "fuchsia" ? "text-fuchsia-300" : "text-cyan-300";

  return (
    <article
      className={[
        "relative flex flex-1 flex-col items-center rounded-2xl border-2 bg-black/40 px-4 py-8 sm:px-8",
        isLeader ? "border-yellow-300 shadow-[0_0_36px_rgba(250,204,21,0.4)]" : ring,
      ].join(" ")}
    >
      {isLeader && (
        <span className="absolute -top-3 rounded-full border border-yellow-300 bg-[#07020f] px-3 py-0.5 font-arcade text-[9px] uppercase tracking-widest text-yellow-300">
          Leader
        </span>
      )}
      <h2 className={`font-arcade text-sm uppercase tracking-wider sm:text-base ${title}`}>
        {standing.player.name}
      </h2>
      <p className="font-score mt-3 text-7xl leading-none tabular-nums text-white sm:text-8xl">
        {standing.totalScore}
      </p>
      <p className="mt-4 font-arcade text-[9px] uppercase tracking-widest text-zinc-500">
        {standing.startingWins} base + {standing.matchWins} tracked
      </p>
    </article>
  );
}

export function StandingsView() {
  const { matches, standings, leader, loading, error } = useMatches();

  const [s1, s2] = standings;
  const leaderName = leader.type === "leading" ? leader.standing.player.name : null;

  const inProgress = matches.filter((m) => m.status === "in_progress");
  const completed = matches.filter((m) => m.status === "completed");

  return (
    <PageShell>
      <header className="mb-8 text-center">
        <p className="font-arcade text-[10px] uppercase tracking-[0.5em] text-cyan-400 sm:text-xs">
          Beer Pong Championship
        </p>
        <h1 className="mt-3 font-arcade text-3xl uppercase leading-tight text-fuchsia-300 drop-shadow-[0_0_24px_rgba(217,70,239,0.6)] sm:text-5xl md:text-6xl">
          The Indy 500
        </h1>
        <p className="mt-4 text-sm text-zinc-400">
          {PLAYERS.player1.name} vs {PLAYERS.player2.name} — every match tracked, cup by cup
        </p>
      </header>

      {error && (
        <p className="mb-6 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-center text-sm text-red-300">
          {error}
        </p>
      )}

      <main className="flex flex-1 flex-col gap-8">
        <div className="text-center">
          {leader.type === "tied" ? (
            <p className="font-arcade text-sm uppercase tracking-widest text-cyan-300">
              Dead heat — all tied up
            </p>
          ) : (
            <p className="font-arcade text-sm uppercase tracking-widest text-cyan-300">
              <span className="text-fuchsia-300">{leader.standing.player.name}</span> leads by{" "}
              <span className="text-white">{leader.margin}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:gap-6">
          <StandingCard standing={s1} accent="fuchsia" isLeader={leaderName === s1.player.name} />
          <div className="flex items-center justify-center">
            <span className="font-arcade text-lg text-zinc-600">VS</span>
          </div>
          <StandingCard standing={s2} accent="cyan" isLeader={leaderName === s2.player.name} />
        </div>

        <div className="flex justify-center">
          <NewMatchButton />
        </div>

        {inProgress.length > 0 && (
          <section>
            <h2 className="mb-3 font-arcade text-[10px] uppercase tracking-[0.3em] text-yellow-300">
              Live now — tap to resume
            </h2>
            <MatchList matches={inProgress} />
          </section>
        )}

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-arcade text-[10px] uppercase tracking-[0.3em] text-cyan-400">
              Recent matches
            </h2>
            <Link
              href="/history"
              className="font-arcade text-[10px] uppercase tracking-wider text-zinc-400 hover:text-cyan-300"
            >
              View all →
            </Link>
          </div>
          {loading ? (
            <p className="text-sm text-zinc-500">Loading…</p>
          ) : completed.length === 0 ? (
            <p className="text-sm text-zinc-500">
              No matches played yet. Start the first one above!
            </p>
          ) : (
            <MatchList matches={completed.slice(0, 5)} />
          )}
        </section>
      </main>
    </PageShell>
  );
}
