import { createContext, useContext } from "react";
import type Lenis from "lenis";

export const LenisContext = createContext<Lenis | null>(null);

/**
 * Akses instance Lenis dari komponen mana pun, misalnya
 * lenis?.scrollTo("#projects") untuk navigasi, atau
 * lenis?.stop() / lenis?.start() saat preloader berjalan.
 */
export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}