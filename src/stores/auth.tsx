import { createContext, type ReactNode, use, useState } from "react";
import { api } from "@/lib/api";
import type { AuthResponse } from "@/types";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setTokenState] = useState<string | null>(() => getToken());

  const authenticate = async (
    endpoint: "login" | "register",
    email: string,
    password: string,
  ) => {
    const res = await api.post<AuthResponse>(`/auth/${endpoint}`, {
      email,
      password,
    });

    setToken(res.token);
    setTokenState(res.token);
  };

  const login = async (email: string, password: string) =>
    authenticate("login", email, password);

  const register = async (email: string, password: string) =>
    authenticate("register", email, password);

  const logout = () => {
    setToken(null);
    setTokenState(null);
  };

  const value = {
    token,
    isAuthenticated: Boolean(token),
    login,
    register,
    logout,
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth(): AuthContextValue {
  const ctx = use(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return ctx;
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

function setToken(token: string | null): void {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

const TOKEN_KEY = "auth_token";

const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthContextValue {
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
}
