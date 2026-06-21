import liff from "@line/liff";
import type { LineAuthResponse, Session } from "@/@types";
import { env } from "@/configs/env";
import { apiPost } from "@/services/api";
import { setSession } from "@/services/session";

/**
 * LINE LIFF login. The flow is:
 *   1. `liff.init({ liffId })`
 *   2. ensure the user is logged into LINE (`liff.login()` redirects if not)
 *   3. read the LINE ID token (`liff.getIDToken()`)
 *   4. exchange it at `POST /api/auth/line` for our own session
 *
 * Dev bypass: when no `VITE_LIFF_ID` is configured (a normal desktop browser,
 * not the LINE in-app webview) we skip LINE entirely and fabricate a session so
 * the app is usable during development without LINE or a backend.
 */

/** A redirect away to the LINE login page is in progress — not a real failure. */
export const LIFF_REDIRECTING = "liff-redirecting-to-login";

/** Whether real LIFF can run. Without a liff id we can't init, so we bypass. */
export function isLiffEnabled(): boolean {
  return Boolean(env.liffId);
}

let initPromise: Promise<void> | null = null;

/** `liff.init` is idempotent here — we only ever run it once per page load. */
function ensureInit(): Promise<void> {
  if (!initPromise) {
    initPromise = liff.init({ liffId: env.liffId });
  }

  return initPromise;
}

/** Get a LINE ID token, triggering the login redirect if the user isn't signed in. */
async function getLineIdToken(): Promise<string> {
  await ensureInit();

  if (!liff.isLoggedIn()) {
    // Redirects the browser to LINE login; this page reloads on return.
    liff.login();
    throw new Error(LIFF_REDIRECTING);
  }

  const idToken = liff.getIDToken();
  if (!idToken) throw new Error("LINE id token unavailable");

  return idToken;
}

/**
 * Authenticate with LINE and persist the resulting session. Throws
 * `LIFF_REDIRECTING` when it has handed off to the LINE login page (the caller
 * should keep showing the loading state until the page reloads).
 */
export async function loginWithLine(): Promise<Session> {
  const credential = isLiffEnabled() ? await getLineIdToken() : "Credential";
  const res = await apiPost<LineAuthResponse>("/api/auth/line", { credential });
  const session: Session = { accessToken: res.accessToken, user: res.user };
  setSession(session);

  return session;
}
