import type { Match } from "@/types/game";
import { PLAYER_LIST, type PlayerConfig } from "@/lib/players";

export interface Standing {
  player: PlayerConfig;
  startingWins: number;
  matchWins: number;
  totalScore: number;
}

/**
 * Leaderboard score = starting wins + matches won in Firebase.
 * Totals are always derived from completed match results, never stored directly.
 */
export function computeStandings(matches: Match[]): Standing[] {
  return PLAYER_LIST.map((player) => {
    const matchWins = matches.filter(
      (m) => m.status === "completed" && m.winner === player.name,
    ).length;

    return {
      player,
      startingWins: player.startingWins,
      matchWins,
      totalScore: player.startingWins + matchWins,
    };
  });
}

export type LeaderStatus =
  | { type: "leading"; standing: Standing; margin: number }
  | { type: "tied"; standing: Standing };

export function getLeader(standings: Standing[]): LeaderStatus {
  const [a, b] = standings;
  if (a.totalScore === b.totalScore) return { type: "tied", standing: a };
  const leader = a.totalScore > b.totalScore ? a : b;
  const trailer = a.totalScore > b.totalScore ? b : a;
  return {
    type: "leading",
    standing: leader,
    margin: leader.totalScore - trailer.totalScore,
  };
}
