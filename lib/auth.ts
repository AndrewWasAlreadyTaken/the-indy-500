// Static credentials for gating match creation/recording.
//
// NOTE: these live in the client bundle, so this is *not* real security — it
// only keeps casual visitors from starting/recording matches. Swap this for a
// proper auth provider (e.g. Firebase Auth) before relying on it publicly.
export const AUTH_CREDENTIALS = {
  username: "admin",
  password: "indy500",
};

export const AUTH_STORAGE_KEY = "indy-500-auth";

export function verifyCredentials(username: string, password: string): boolean {
  return (
    username.trim() === AUTH_CREDENTIALS.username &&
    password === AUTH_CREDENTIALS.password
  );
}
