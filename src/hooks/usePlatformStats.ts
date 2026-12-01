// hooks/usePlatformStats.ts
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../lib/api/client"; // Using relative path instead of alias

export interface PlatformStats {
  activeTenants: number;
}

export function usePlatformStats() {
  return useQuery({
    queryKey: ["platform", "stats"],
    queryFn: async () => {
      const res = await apiClient.get<{ success: boolean; data: PlatformStats }>(
        "/api/storefront/public/stats"
      );
      return res.data;
    },
    staleTime: 5 * 60 * 1000, 
    gcTime: 10 * 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  });
}