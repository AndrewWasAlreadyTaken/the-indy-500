"use client";

import { useMatches } from "@/hooks/useMatches";
import { PageShell } from "./PageShell";
import { NewMatchButton } from "./NewMatchButton";
import { MatchList } from "./MatchList";

export function MatchHistoryView() {
  const { matches, loading, error } = useMatches();

  return (
    <PageShell>
      <header className="mb-8 text-center">
        <p className="font-arcade text-[10px] uppercase tracking-[0.4em] text-cyan-400 sm:text-xs">
          Every game ever
        </p>
        <h1 className="mt-2 font-arcade text-2xl uppercase text-fuchsia-300 sm:text-4xl">
          Match History
        </h1>
      </header>

      <main className="flex flex-1 flex-col gap-6">
        <div className="flex justify-center">
          <NewMatchButton />
        </div>

        {error && (
          <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-center text-sm text-red-300">
            {error}
          </p>
        )}

        {loading ? (
          <p className="py-10 text-center font-arcade text-xs uppercase tracking-widest text-zinc-500">
            Loading matches…
          </p>
        ) : matches.length === 0 ? (
          <p className="py-10 text-center text-sm text-zinc-500">
            No matches recorded yet. Start one to fill the history!
          </p>
        ) : (
          <>
            <p className="text-center font-arcade text-[10px] uppercase tracking-widest text-zinc-500">
              {matches.length} match{matches.length === 1 ? "" : "es"} recorded
            </p>
            <MatchList matches={matches} />
          </>
        )}
      </main>
    </PageShell>
  );
}
