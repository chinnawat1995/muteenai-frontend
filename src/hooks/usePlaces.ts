import { useQuery } from "@tanstack/react-query";
import { fetchPlace, fetchPlaces } from "@/services/places.service";
import { queryKeys } from "@/constants/queryKeys";

export function usePlaces(category = "all") {
  return useQuery({
    queryKey: queryKeys.places(category),
    queryFn: () => fetchPlaces(category),
  });
}

export function usePlace(id: string) {
  return useQuery({
    queryKey: queryKeys.place(id),
    queryFn: () => fetchPlace(id),
    enabled: Boolean(id),
  });
}
