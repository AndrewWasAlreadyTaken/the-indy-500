import {
  type FormationType,
  type LiveState,
  type Match,
  type MatchEvent,
  type PlayerKey,
  type PlayerName,
  type RackState,
  type Score,
} from "@/types/game";
import { PLAYERS, otherKey } from "@/lib/players";
import { formationLabel } from "@/lib/formations";

export function initialRack(cups: number): RackState {
  return { formation: "triangle", cups: Array.from({ length: cups }, () => false) };
}

export function initialLiveState(startingCups: number): LiveState {
  return {
    player1: initialRack(startingCups),
    player2: initialRack(startingCups),
  };
}

/** Cups still standing in a rack. */
export function remainingInRack(rack: RackState): number {
  return rack.cups.reduce((total, hit) => (hit ? total : total + 1), 0);
}

export function scoreOf(live: LiveState): Score {
  return {
    player1: remainingInRack(live.player1),
    player2: remainingInRack(live.player2),
  };
}

/** Sink the cup at `cupIndex` on `player`'s rack. Returns a new LiveState. */
export function applyHit(
  live: LiveState,
  player: PlayerKey,
  cupIndex: number,
): LiveState {
  const rack = live[player];
  if (cupIndex < 0 || cupIndex >= rack.cups.length || rack.cups[cupIndex]) {
    return live;
  }
  const cups = rack.cups.slice();
  cups[cupIndex] = true;
  return { ...live, [player]: { ...rack, cups } };
}

/** Rerack the still-standing cups on `player`'s side into a new formation. */
export function applyFormation(
  live: LiveState,
  player: PlayerKey,
  formation: FormationType,
): LiveState {
  const rack = live[player];
  const remaining = remainingInRack(rack);
  return {
    ...live,
    [player]: {
      formation,
      cups: Array.from({ length: remaining }, () => false),
    },
  };
}

export function applyEvent(live: LiveState, event: MatchEvent): LiveState {
  switch (event.type) {
    case "cup_hit":
      return applyHit(live, event.player, event.cupIndex);
    case "formation_change":
      return applyFormation(live, event.player, event.formation);
    case "match_start":
    default:
      return live;
  }
}

/** Rebuild the live cup layout purely from the event log. */
export function reconstruct(startingCups: number, events: MatchEvent[]): LiveState {
  return events.reduce(applyEvent, initialLiveState(startingCups));
}

/** A cup is sunk by the opponent of the rack's owner. */
export function scorerOf(defender: PlayerKey): PlayerName {
  return PLAYERS[otherKey(defender)].name;
}

export function defenderName(defender: PlayerKey): PlayerName {
  return PLAYERS[defender].name;
}

/** The player whose opponent has run out of cups, or null if nobody has yet. */
export function suggestedWinner(live: LiveState): PlayerName | null {
  const score = scoreOf(live);
  if (score.player1 === 0 && score.player2 > 0) return PLAYERS.player2.name;
  if (score.player2 === 0 && score.player1 > 0) return PLAYERS.player1.name;
  return null;
}

export interface TimelineEntry {
  index: number;
  at: number;
  score: Score;
  label: string;
  kind: MatchEvent["type"];
}

export function describeEvent(event: MatchEvent): string {
  switch (event.type) {
    case "match_start":
      return "Match started — racks set";
    case "cup_hit":
      return `${scorerOf(event.player)} sank ${defenderName(event.player)}'s cup`;
    case "formation_change":
      return `${defenderName(event.player)} reracked → ${formationLabel(event.formation)}`;
    default:
      return "Unknown event";
  }
}

export function toTimeline(events: MatchEvent[]): TimelineEntry[] {
  return events.map((event, index) => ({
    index,
    at: event.at,
    score: event.score,
    label: describeEvent(event),
    kind: event.type,
  }));
}

/** True when a match has no recorded action beyond the kickoff. */
export function isUntouched(match: Match): boolean {
  return match.events.every((e) => e.type === "match_start");
}
