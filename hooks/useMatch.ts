"use client";

import { useEffect, useState } from "react";
import type { Match } from "@/types/game";
import { subscribeToMatch } from "@/lib/matches";

interface MatchState {
  match: Match | null;
  loading: boolean;
  error: string | null;
}

export function useMatch(id: string) {
  const [state, setState] = useState<MatchState>({
    match: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    setState({ match: null, loading: true, error: null });
    const unsubscribe = subscribeToMatch(
      id,
      (match) => setState({ match, loading: false, error: null }),
      (error) => setState({ match: null, loading: false, error: error.message }),
    );
    return unsubscribe;
  }, [id]);

  return state;
}
