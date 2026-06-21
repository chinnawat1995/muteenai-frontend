import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Wallet } from "@/@types";
import { fetchPackages, fetchWallet, topUp } from "@/services/credit.service";
import { queryKeys } from "@/constants/queryKeys";

export function useWallet() {
  return useQuery({
    queryKey: queryKeys.wallet(),
    queryFn: fetchWallet,
  });
}

/** Package catalog is static in the mock — no async needed. */
export function usePackages() {
  return fetchPackages();
}

export function useTopUp() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: topUp,
    onSuccess: (wallet: Wallet) => {
      queryClient.setQueryData(queryKeys.wallet(), wallet);
    },
  });
}
