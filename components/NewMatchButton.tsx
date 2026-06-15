"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { createMatch } from "@/lib/matches";
import { useAuth } from "./AuthProvider";

interface NewMatchButtonProps {
  variant?: "primary" | "ghost";
}

export function NewMatchButton({ variant = "primary" }: NewMatchButtonProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { authenticated } = useAuth();
  const [creating, setCreating] = useState(false);

  const start = async () => {
    if (creating) return;
    if (!authenticated) {
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }
    setCreating(true);
    try {
      const id = await createMatch();
      router.push(`/match/${id}`);
    } catch (error) {
      setCreating(false);
      window.alert(
        `Could not start a match: ${error instanceof Error ? error.message : "unknown error"}`,
      );
    }
  };

  const base =
    "rounded-full px-8 py-3 font-arcade text-xs uppercase tracking-widest transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-50";
  const styles =
    variant === "primary"
      ? "border-2 border-fuchsia-400 bg-fuchsia-500/15 text-fuchsia-200 hover:bg-fuchsia-500/25 hover:shadow-[0_0_28px_rgba(217,70,239,0.45)]"
      : "border border-zinc-700 text-zinc-200 hover:border-fuchsia-300/60 hover:text-fuchsia-100";

  return (
    <button
      type="button"
      onClick={start}
      disabled={creating}
      className={`${base} ${styles}`}
    >
      {creating ? "Starting…" : authenticated ? "+ New match" : "Sign in to play"}
    </button>
  );
}
