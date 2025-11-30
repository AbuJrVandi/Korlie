import { QueryClient } from "@tanstack/react-query";

// Simple query client for frontend-only app
// No backend API calls - use mock data or local state instead
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
