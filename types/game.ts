import type { Timestamp } from "firebase/firestore";

/** Number of cups each player defends at the start of a match. */
export const STARTING_CUPS = 10;

export type PlayerKey = "player1" | "player2";
export type PlayerName = "Csocsesz" | "Hege";

/** Visual arrangements the remaining cups can be reracked into. */
export type FormationType = "triangle" | "diamond" | "line" | "custom";

/** Remaining cups for each player at a given point in time. */
export interface Score {
  player1: number;
  player2: number;
}

/** The live cup layout for a single player's side of the table. */
export interface RackState {
  formation: FormationType;
  /** One entry per cup in the current formation. `true` means the cup is sunk. */
  cups: boolean[];
}

export interface LiveState {
  player1: RackState;
  player2: RackState;
}

export type MatchEvent =
  | { type: "match_start"; at: number; score: Score }
  | {
      type: "cup_hit";
      at: number;
      /** Whose cup was sunk (the defender who loses a cup). */
      player: PlayerKey;
      cupIndex: number;
      score: Score;
    }
  | {
      type: "formation_change";
      at: number;
      /** Whose rack was rearranged. */
      player: PlayerKey;
      formation: FormationType;
      /** Number of cups in the new formation. */
      cups: number;
      score: Score;
    };

export type MatchStatus = "in_progress" | "completed";

/** A single beer pong game, stored as one document in the `matches` collection. */
export interface Match {
  id: string;
  createdAt: Timestamp | null;
  completedAt: Timestamp | null;
  player1: PlayerName;
  player2: PlayerName;
  status: MatchStatus;
  winner: PlayerName | null;
  events: MatchEvent[];
  finalScore: Score;
  /** Current (or final) cup layout for both players. Used to resume and to replay the final table. */
  liveState: LiveState;
  startingCups: number;
}
