"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "./AuthProvider";

export function AuthControls() {
  const pathname = usePathname();
  const { authenticated, ready, logout } = useAuth();

  if (!ready) return null;

  if (authenticated) {
    return (
      <button
        type="button"
        onClick={logout}
        className="rounded-full border border-zinc-700 px-4 py-2 font-arcade text-[10px] uppercase tracking-wider text-zinc-300 transition-all hover:border-zinc-500 hover:text-white sm:text-xs"
      >
        Log out
      </button>
    );
  }

  return (
    <Link
      href={`/login?redirect=${encodeURIComponent(pathname)}`}
      className="rounded-full border border-zinc-700 px-4 py-2 font-arcade text-[10px] uppercase tracking-wider text-zinc-300 transition-all hover:border-zinc-500 hover:text-white sm:text-xs"
    >
      Log in
    </Link>
  );
}
