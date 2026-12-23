import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useLenis } from "@/hooks/useLenis";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { clamp, cn, pad2 } from "@/lib/utils";
import { outfits } from "@/data/outfits";
import SectionIndex from "@/components/ui/SectionIndex";
import ViewfinderCorners from "@/components/ui/ViewfinderCorners";

const COUNT = outfits.length;
/** Jarak scroll per outfit, dalam kelipatan tinggi viewport. */
const SCROLL_PER_OUTFIT = 0.8;
const SWIPE_THRESHOLD = 40;
/** Seberapa jauh foto bergeser mengikuti kursor (px). Harus < (scale - 1) * lebar bingkai / 2. */
const PARALLAX_RANGE = 28;

const GLITCH_FROM =
  "drop-shadow(6px 0px 0px rgba(204,255,0,0.85)) drop-shadow(-6px 0px 0px rgba(0,229,255,0.85))";
const GLITCH_TO =
  "drop-shadow(0px 0px 0px rgba(204,255,0,0)) drop-shadow(0px 0px 0px rgba(0,229,255,0))";

export default function OutfitSelect() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const touchStartX = useRef<number | null>(null);
  const prevActive = useRef(0);

  const glitchRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);

  const lenis = useLenis();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const reducedMotion = useReducedMotion();
  const pinned = isDesktop && !reducedMotion;

  const [active, setActive] = useState(0);
  const current = outfits[active];

  /* Intro judul: sekali saat section mendekat */
  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-loadout-title]", {
        yPercent: 110,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  /* Pin + pemilihan outfit mengikuti scroll (desktop) */
  useEffect(() => {
    if (!pinned) return;

    const ctx = gsap.context(() => {
      triggerRef.current = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * COUNT * SCROLL_PER_OUTFIT}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const next = clamp(Math.floor(self.progress * COUNT), 0, COUNT - 1);
          setActive((prev) => (prev === next ? prev : next));
        },
      });
    }, sectionRef);

    return () => {
      triggerRef.current = null;
      ctx.revert();
    };
  }, [pinned]);

  /* Transisi scan-glitch setiap outfit berganti */
  useEffect(() => {
    const previous = prevActive.current;
    prevActive.current = active;

    if (reducedMotion || previous === active) return;

    const scan = scanRef.current;
    const glitch = glitchRef.current;
    if (!scan || !glitch) return;

    const direction = active > previous ? 1 : -1;

    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .set(scan, { opacity: 1 })
        .fromTo(
          scan,
          { yPercent: direction === 1 ? -110 : 560 },
          {
            yPercent: direction === 1 ? 560 : -110,
            duration: 0.65,
            ease: "power2.inOut",
          },
          0,
        )
        .fromTo(
          glitch,
          { filter: GLITCH_FROM },
          { filter: GLITCH_TO, duration: 0.5, ease: "power2.out" },
          0.05,
        )
        .fromTo(
          glitch,
          { x: -8 },
          { x: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" },
          0.05,
        )
        .set(scan, { opacity: 0 });
    }, sectionRef);

    // revert mengembalikan semua properti inline ke kondisi bersih
    return () => ctx.revert();
  }, [active, reducedMotion]);

  /* Parallax foto mengikuti kursor (hanya kursor presisi) */
  useEffect(() => {
    if (reducedMotion) return;

    const section = sectionRef.current;
    const layer = parallaxRef.current;
    if (!section || !layer) return;

    const mm = gsap.matchMedia();

    mm.add("(hover: hover) and (pointer: fine)", () => {
      gsap.set(layer, { scale: 1.08 });

      const config = { duration: 0.9, ease: "power3.out" } as const;
      const moveX = gsap.quickTo(layer, "x", config);
      const moveY = gsap.quickTo(layer, "y", config);

      const onMove = (event: PointerEvent) => {
        const nx = event.clientX / window.innerWidth - 0.5;
        const ny = event.clientY / window.innerHeight - 0.5;
        moveX(-nx * PARALLAX_RANGE);
        moveY(-ny * PARALLAX_RANGE);
      };

      const onLeave = () => {
        moveX(0);
        moveY(0);
      };

      section.addEventListener("pointermove", onMove, { passive: true });
      section.addEventListener("pointerleave", onLeave);

      return () => {
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
      };
    });

    return () => {
      mm.revert();
    };
  }, [reducedMotion]);

  const select = useCallback(
    (index: number) => {
      const st = triggerRef.current;

      if (pinned && st) {
        // Gulung ke tengah rentang scroll milik outfit itu
        const y = st.start + ((index + 0.5) / COUNT) * (st.end - st.start);
        if (lenis) {
          lenis.scrollTo(y, { duration: 1.2 });
        } else {
          window.scrollTo({ top: y, behavior: "smooth" });
        }
        return;
      }

      setActive(clamp(index, 0, COUNT - 1));
    },
    [pinned, lenis],
  );

  const step = (direction: 1 | -1) => {
    setActive((prev) => clamp(prev + direction, 0, COUNT - 1));
  };

  const onTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) >= SWIPE_THRESHOLD) step(dx < 0 ? 1 : -1);
  };

  return (
    <section
      id="loadout"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden border-b border-hairline px-6 py-24 md:h-screen md:px-24 md:pt-28 md:pb-20"
    >
      <div
        aria-hidden="true"
        className="grid-lines pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(45% 55% at 50% 55%, rgba(204,255,0,0.08) 0%, rgba(204,255,0,0) 70%)",
        }}
      />

      <div className="relative grid gap-8 md:grid-cols-12 md:items-center md:gap-10">
        {/* Kiri: judul + daftar outfit */}
        <div className="flex flex-col gap-6 md:col-span-3">
          <SectionIndex index="02" label="LOADOUT" />

          <h2 className="display-heading flex flex-col text-[clamp(2.5rem,5.5vw,5rem)]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-loadout-title className="block">
                Select
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-loadout-title className="text-outline-lime block">
                Outfit
              </span>
            </span>
          </h2>

          <ul
            aria-label="Pilih outfit"
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:px-0 md:pb-0"
          >
            {outfits.map((outfit, i) => {
              const isActive = i === active;
              return (
                <li key={outfit.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => select(i)}
                    aria-pressed={isActive}
                    className={cn(
                      "hud-label group flex w-full items-center gap-3 border px-4 py-3 text-left transition-colors duration-300 md:border-0 md:border-b md:border-hairline md:px-0 md:py-4",
                      isActive
                        ? "border-lime text-lime"
                        : "border-hairline text-muted hover:text-paper",
                    )}
                  >
                    <span>{outfit.index}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "hidden h-px bg-current transition-all duration-300 md:block",
                        isActive ? "w-10" : "w-4 group-hover:w-8",
                      )}
                    />
                    <span className="whitespace-nowrap">{outfit.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Tengah: bingkai foto */}
        <div className="md:col-span-6">
          <div
            onTouchStart={pinned ? undefined : onTouchStart}
            onTouchEnd={pinned ? undefined : onTouchEnd}
            className="mx-auto w-full max-w-[min(100%,26rem)] md:max-w-none"
          >
            <ViewfinderCorners
              label={`SUBJECT // ${current.index}`}
              tone="lime"
              size={28}
              className="mx-auto aspect-[3/4] w-full md:h-[66vh] md:w-auto"
            >
              <div className="surface-panel absolute inset-0 overflow-hidden">
                {/* Lapisan glitch (guncangan + RGB-split) */}
                <div ref={glitchRef} className="absolute inset-0">
                  {/* Lapisan parallax (diperbesar 8% oleh GSAP di perangkat kursor) */}
                  <div ref={parallaxRef} className="absolute inset-0">
                    {outfits.map((outfit, i) => {
                      const isActive = i === active;
                      return (
                        <div
                          key={outfit.id}
                          aria-hidden={isActive ? undefined : true}
                          className={cn(
                            "absolute inset-0 transition-opacity duration-500",
                            isActive ? "opacity-100" : "opacity-0",
                          )}
                        >
                          {outfit.src ? (
                            <img
                              src={outfit.src}
                              alt={isActive ? outfit.alt : ""}
                              loading="lazy"
                              decoding="async"
                              draggable={false}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div
                              role="img"
                              aria-label={`Foto ${outfit.title} belum tersedia`}
                              className="grid-lines flex h-full w-full flex-col items-center justify-center gap-4 text-muted"
                            >
                              <span className="display-heading text-outline text-[clamp(5rem,14vw,10rem)] opacity-40">
                                {outfit.index}
                              </span>
                              <span className="hud-label">PHOTO PENDING</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Garis scan (tersembunyi sampai transisi berjalan) */}
                <div
                  ref={scanRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[18%] bg-gradient-to-b from-transparent via-lime/45 to-transparent opacity-0"
                >
                  <span className="absolute inset-x-0 top-1/2 h-px bg-lime" />
                </div>
              </div>
            </ViewfinderCorners>
          </div>
        </div>

        {/* Kanan: spesifikasi outfit aktif */}
        <div className="flex flex-col gap-6 md:col-span-3">
          <div key={current.id} className="flex animate-fade-up flex-col gap-4">
            <p className="hud-label text-cyan">{current.tag}</p>
            <p
              aria-hidden="true"
              className="display-heading text-outline-lime text-[clamp(4rem,9vw,8rem)]"
            >
              {current.index}
            </p>
            <h3 className="display-heading text-[clamp(1.5rem,2.6vw,2.5rem)]">
              {current.title}
            </h3>
          </div>

          <div className="flex items-center gap-4">
            <p className="hud-label text-paper tabular-nums" aria-live="polite">
              {pad2(active + 1)} / {pad2(COUNT)}
            </p>
            <div
              aria-hidden="true"
              className="h-[3px] w-24 overflow-hidden bg-white/15"
            >
              <div
                className="h-full w-full origin-left bg-lime transition-transform duration-500"
                style={{ transform: `scaleX(${(active + 1) / COUNT})` }}
              />
            </div>
          </div>

          {pinned ? (
            <p className="hud-label text-muted">SCROLL TO SWITCH</p>
          ) : (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={active === 0}
                aria-label="Outfit sebelumnya"
                className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-paper transition-colors duration-300 hover:border-lime hover:text-lime disabled:opacity-30 disabled:hover:border-hairline disabled:hover:text-paper"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={active === COUNT - 1}
                aria-label="Outfit berikutnya"
                className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-paper transition-colors duration-300 hover:border-lime hover:text-lime disabled:opacity-30 disabled:hover:border-hairline disabled:hover:text-paper"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}