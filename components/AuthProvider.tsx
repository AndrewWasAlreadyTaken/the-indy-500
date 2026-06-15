"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AUTH_STORAGE_KEY, verifyCredentials } from "@/lib/auth";

interface AuthContextValue {
  /** Whether the static credentials have been provided this session. */
  authenticated: boolean;
  /** True once the persisted auth state has been read from storage. */
  ready: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setAuthenticated(window.localStorage.getItem(AUTH_STORAGE_KEY) === "1");
    } catch {
      setAuthenticated(false);
    }
    setReady(true);
  }, []);

  const login = useCallback((username: string, password: string) => {
    if (!verifyCredentials(username, password)) return false;
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, "1");
    } catch {
      // Ignore storage failures; session stays in memory.
    }
    setAuthenticated(true);
    return true;
  }, []);

  const logout = useCallback(() => {
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage failures.
    }
    setAuthenticated(false);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ authenticated, ready, login, logout }),
    [authenticated, ready, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
