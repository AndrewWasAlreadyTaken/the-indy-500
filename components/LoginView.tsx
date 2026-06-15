"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "./AuthProvider";
import { PageShell } from "./PageShell";
import { LoginForm } from "./LoginForm";

function safeRedirect(target: string | null): string {
  // Only allow same-app paths to avoid open-redirects.
  if (target && target.startsWith("/") && !target.startsWith("//")) {
    return target;
  }
  return "/";
}

export function LoginView() {
  const router = useRouter();
  const params = useSearchParams();
  const redirect = safeRedirect(params.get("redirect"));
  const { authenticated, ready } = useAuth();

  useEffect(() => {
    if (ready && authenticated) router.replace(redirect);
  }, [ready, authenticated, redirect, router]);

  return (
    <PageShell>
      <div className="flex flex-1 items-center justify-center py-12">
        <LoginForm onSuccess={() => router.replace(redirect)} />
      </div>
    </PageShell>
  );
}
