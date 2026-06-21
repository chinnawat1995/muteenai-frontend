import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import th from "./locales/th.json";

/**
 * Thai is the primary (and currently only) locale. The infrastructure is wired
 * so an EN bundle can be added later without touching components — see handoff
 * "i18n: Thai is primary … allow future EN".
 */
export const defaultNS = "translation";
export const resources = {
  th: { translation: th },
} as const;

i18n.use(initReactI18next).init({
  resources,
  lng: "th",
  fallbackLng: "th",
  defaultNS,
  interpolation: { escapeValue: false },
});

export default i18n;
