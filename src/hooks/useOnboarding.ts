import { useMutation, useQueryClient } from "@tanstack/react-query";
import { submitOnboarding } from "@/services/onboarding.service";
import { queryKeys } from "@/constants/queryKeys";

/**
 * Persists the onboarding answers through the (stubbed) service and refreshes
 * the profile-derived queries so the home screen greets the new user.
 */
export function useSubmitOnboarding() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: submitOnboarding,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.user() });
      queryClient.invalidateQueries({ queryKey: queryKeys.dailyHoroscope() });
    },
  });
}
