import type { Reader, DailyHoroscope, UserProfile } from "@/@types";
import { ReaderStatus } from "@/enums";
import { getStoredOnboarding, toUserProfile } from "@/services/onboarding.service";

const READERS: Reader[] = [
  {
    id: "ajarn-som",
    name: "อาจารย์ส้ม",
    specialty: "ไพ่ยิปซี",
    rating: 4.9,
    reviewCount: 320,
    status: ReaderStatus.Online,
    priceCredits: 199,
    avatarGradient: "linear-gradient(135deg,#e8943a,#b5485a)",
  },
  {
    id: "mor-lak",
    name: "หมอลักษณ์",
    specialty: "โหราศาสตร์",
    rating: 4.8,
    reviewCount: 210,
    status: ReaderStatus.Offline,
    priceCredits: 299,
    avatarGradient: "linear-gradient(135deg,#7a5cc4,#4a2f8f)",
  },
  {
    id: "mae-mor-pang",
    name: "แม่หมอแป้ง",
    specialty: "ความรัก",
    rating: 5.0,
    reviewCount: 540,
    status: ReaderStatus.Online,
    priceCredits: 159,
    avatarGradient: "linear-gradient(135deg,#3e7c6a,#245c4e)",
  },
];

const SPECIALTIES = ["ความรัก", "ไพ่ยิปซี", "ลายมือ", "โหราศาสตร์"];

const USER: UserProfile = {
  name: "มะลิ",
  zodiacLabel: "ราศีสิงห์",
  zodiacGlyph: "♌",
  avatarGradient: "linear-gradient(135deg,#e8943a,#b5485a)",
};

const DAILY: DailyHoroscope = {
  zodiacLabel: "ราศีสิงห์",
  zodiacGlyph: "♌",
  dateLabel: "21 มิ.ย.",
  forecast: "การงานรุ่ง มีผู้ใหญ่ให้การสนับสนุน เรื่องรักสดใส...",
  luckyColor: "ทอง",
  luckyNumbers: "3 · 7",
};

const wait = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchReaders(): Promise<Reader[]> {
  await wait();
  return READERS;
}

export async function fetchReader(id: string): Promise<Reader> {
  await wait();
  const reader = READERS.find((r) => r.id === id);
  if (!reader) throw new Error(`Reader not found: ${id}`);
  return reader;
}

export function fetchSpecialties(): string[] {
  return SPECIALTIES;
}

export async function fetchUser(): Promise<UserProfile> {
  await wait(150);
  const saved = getStoredOnboarding();
  return saved ? toUserProfile(saved) : USER;
}

export async function fetchDailyHoroscope(): Promise<DailyHoroscope> {
  await wait(150);
  const profile = getStoredOnboarding();
  if (!profile) return DAILY;
  // Personalise the forecast header to the onboarded user's sign.
  const { zodiacLabel, zodiacGlyph } = toUserProfile(profile);
  return { ...DAILY, zodiacLabel, zodiacGlyph };
}
