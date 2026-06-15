"use client";

import { useState, type FormEvent } from "react";
import { useAuth } from "./AuthProvider";

interface LoginFormProps {
  title?: string;
  subtitle?: string;
  /** Called after a successful login (e.g. to redirect). */
  onSuccess?: () => void;
}

export function LoginForm({
  title = "Sign in",
  subtitle = "Enter the crew credentials to record matches.",
  onSuccess,
}: LoginFormProps) {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (login(username, password)) {
      setError(null);
      onSuccess?.();
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-sm flex-col gap-4 rounded-2xl border-2 border-fuchsia-500/40 bg-black/40 p-6 shadow-[0_0_30px_rgba(217,70,239,0.15)]"
    >
      <div className="text-center">
        <h2 className="font-arcade text-sm uppercase tracking-[0.3em] text-fuchsia-300">
          {title}
        </h2>
        <p className="mt-2 text-xs text-zinc-400">{subtitle}</p>
      </div>

      <label className="flex flex-col gap-1">
        <span className="font-arcade text-[9px] uppercase tracking-widest text-zinc-500">
          Username
        </span>
        <input
          type="text"
          value={username}
          autoComplete="username"
          onChange={(e) => setUsername(e.target.value)}
          className="rounded-lg border border-zinc-700 bg-black/60 px-3 py-2 text-sm text-white outline-none focus:border-fuchsia-400"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="font-arcade text-[9px] uppercase tracking-widest text-zinc-500">
          Password
        </span>
        <input
          type="password"
          value={password}
          autoComplete="current-password"
          onChange={(e) => setPassword(e.target.value)}
          className="rounded-lg border border-zinc-700 bg-black/60 px-3 py-2 text-sm text-white outline-none focus:border-fuchsia-400"
        />
      </label>

      {error && (
        <p className="text-center text-xs text-red-300" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="rounded-full border-2 border-fuchsia-400 bg-fuchsia-500/15 px-6 py-2.5 font-arcade text-[10px] uppercase tracking-widest text-fuchsia-200 transition-all hover:bg-fuchsia-500/25 hover:shadow-[0_0_24px_rgba(217,70,239,0.45)] active:scale-95"
      >
        Sign in
      </button>
    </form>
  );
}
