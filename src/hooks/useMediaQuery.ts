import { useSyncExternalStore } from "react";

/**
 * Berlangganan media query secara aman untuk React 19 (concurrent).
 * Snapshot server selalu `false` sehingga tidak ada hydration mismatch.
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}