import { QueryClient } from "@tanstack/react-query";

/**
 * QueryClient factory (Phase S3) — client app (App.tsx) aur build-time
 * prerender (prerender-entry.tsx) dono yahin se client banate hain,
 * taake defaults ek hi jagah rahen.
 *
 * Defaults pehle App.tsx/prerender-entry.tsx me inline the; S3 me
 * values bilkul wahi hain. Admin pilot queries apne behavior-preserving
 * options (retry/staleTime/gcTime) hook level par set karti hain —
 * dekhen features/admin/hooks/*.
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,
        retry: 2,
        refetchOnWindowFocus: false,
      },
    },
  });
}
