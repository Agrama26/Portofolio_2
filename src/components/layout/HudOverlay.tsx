import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useLenis } from "@/hooks/useLenis";

interface NavItem {
  id: string;
  index: string;
  label: string;
}

/** Setiap `id` harus cocok dengan atribut id pada <section> yang bersangkutan. */
const NAV_ITEMS: readonly NavItem[] = [
  { id: "hero", index: "00", label: "Intro" },
  { id: "about", index: "01", label: "Profile" },
  { id: "loadout", index: "02", label: "Loadout" },
  { id: "stack", index: "03", label: "Stack" },
  { id: "projects", index: "04", label: "Projects" },
  { id: "chronicle", index: "05", label: "Chronicle" },
  { id: "archive", index: "06", label: "Archive" },
  { id: "contact", index: "07", label: "Contact" },
] as const;

type HudTone = "dark" | "light";

/** Satu sudut: bracket L + tanda crosshair kecil. Rotasi menentukan posisinya. */
function CornerCrosshair({
  rotate,
  className,
}: {
  rotate: 0 | 90 | 180 | 270;
  className: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      className={`absolute ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path d="M1 28V1H28" stroke="currentColor" strokeWidth="2" />
      <path
        d="M14 9.5V18.5M9.5 14H18.5"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.75"
      />
    </svg>
  );
}

export default function HudOverlay() {
  const lenis = useLenis();

  const depthRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);

  const [activeId, setActiveId] = useState<string>(NAV_ITEMS[0].id);
  const [tone, setTone] = useState<HudTone>("dark");

  /* ------------------------------------------------------------
     Telemetri scroll + deteksi section aktif
     Persentase ditulis langsung ke DOM (tanpa re-render React)
     agar tetap 60fps; state hanya berubah saat section berganti.
  ------------------------------------------------------------- */
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 0,
        end: "max",
        refreshPriority: -1,
        onUpdate: (self) => {
          const pct = Math.round(self.progress * 100);
          if (depthRef.current) {
            depthRef.current.textContent = `${String(pct).padStart(3, "0")}%`;
          }
          if (fillRef.current) {
            fillRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });

      NAV_ITEMS.forEach((item) => {
        const el = document.getElementById(item.id);
        if (!el) return; // section belum dibuat: lewati dengan aman

        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          // dihitung setelah trigger pinned selesai agar posisi akurat
          refreshPriority: -1,
          onToggle: (self) => {
            if (!self.isActive) return;
            setActiveId(item.id);
            setTone(el.dataset.hud === "light" ? "light" : "dark");
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  /* ------------------------------------------------------------
     Jam lokal (WIB), ditulis langsung ke DOM
  ------------------------------------------------------------- */
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const update = () => {
      if (clockRef.current) {
        clockRef.current.textContent = `${formatter.format(new Date())} WIB`;
      }
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  /* ------------------------------------------------------------
     Navigasi cepat
  ------------------------------------------------------------- */
  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    if (lenis) {
      lenis.scrollTo(el, { duration: 1.6 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const accent = tone === "light" ? "text-obsidian" : "text-lime";
  const secondary = tone === "light" ? "text-obsidian/70" : "text-cyan";
  const accentBg = tone === "light" ? "bg-obsidian" : "bg-lime";
  const trackBg = tone === "light" ? "bg-obsidian/20" : "bg-white/15";

  const activeItem = NAV_ITEMS.find((item) => item.id === activeId) ?? NAV_ITEMS[0];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[95] p-3 md:p-5"
      style={{
        paddingTop: "max(0.75rem, env(safe-area-inset-top))",
        paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
      }}
    >
      <div
        className={`relative h-full w-full transition-colors duration-500 ${accent}`}
      >
        {/* Bingkai hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-0 border border-current opacity-[0.08]"
        />

        {/* 4 sudut crosshair */}
        <CornerCrosshair rotate={0} className="top-0 left-0" />
        <CornerCrosshair rotate={90} className="top-0 right-0" />
        <CornerCrosshair rotate={180} className="right-0 bottom-0" />
        <CornerCrosshair rotate={270} className="bottom-0 left-0" />

        {/* Kiri atas: identitas */}
        <div aria-hidden="true" className="hud-label absolute top-3 left-12 hidden sm:block">
          AGUNG.R.S // PORTFOLIO
        </div>

        {/* Kanan atas: jam + lokasi */}
        <div
          aria-hidden="true"
          className={`hud-label absolute top-3 right-12 flex items-center gap-3 ${secondary}`}
        >
          <span className="hidden sm:inline">ACEH, ID</span>
          <span ref={clockRef} className="tabular-nums">
            00:00:00 WIB
          </span>
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 animate-blink rounded-full ${accentBg}`}
          />
        </div>

        {/* Kiri bawah: section aktif */}
        <div aria-hidden="true" className="hud-label absolute bottom-3 left-12 flex items-center gap-3">
          <span>[{activeItem.index}]</span>
          <span className="hidden text-current/70 sm:inline">
            {activeItem.label.toUpperCase()}
          </span>
        </div>

        {/* Kanan bawah: SCROLL_DEPTH */}
        <div aria-hidden="true" className="absolute right-12 bottom-3 flex flex-col items-end gap-2">
          <div className="hud-label flex items-center gap-2">
            <span className={secondary}>SCROLL_DEPTH</span>
            <span ref={depthRef} className="min-w-[4ch] text-right tabular-nums">
              000%
            </span>
          </div>
          <div
            aria-hidden="true"
            className={`h-[3px] w-28 overflow-hidden md:w-40 ${trackBg}`}
          >
            <div
              ref={fillRef}
              className={`h-full w-full origin-left ${accentBg}`}
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>

        {/* Navigasi cepat (tepi kanan, tengah vertikal) */}
        <nav
          aria-label="Navigasi cepat"
          className="pointer-events-auto absolute top-1/2 right-0 -translate-y-1/2"
        >
          <ul className="flex flex-col items-end gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      goTo(item.id);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    aria-label={`${item.index} ${item.label}`}
                    className="group flex items-center gap-3 py-1.5 pr-1 pl-3 focus-visible:outline-offset-0"
                  >
                    <span
                      className={`hud-label hidden whitespace-nowrap transition-all duration-300 md:inline ${isActive
                        ? "translate-x-0 opacity-100"
                        : "translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }`}
                    >
                      {item.index} {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`block h-[2px] bg-current transition-all duration-300 ${isActive
                        ? "w-8 opacity-100"
                        : "w-3 opacity-40 group-hover:w-6 group-hover:opacity-100"
                        }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}