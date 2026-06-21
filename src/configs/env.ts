/**
 * Centralised access to the Vite-injected environment. Keeping it in one place
 * means feature code never reads `import.meta.env` directly and the dev-bypass
 * decision (no LIFF id configured) lives next to the values that drive it.
 */
export const env = {
  /** LINE LIFF app id. Empty in local dev → auth falls back to a dev session. */
  liffId: import.meta.env.VITE_LIFF_ID ?? "",
  /** Backend base URL. Empty → same origin (requests go through the Vite proxy). */
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? "",
};
