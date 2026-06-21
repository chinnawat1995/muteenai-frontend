export const queryKeys = {
  places: (category?: string) => ["places", category ?? "all"] as const,
  place: (id: string) => ["place", id] as const,
  readers: () => ["readers"] as const,
  reader: (id: string) => ["reader", id] as const,
  user: () => ["user"] as const,
  dailyHoroscope: () => ["daily-horoscope"] as const,
  onboarding: () => ["onboarding"] as const,
  wallet: () => ["wallet"] as const,
  profileStats: () => ["profile-stats"] as const,
};
