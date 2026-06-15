import type { PlayerKey, PlayerName } from "@/types/game";

export interface PlayerConfig {
  key: PlayerKey;
  name: PlayerName;
  /** Wins already accumulated before this app started tracking matches. */
  startingWins: number;
}

// The competition is ongoing and already has historical results.
// Adjust the `startingWins` values below to seed the leaderboard.
const player1: PlayerConfig = {
  key: "player1",
  name: "Csocsesz",
  startingWins: 62, // X — configurable
};

const player2: PlayerConfig = {
  key: "player2",
  name: "Hege",
  startingWins: 49, // Y — configurable
};

export const PLAYERS = { player1, player2 } as const;

export const PLAYER_LIST: PlayerConfig[] = [player1, player2];

export function playerByName(name: PlayerName): PlayerConfig {
  return name === player1.name ? player1 : player2;
}

export function otherKey(key: PlayerKey): PlayerKey {
  return key === "player1" ? "player2" : "player1";
}
