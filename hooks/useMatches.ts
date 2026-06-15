"use client";

import { useEffect, useState } from "react";
import type { Match } from "@/types/game";
import { subscribeToMatches } from "@/lib/matches";
import { computeStandings, getLeader, type Standing } from "@/lib/standings";

interface MatchesState {
  matches: Match[];
  loading: boolean;
  error: string | null;
}

export function useMatches() {
  const [state, setState] = useState<MatchesState>({
    matches: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const unsubscribe = subscribeToMatches(
      (matches) => setState({ matches, loading: false, error: null }),
      (error) => setState({ matches: [], loading: false, error: error.message }),
    );
    return unsubscribe;
  }, []);

  const standings: Standing[] = computeStandings(state.matches);

  return {
    ...state,
    standings,
    leader: getLeader(standings),
  };
}
