import type {
  Gender,
  Interest,
  PaymentMethod,
  PlaceStatus,
  ReaderStatus,
  TransactionType,
} from "@/enums";

export interface PlaceReview {
  id: string;
  author: string;
  avatarGradient: string;
  rating: number;
  timeAgo: string;
  text: string;
}

export interface PlaceOffering {
  name: string;
  sub: string;
  gradient: string;
}

export interface Place {
  id: string;
  name: string;
  /** longer ceremonial name shown on the detail page */
  fullName: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  status: PlaceStatus;
  /** e.g. "18:00" */
  closesAt: string;
  openAt: string;
  /** on-site entry fee in baht (paid at the temple, NOT credits) */
  entryFeeBaht: number;
  shrineCount: number;
  categories: string[];
  /** purpose tags shown as colored chips */
  tags: { label: string; tone: "saffron" | "violet" | "green" }[];
  about: string;
  howToPray: string[];
  offerings: PlaceOffering[];
  address: string;
  reviews: PlaceReview[];
  /** warm gradient placeholder until real photography is supplied */
  heroGradient: string;
  photoGradients: string[];
  photoCount: number;
}

export interface Reader {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviewCount: number;
  status: ReaderStatus;
  /** price per session, in in-app credits (never baht) */
  priceCredits: number;
  avatarGradient: string;
}

export interface DailyHoroscope {
  zodiacLabel: string;
  zodiacGlyph: string;
  dateLabel: string;
  forecast: string;
  luckyColor: string;
  luckyNumbers: string;
}

export interface UserProfile {
  name: string;
  zodiacLabel: string;
  zodiacGlyph: string;
  avatarGradient: string;
  /** Thai-formatted birth date with Buddhist-era year, e.g. "12 ส.ค. 2542" */
  birthLabel?: string;
}

/** A top-up package shown in the wallet grid. */
export interface CreditPackage {
  id: string;
  credits: number;
  priceTHB: number;
  /** bonus fraction, e.g. 0.08 for +8% */
  bonusPct: number;
  popular: boolean;
}

export interface CreditTransaction {
  id: string;
  type: TransactionType;
  title: string;
  /** display string, e.g. "21 มิ.ย. · 14:20" */
  datetime: string;
  /** signed credits (negative for spend) */
  amount: number;
}

export interface Wallet {
  balance: number;
  transactions: CreditTransaction[];
}

/** Result of confirming a top-up in the sheet. */
export interface TopUpRequest {
  pkg: CreditPackage;
  method: PaymentMethod;
}

export interface ProfileStat {
  key: string;
  value: number;
}

/** Western sun sign (ราศี) derived from the user's birth date. */
export interface ZodiacSign {
  key: string;
  label: string;
  glyph: string;
}

/** Thai year animal (ปีนักษัตร) derived from the user's birth year. */
export interface ZodiacAnimal {
  key: string;
  label: string;
  emoji: string;
}

/** Authenticated LINE user as returned by the backend after token exchange. */
export interface AuthUser {
  /** backend user id */
  id: string;
  /** LINE `sub` / user id */
  lineUserId: string;
  displayName: string;
  pictureUrl?: string;
}

/** Backend response for `POST /api/auth/line`. */
export interface LineAuthResponse {
  accessToken: string;
  user: AuthUser;
}

/** Persisted login session (backend access token + the user it belongs to). */
export interface Session {
  accessToken: string;
  user: AuthUser;
}

/** Collected during onboarding and persisted via the mock service. */
export interface OnboardingData {
  name: string;
  gender: Gender;
  /** ISO date, yyyy-MM-dd */
  birthDate: string;
  interests: Interest[];
  /** opted into the daily horoscope push */
  notifications: boolean;
}
