import axios from "axios";
import { env } from "@/configs/env";
import { getAccessToken } from "@/services/session";

/**
 * Shared axios instance. Base URL is empty in dev → requests are same-origin and
 * handled by the Vite proxy. A request interceptor attaches the bearer token
 * whenever a session exists.
 */
export const api = axios.create({
  baseURL: env.apiBaseUrl,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

/** POST helper returning the parsed response body. */
export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const res = await api.post<T>(path, body);
  return res.data;
}
