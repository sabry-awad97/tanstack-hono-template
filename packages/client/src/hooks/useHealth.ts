/**
 * TanStack Query hook for Health Check operations
 */

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../lib/api-client";

export interface HealthStatus {
  status: string;
  timestamp: string;
  uptime: number;
}

// Query Keys - centralized for cache management
export const healthKeys = {
  all: ["health"] as const,
  check: () => [...healthKeys.all, "check"] as const,
};

/**
 * Fetch server health status
 */
export function useHealth() {
  return useQuery({
    queryKey: healthKeys.check(),
    queryFn: async () => {
      const response = await apiClient.get<HealthStatus>("/health");
      return response;
    },
    refetchInterval: 30000, // Refetch every 30 seconds
    staleTime: 10000, // Consider data stale after 10 seconds
    retry: 3, // Retry failed requests 3 times
  });
}
