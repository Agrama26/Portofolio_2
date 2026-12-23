import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const INTERACTIVE = "a[href], button, [role='button'], [data-cursor]";
const IDLE_SIZE = 36;
const LOCK_PADDING = 8;

function labelFor(el: HTMLElement): string {
  const custom = el.dataset.cursorLabel;
  if (custom) return custom;

  if (el instanceof HTMLAnchorElement) {
    return el.target === "_blank" ? "OPEN" : "GO";
  }
  if (el instanceof HTMLButtonElement || el.getAttribute("role") === "button") {
    return "SELECT";
  }
  return "";
}

export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const root = rootRef.current;
    const frame = frameRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!root || !frame || !dot || !label) return;

    const mm = gsap.matchMedia();

    // Hanya perangkat dengan kursor presisi
    mm.add("(hover: hover) and (pointer: fine)", () => {
      document.documentElement.classList.add("custom-cursor");

      gsap.set([frame, dot], { xPercent: -50, yPercent: -50 });
      gsap.set(frame, { width: IDLE_SIZE, height: IDLE_SIZE });

      const frameEase = { duration: 0.35, ease: "power3.out" } as const;
      const dotEase = { duration: 0.08, ease: "none" } as const;

      const frameX = gsap.quickTo(frame, "x", frameEase);
      const frameY = gsap.quickTo(frame, "y", frameEase);
      const frameW = gsap.quickTo(frame, "width", frameEase);
      const frameH = gsap.quickTo(frame, "height", frameEase);
      const dotX = gsap.quickTo(dot, "x", dotEase);
      const dotY = gsap.quickTo(dot, "y", dotEase);

      let visible = false;
      let locked = false;
      let lastLabel = "";
      let lastTone = "";
      let lastX = 0;
      let lastY = 0;

      const update = (x: number, y: number, target: Element | null) => {
        const hit =
          (target?.closest(INTERACTIVE) as HTMLElement | null) ?? null;

        dotX(x);
        dotY(y);

        if (hit) {
          const rect = hit.getBoundingClientRect();
          frameX(rect.left + rect.width / 2);
          frameY(rect.top + rect.height / 2);
          frameW(rect.width + LOCK_PADDING * 2);
          frameH(rect.height + LOCK_PADDING * 2);
        } else {
          frameX(x);
          frameY(y);
          frameW(IDLE_SIZE);
          frameH(IDLE_SIZE);
        }

        // Status terkunci: hanya animasikan saat berubah
        const nowLocked = hit !== null;
        if (nowLocked !== locked) {
          locked = nowLocked;
          gsap.to(dot, {
            scale: locked ? 0.45 : 1,
            duration: 0.25,
            ease: "power3.out",
            overwrite: "auto",
          });
        }

        // Label kontekstual
        const nextLabel = hit ? labelFor(hit) : "";
        if (nextLabel !== lastLabel) {
          lastLabel = nextLabel;
          label.textContent = nextLabel;
          gsap.to(label, {
            opacity: nextLabel ? 1 : 0,
            duration: 0.2,
            overwrite: "auto",
          });
        }

        // Warna menyesuaikan latar section
        const tone = target?.closest('[data-hud="light"]') ? "light" : "dark";
        if (tone !== lastTone) {
          lastTone = tone;
          root.style.color = tone === "light" ? "#0d0e12" : "#ccff00";
        }
      };

      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

        lastX = event.clientX;
        lastY = event.clientY;

        if (!visible) {
          // Muncul langsung di posisi kursor, tanpa terbang dari (0, 0)
          visible = true;
          gsap.set([frame, dot], { x: lastX, y: lastY });
          gsap.to(root, { opacity: 1, duration: 0.3, overwrite: "auto" });
        }

        update(lastX, lastY, event.target as Element | null);
      };

      // Halaman bergulir di bawah kursor yang diam: cek ulang target
      const onScroll = () => {
        if (!visible) return;
        update(lastX, lastY, document.elementFromPoint(lastX, lastY));
      };

      const onDown = () => {
        gsap.to(frame, {
          scale: 0.82,
          duration: 0.15,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      const onUp = () => {
        gsap.to(frame, {
          scale: 1,
          duration: 0.45,
          ease: "elastic.out(1, 0.5)",
          overwrite: "auto",
        });
      };

      const onLeaveDocument = () => {
        visible = false;
        gsap.to(root, { opacity: 0, duration: 0.2, overwrite: "auto" });
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      document.documentElement.addEventListener("pointerleave", onLeaveDocument);

      return () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onUp);
        document.documentElement.removeEventListener(
          "pointerleave",
          onLeaveDocument,
        );
        document.documentElement.classList.remove("custom-cursor");
        gsap.set(root, { opacity: 0 });
      };
    });

    return () => {
      mm.revert();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[130] hidden text-lime [@media(hover:hover)_and_(pointer:fine)]:block"
      style={{ opacity: 0 }}
    >
      {/* Bingkai viewfinder (mengikuti dengan lag, mengunci ke elemen interaktif) */}
      <div
        ref={frameRef}
        className="absolute top-0 left-0 will-change-transform"
      >
        <span className="absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-current" />
        <span className="absolute top-0 right-0 h-2.5 w-2.5 border-t-2 border-r-2 border-current" />
        <span className="absolute right-0 bottom-0 h-2.5 w-2.5 border-r-2 border-b-2 border-current" />
        <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-current" />

        <span
          ref={labelRef}
          className="hud-label absolute top-full left-full mt-2 ml-2 whitespace-nowrap opacity-0"
        />
      </div>

      {/* Titik crosshair (mengikuti hampir seketika) */}
      <div
        ref={dotRef}
        className="absolute top-0 left-0 h-3.5 w-3.5 will-change-transform"
      >
        <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
        <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-current" />
      </div>
    </div>
  );
}