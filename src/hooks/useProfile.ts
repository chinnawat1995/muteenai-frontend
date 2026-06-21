import { useQuery } from "@tanstack/react-query";
import { fetchDailyHoroscope, fetchUser } from "@/services/readers.service";
import { fetchProfileStats } from "@/services/profile.service";
import { queryKeys } from "@/constants/queryKeys";

export function useUser() {
  return useQuery({
    queryKey: queryKeys.user(),
    queryFn: fetchUser,
  });
}

export function useDailyHoroscope() {
  return useQuery({
    queryKey: queryKeys.dailyHoroscope(),
    queryFn: fetchDailyHoroscope,
  });
}

export function useProfileStats() {
  return useQuery({
    queryKey: queryKeys.profileStats(),
    queryFn: fetchProfileStats,
  });
}
