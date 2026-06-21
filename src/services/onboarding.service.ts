import type { OnboardingData, UserProfile } from "@/@types";
import { Gender } from "@/enums";
import { getZodiacSign } from "@/utils/zodiac";
import { formatThaiDate } from "@/utils/thaiDate";

/**
 * Stubbed onboarding backend. In place of a real API we persist the profile to
 * localStorage so the answer survives reloads and the rest of the app (home
 * greeting, daily horoscope, route guard) can read it back.
 */
const STORAGE_KEY = "mutelu.onboarding.v1";

const wait = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));

/** Avatar gradient picked from the chosen gender (no photo upload at onboarding). */
const AVATAR_BY_GENDER: Record<Gender, string> = {
  [Gender.Female]: "linear-gradient(135deg,#e8943a,#b5485a)",
  [Gender.Male]: "linear-gradient(135deg,#7a5cc4,#4a2f8f)",
  [Gender.Other]: "linear-gradient(135deg,#3e7c6a,#245c4e)",
};

export function getStoredOnboarding(): OnboardingData | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as OnboardingData) : null;
  } catch {
    return null;
  }
}

export function isOnboarded(): boolean {
  return getStoredOnboarding() !== null;
}

export async function submitOnboarding(data: OnboardingData): Promise<OnboardingData> {
  await wait(); // simulate the network round-trip
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  return data;
}

export function clearOnboarding(): void {
  localStorage.removeItem(STORAGE_KEY);
}

/** Derive the home/profile UserProfile shape from a saved onboarding answer. */
export function toUserProfile(data: OnboardingData): UserProfile {
  const sign = getZodiacSign(data.birthDate);
  return {
    name: data.name,
    zodiacLabel: sign.label,
    zodiacGlyph: sign.glyph,
    avatarGradient: AVATAR_BY_GENDER[data.gender],
    birthLabel: formatThaiDate(data.birthDate),
  };
}
