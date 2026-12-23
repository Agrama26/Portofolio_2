import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MagneticButtonProps {
  children: ReactNode;
  /** Class untuk elemen tombol/tautan itu sendiri. */
  className?: string;
  /** Jika diisi, dirender sebagai <a>; jika tidak, sebagai <button>. */
  href?: string;
  /** Buka di tab baru (rel noopener otomatis). Hanya berlaku bila `href` ada. */
  external?: boolean;
  onClick?: () => void;
  /** Seberapa jauh tombol mengikuti kursor (0–1). */
  strength?: number;
  /** Jarak tarik di luar tepi tombol, dalam px. */
  reach?: number;
}

export default function MagneticButton({
  children,
  className,
  href,
  external = false,
  onClick,
  strength = 0.35,
  reach = 28,
}: MagneticButtonProps) {
  const areaRef = useRef<HTMLSpanElement>(null);
  const elRef = useRef<HTMLElement | null>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const area = areaRef.current;
    const el = elRef.current;
    const label = labelRef.current;
    if (!area || !el || !label) return;

    const mm = gsap.matchMedia();

    // Hanya perangkat dengan kursor presisi; layar sentuh tetap statis
    mm.add("(hover: hover) and (pointer: fine)", () => {
      const config = { duration: 0.9, ease: "elastic.out(1, 0.35)" } as const;

      const moveX = gsap.quickTo(el, "x", config);
      const moveY = gsap.quickTo(el, "y", config);
      const labelX = gsap.quickTo(label, "x", config);
      const labelY = gsap.quickTo(label, "y", config);

      const onMove = (event: PointerEvent) => {
        // Acuan memakai area (tidak bergerak), bukan tombol, agar tidak bergetar
        const rect = area.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);

        moveX(dx * strength);
        moveY(dy * strength);
        labelX(dx * strength * 0.5);
        labelY(dy * strength * 0.5);
      };

      const onLeave = () => {
        moveX(0);
        moveY(0);
        labelX(0);
        labelY(0);
      };

      area.addEventListener("pointermove", onMove);
      area.addEventListener("pointerleave", onLeave);

      return () => {
        area.removeEventListener("pointermove", onMove);
        area.removeEventListener("pointerleave", onLeave);
      };
    });

    return () => {
      mm.revert();
      gsap.set([el, label], { clearProps: "transform" });
    };
  }, [reducedMotion, strength]);

  const content = (
    <span ref={labelRef} className="inline-flex items-center gap-3">
      {children}
    </span>
  );

  return (
    <span
      ref={areaRef}
      className="inline-flex"
      style={{ padding: reach, margin: -reach }}
    >
      {href ? (
        <a
          ref={(node) => {
            elRef.current = node;
          }}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer noopener" : undefined}
          onClick={onClick}
          className={className}
        >
          {content}
        </a>
      ) : (
        <button
          ref={(node) => {
            elRef.current = node;
          }}
          type="button"
          onClick={onClick}
          className={className}
        >
          {content}
        </button>
      )}
    </span>
  );
}