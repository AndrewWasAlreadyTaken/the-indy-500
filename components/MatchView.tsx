"use client";

import Link from "next/link";
import { useMatch } from "@/hooks/useMatch";
import { PageShell } from "./PageShell";
import { MatchRecorder } from "./MatchRecorder";
import { MatchReplay } from "./MatchReplay";
import { RequireAuth } from "./RequireAuth";

interface MatchViewProps {
  id: string;
}

export function MatchView({ id }: MatchViewProps) {
  const { match, loading, error } = useMatch(id);

  return (
    <PageShell>
      {loading && (
        <p className="py-20 text-center font-arcade text-xs uppercase tracking-widest text-zinc-500">
          Loading match…
        </p>
      )}

      {!loading && error && (
        <p className="py-20 text-center text-sm text-red-300">{error}</p>
      )}

      {!loading && !error && !match && (
        <div className="py-20 text-center">
          <p className="font-arcade text-sm uppercase tracking-widest text-zinc-400">
            Match not found
          </p>
          <Link
            href="/history"
            className="mt-4 inline-block text-cyan-400 underline-offset-2 hover:underline"
          >
            Back to history
          </Link>
        </div>
      )}

      {!loading && match && (
        match.status === "completed" ? (
          <MatchReplay match={match} />
        ) : (
          <RequireAuth
            title="Sign in to record"
            subtitle="Recording this match requires the crew credentials."
          >
            <MatchRecorder match={match} />
          </RequireAuth>
        )
      )}
    </PageShell>
  );
}
