import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/firebase/config";
import {
  STARTING_CUPS,
  type LiveState,
  type Match,
  type MatchEvent,
  type PlayerName,
  type Score,
} from "@/types/game";
import { PLAYERS } from "@/lib/players";
import { initialLiveState, scoreOf } from "@/lib/match-engine";

const COLLECTION = "matches";

function matchesCollection() {
  return collection(db, COLLECTION);
}

function matchDoc(id: string) {
  return doc(db, COLLECTION, id);
}

/** Creates a new in-progress match document and returns its generated id. */
export async function createMatch(): Promise<string> {
  const ref = doc(matchesCollection());
  const live = initialLiveState(STARTING_CUPS);
  const startEvent: MatchEvent = {
    type: "match_start",
    at: Date.now(),
    score: scoreOf(live),
  };

  await setDoc(ref, {
    id: ref.id,
    createdAt: serverTimestamp(),
    completedAt: null,
    player1: PLAYERS.player1.name,
    player2: PLAYERS.player2.name,
    status: "in_progress",
    winner: null,
    events: [startEvent],
    finalScore: scoreOf(live),
    liveState: live,
    startingCups: STARTING_CUPS,
  });

  return ref.id;
}

export function subscribeToMatches(
  onData: (matches: Match[]) => void,
  onError?: (error: Error) => void,
): () => void {
  const q = query(matchesCollection(), orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snapshot) => onData(snapshot.docs.map((d) => d.data() as Match)),
    (error) => onError?.(error),
  );
}

export function subscribeToMatch(
  id: string,
  onData: (match: Match | null) => void,
  onError?: (error: Error) => void,
): () => void {
  return onSnapshot(
    matchDoc(id),
    (snapshot) => onData(snapshot.exists() ? (snapshot.data() as Match) : null),
    (error) => onError?.(error),
  );
}

/** Persists in-progress recording state (events + derived score/layout). */
export async function saveProgress(
  id: string,
  events: MatchEvent[],
  liveState: LiveState,
  finalScore: Score,
): Promise<void> {
  await updateDoc(matchDoc(id), { events, liveState, finalScore });
}

export async function completeMatch(
  id: string,
  winner: PlayerName,
  events: MatchEvent[],
  liveState: LiveState,
  finalScore: Score,
): Promise<void> {
  await updateDoc(matchDoc(id), {
    status: "completed",
    winner,
    completedAt: serverTimestamp(),
    events,
    liveState,
    finalScore,
  });
}

export async function deleteMatch(id: string): Promise<void> {
  await deleteDoc(matchDoc(id));
}
