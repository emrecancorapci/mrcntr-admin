import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ErrorResponse } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const API_URL = (import.meta.env.VITE_API_URL as string) || "";

async function request<T>(
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
  path: string,
  body?: unknown, // Allow flexible object types
  token?: string,
): Promise<T> {
  const headers: Record<string, string> = {};

  if (token) {
    headers.Authorization = `Bearer ${token}`; // Fixed typo and property name
  }

  const config: RequestInit = {
    method,
    headers,
  };

  // Only attach content-type and body if we actually have data and it's not a GET request
  if (body && method !== "GET") {
    headers["Content-Type"] = "application/json";
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_URL}/api/v1/${path}`, config);

  const isJson = response.headers
    .get("content-type")
    ?.includes("application/json");
  const data = isJson ? ((await response.json()) as T) : undefined;

  if (!response.ok) {
    const errorResponse = data as ErrorResponse | undefined;
    const errorMessage =
      errorResponse?.errors.join(", ") ||
      `HTTP error! status: ${String(response.status)}`;

    throw new Error(errorMessage);
  }

  return data as T;
}

export const api = {
  get: <T>(path: string, token?: string) =>
    request<T>("GET", path, undefined, token),

  post: <T>(path: string, body: unknown, token?: string) =>
    request<T>("POST", path, body, token),

  put: <T>(path: string, body: unknown, token?: string) =>
    request<T>("PUT", path, body, token),

  patch: <T>(path: string, body: unknown, token?: string) =>
    request<T>("PATCH", path, body, token),

  del: <T>(path: string, token?: string) =>
    request<T>("DELETE", path, undefined, token),
};
