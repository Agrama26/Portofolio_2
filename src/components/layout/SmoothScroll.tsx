import { useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { LenisContext } from "@/hooks/useLenis";

interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Mulai selalu dari atas agar posisi pin/scrub konsisten setelah reload
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    const instance = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
      // syncTouch dimatikan: touch memakai scroll native sehingga
      // section pinned tidak pernah menjebak gestur sentuh di mobile
      syncTouch: false,
      // Loop dikendalikan sepenuhnya oleh gsap.ticker (satu sumber waktu)
      autoRaf: false,
    });

    // 1) Setiap event scroll Lenis memberi tahu ScrollTrigger
    instance.on("scroll", ScrollTrigger.update);

    // 2) Lenis berjalan di dalam gsap.ticker (detik -> milidetik)
    const tick = (time: number) => {
      instance.raf(time * 1000);
    };
    gsap.ticker.add(tick);

    // 3) Matikan lag smoothing agar tidak ada lompatan saat frame drop
    gsap.ticker.lagSmoothing(0);

    setLenis(instance);

    // 4) Hitung ulang posisi trigger setelah font Syne/Jakarta selesai dimuat
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      gsap.ticker.remove(tick);
      instance.off("scroll", ScrollTrigger.update);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}