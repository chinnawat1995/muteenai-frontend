import type { ProfileStat } from "@/@types";

/** Stubbed profile stats (readings done, saved places, lucky items). */
const STATS: ProfileStat[] = [
  { key: "readings", value: 8 },
  { key: "savedPlaces", value: 12 },
  { key: "luckyItems", value: 5 },
];

const wait = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchProfileStats(): Promise<ProfileStat[]> {
  await wait();
  return STATS;
}
