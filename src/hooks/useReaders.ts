import { useQuery } from "@tanstack/react-query";
import { fetchReader, fetchReaders } from "@/services/readers.service";
import { queryKeys } from "@/constants/queryKeys";

export function useReaders() {
  return useQuery({
    queryKey: queryKeys.readers(),
    queryFn: fetchReaders,
  });
}

export function useReader(id: string) {
  return useQuery({
    queryKey: queryKeys.reader(id),
    queryFn: () => fetchReader(id),
    enabled: Boolean(id),
  });
}
