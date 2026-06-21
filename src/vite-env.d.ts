/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** LINE LIFF app id. When empty, the app falls back to a dev session (no LINE). */
  readonly VITE_LIFF_ID?: string;
  /** Base URL for the backend API. Empty = same origin (use the Vite dev proxy). */
  readonly VITE_API_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
