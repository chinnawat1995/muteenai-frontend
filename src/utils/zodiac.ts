import { differenceInYears, getMonth, getDate, isValid, parseISO } from "date-fns";
import type { ZodiacAnimal, ZodiacSign } from "@/@types";

/**
 * Western sun signs (ราศี) in calendar order, each tagged with the last day it
 * covers. Capricorn wraps the year boundary, so anything after Dec 21 (and
 * before Jan 20) falls through to it.
 */
const SIGNS: (ZodiacSign & { until: [month: number, day: number] })[] = [
  { key: "capricorn", label: "ราศีมังกร", glyph: "♑", until: [1, 19] },
  { key: "aquarius", label: "ราศีกุมภ์", glyph: "♒", until: [2, 18] },
  { key: "pisces", label: "ราศีมีน", glyph: "♓", until: [3, 20] },
  { key: "aries", label: "ราศีเมษ", glyph: "♈", until: [4, 19] },
  { key: "taurus", label: "ราศีพฤษภ", glyph: "♉", until: [5, 20] },
  { key: "gemini", label: "ราศีเมถุน", glyph: "♊", until: [6, 20] },
  { key: "cancer", label: "ราศีกรกฎ", glyph: "♋", until: [7, 22] },
  { key: "leo", label: "ราศีสิงห์", glyph: "♌", until: [8, 22] },
  { key: "virgo", label: "ราศีกันย์", glyph: "♍", until: [9, 22] },
  { key: "libra", label: "ราศีตุลย์", glyph: "♎", until: [10, 22] },
  { key: "scorpio", label: "ราศีพิจิก", glyph: "♏", until: [11, 21] },
  { key: "sagittarius", label: "ราศีธนู", glyph: "♐", until: [12, 21] },
];

/** Thai year animals (ปีนักษัตร), index 0 = ปีชวด (Rat). */
const ANIMALS: ZodiacAnimal[] = [
  { key: "rat", label: "ปีชวด", emoji: "🐀" },
  { key: "ox", label: "ปีฉลู", emoji: "🐂" },
  { key: "tiger", label: "ปีขาล", emoji: "🐅" },
  { key: "rabbit", label: "ปีเถาะ", emoji: "🐇" },
  { key: "dragon", label: "ปีมะโรง", emoji: "🐉" },
  { key: "snake", label: "ปีมะเส็ง", emoji: "🐍" },
  { key: "horse", label: "ปีมะเมีย", emoji: "🐎" },
  { key: "goat", label: "ปีมะแม", emoji: "🐐" },
  { key: "monkey", label: "ปีวอก", emoji: "🐒" },
  { key: "rooster", label: "ปีระกา", emoji: "🐓" },
  { key: "dog", label: "ปีจอ", emoji: "🐕" },
  { key: "pig", label: "ปีกุน", emoji: "🐖" },
];

export function getZodiacSign(birthDate: string): ZodiacSign {
  const d = parseISO(birthDate);
  const month = getMonth(d) + 1; // date-fns months are 0-indexed
  const day = getDate(d);
  const sign = SIGNS.find(({ until: [m, dd] }) => month < m || (month === m && day <= dd));
  // Late December rolls over into Capricorn.
  const { key, label, glyph } = sign ?? SIGNS[0];
  return { key, label, glyph };
}

export function getZodiacAnimal(birthDate: string): ZodiacAnimal {
  const year = parseISO(birthDate).getFullYear();
  // (year - 4) mod 12 maps 2020 -> Rat; guard against negatives.
  return ANIMALS[(((year - 4) % 12) + 12) % 12];
}

export function getAge(birthDate: string): number {
  return differenceInYears(new Date(), parseISO(birthDate));
}

export function isValidBirthDate(birthDate: string): boolean {
  if (!birthDate) return false;
  const d = parseISO(birthDate);
  if (!isValid(d)) return false;
  const age = differenceInYears(new Date(), d);
  return d.getTime() <= Date.now() && age >= 0 && age <= 120;
}

export interface Zodiac {
  sign: ZodiacSign;
  animal: ZodiacAnimal;
  age: number;
}

export function getZodiac(birthDate: string): Zodiac {
  return {
    sign: getZodiacSign(birthDate),
    animal: getZodiacAnimal(birthDate),
    age: getAge(birthDate),
  };
}
