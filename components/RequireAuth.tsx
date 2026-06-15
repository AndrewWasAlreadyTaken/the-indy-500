"use client";

import { useAuth } from "./AuthProvider";
import { LoginForm } from "./LoginForm";

interface RequireAuthProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

/** Renders `children` only when authenticated; otherwise shows a login form. */
export function RequireAuth({ children, title, subtitle }: RequireAuthProps) {
  const { authenticated, ready } = useAuth();

  if (!ready) {
    return (
      <p className="py-20 text-center font-arcade text-xs uppercase tracking-widest text-zinc-500">
        Checking access…
      </p>
    );
  }

  if (!authenticated) {
    return (
      <div className="py-12">
        <LoginForm title={title} subtitle={subtitle} />
      </div>
    );
  }

  return <>{children}</>;
}
