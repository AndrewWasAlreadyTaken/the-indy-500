# The Indy 500 — Beer Pong Match Tracker

A match tracking system for the ongoing beer pong championship between **Csocsesz** and **Hege**.
Every game is recorded cup-by-cup, stored permanently in **Firebase Firestore**, and can be replayed
later to see exactly how it unfolded. The leaderboard is always derived from match results — totals
are never stored directly.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How it works

### Leaderboard

Each player has a configurable number of historical wins. The current score is calculated as:

```
current score = starting wins + matches won in Firebase
```

Configure the starting wins in [`lib/players.ts`](lib/players.ts):

```ts
const player1 = { name: "Csocsesz", startingWins: 0 }; // X
const player2 = { name: "Hege", startingWins: 0 };     // Y
```

### Recording a match

1. Press **New match** — a document with a unique id is created in the `matches` collection and
   you're taken to the live Match View (`/match/[id]`).
2. Each player defends a rack of cups. Tap a cup when it's sunk: it greys out and the score updates.
3. Cups can be **reracked** into a new formation (Triangle, Diamond, Line, Custom) at any point.
4. Every cup hit and formation change is appended to the match's event timeline together with the
   score at that moment.
5. When the game is over, **declare the winner**. The match is saved and the leaderboard updates
   automatically by counting wins.

### Reviewing matches

- `/history` lists every match (date, winner, final score, id).
- Clicking a match opens the replay: the final state of the table, the full event timeline, and the
  score progression throughout the game.

## Data model

Each match is one document in the `matches` collection:

```ts
{
  id: string;
  createdAt: Timestamp;
  completedAt: Timestamp | null;
  player1: "Csocsesz";
  player2: "Hege";
  status: "in_progress" | "completed";
  winner: "Csocsesz" | "Hege" | null;
  events: MatchEvent[];          // match_start | cup_hit | formation_change (each with a score snapshot)
  finalScore: { player1: number; player2: number };
  liveState: LiveState;          // current/final cup layout per player (used for resume + replay)
  startingCups: number;
}
```

The live cup layout is fully reconstructable from `events` (see [`lib/match-engine.ts`](lib/match-engine.ts)),
so the timeline is the source of truth for how a game played out.

## Project structure

- `firebase/config.ts` — Firebase app + Firestore initialization.
- `lib/` — players config, formations, scoring/standings, the match engine, and the Firestore data layer.
- `hooks/` — realtime subscriptions for the match list and a single match.
- `components/` — UI: standings, cup rack, recorder, replay, timeline, history.
- `app/` — routes: `/` (standings), `/history`, `/match/[id]`.

## Firestore rules

The app talks to Firestore directly from the browser using the client SDK. For a quick private
deployment you can use open rules (anyone with the URL can read/write):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /matches/{matchId} {
      allow read, write: if true;
    }
  }
}
```

Tighten these (e.g. behind Firebase Auth) before exposing the app publicly.
