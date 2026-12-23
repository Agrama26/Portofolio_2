import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Preloader() {
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!lenis) return;

    const finish = () => {
      document.documentElement.dataset.loaded = "true";
      window.dispatchEvent(new Event("preloader:done"));
      lenis.start();
      ScrollTrigger.refresh();
      setDone(true);
    };

    if (reducedMotion) {
      finish();
      return;
    }

    lenis.stop();

    let cancelled = false;
    const counter = { value: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, onComplete: finish });

      tl.to(counter, {
        value: 100,
        duration: 1.8,
        ease: "power2.inOut",
        onUpdate: () => {
          if (countRef.current) {
            countRef.current.textContent = String(
              Math.round(counter.value),
            ).padStart(3, "0");
          }
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${counter.value / 100})`;
          }
        },
      })
        .to("[data-pre-content]", { opacity: 0, duration: 0.3 })
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
        });

      // Mulai hanya setelah font siap agar layout hero tidak bergeser
      document.fonts.ready.then(() => {
        if (!cancelled) tl.play();
      });
    }, rootRef);

    return () => {
      cancelled = true;
      ctx.revert();
      lenis.start();
    };
  }, [lenis, reducedMotion]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[120] flex flex-col justify-between bg-obsidian p-6 md:p-10"
    >
      <div
        aria-hidden="true"
        className="grid-lines pointer-events-none absolute inset-0 opacity-60"
      />

      <div
        data-pre-content
        className="hud-label relative flex items-center justify-between text-cyan"
      >
        <span>AGUNG.R.S // PORTFOLIO</span>
        <span>BOOT SEQUENCE</span>
      </div>

      <div data-pre-content className="relative flex items-end gap-4">
        <span
          ref={countRef}
          className="display-heading text-[clamp(5rem,22vw,18rem)] text-lime tabular-nums"
        >
          000
        </span>
        <span className="hud-label hidden pb-6 text-paper md:block">%</span>
      </div>

      <div data-pre-content className="relative flex flex-col gap-3">
        <div className="hud-label flex items-center justify-between text-muted">
          <span>LOADING ASSETS</span>
          <span>ACEH, ID</span>
        </div>
        <div aria-hidden="true" className="h-[3px] w-full overflow-hidden bg-white/15">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-lime"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </div>
  );
}