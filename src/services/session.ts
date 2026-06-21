import type { Session } from "@/@types";

/**
 * Login session storage. Kept separate from `api.ts` and `auth.service.ts` so
 * the api client can read the access token without importing the auth service
 * (which would create a circular dependency).
 */
const STORAGE_KEY = "mutelu.session.v1";

export function getSession(): Session | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function setSession(session: Session): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getAccessToken(): string | null {
  return getSession()?.accessToken ?? null;
}

export function isAuthenticated(): boolean {
  return getSession() !== null;
}
