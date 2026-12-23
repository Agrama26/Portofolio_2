import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { chronicle } from "@/data/chronicle";
import type { ChronicleKind } from "@/types";
import SectionIndex from "@/components/ui/SectionIndex";
import TechChip from "@/components/ui/TechChip";

const KIND_META: Record<
  ChronicleKind,
  { label: string; tone: "lime" | "cyan" | "muted" }
> = {
  publication: { label: "PUBLICATION", tone: "lime" },
  experience: { label: "EXPERIENCE", tone: "cyan" },
  leadership: { label: "LEADERSHIP", tone: "muted" },
};

export default function Chronicle() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        // Tanpa animasi: garis penuh dan semua node menyala
        gsap.set("[data-line-fill]", { scaleY: 1 });
        gsap.set("[data-node]", {
          backgroundColor: "#ccff00",
          borderColor: "#ccff00",
        });
        return;
      }

      // Garis lime terisi mengikuti scroll
      gsap.fromTo(
        "[data-line-fill]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-timeline]",
            start: "top 60%",
            end: "bottom 60%",
            scrub: true,
          },
        },
      );

      gsap.from("[data-chron-title]", {
        yPercent: 110,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: "[data-chron-header]",
          start: "top 80%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-entry]").forEach((entry) => {
        const node = entry.querySelector("[data-node]");
        const body = entry.querySelector("[data-entry-body]");

        // Konten masuk dari kanan, sekali saja
        gsap.from(body, {
          x: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: entry, start: "top 85%", once: true },
        });

        // Node menyala saat entri tercapai, padam saat di-scroll balik
        gsap.to(node, {
          backgroundColor: "#ccff00",
          borderColor: "#ccff00",
          scale: 1.25,
          duration: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: entry,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="chronicle"
      ref={sectionRef}
      className="relative border-b border-hairline px-8 py-28 md:px-24 md:py-40"
    >
      <div className="grid gap-16 md:grid-cols-12 md:gap-12">
        {/* Kiri: judul (sticky di desktop) */}
        <div
          data-chron-header
          className="flex flex-col gap-6 self-start md:sticky md:top-32 md:col-span-4"
        >
          <SectionIndex index="05" label="CHRONICLE" />
          <h2 className="display-heading flex flex-col text-[clamp(3rem,8vw,7.5rem)]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-chron-title className="block">
                Research
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-chron-title className="text-outline-lime block">
                &amp; Field
              </span>
            </span>
          </h2>
          <p className="max-w-xs text-sm text-muted md:text-base">
            Publications, internship, hospital IT support, and the communities
            I helped lead along the way.
          </p>
        </div>

        {/* Kanan: timeline */}
        <div className="md:col-span-8">
          <ol data-timeline className="relative ml-[5px]">
            <span
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-0 w-[2px] bg-hairline"
            />
            <span
              data-line-fill
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-0 w-[2px] origin-top bg-lime"
              style={{ transform: "scaleY(0)" }}
            />

            {chronicle.map((entry) => {
              const meta = KIND_META[entry.kind];
              return (
                <li
                  key={entry.id}
                  data-entry
                  className="relative pb-14 pl-8 last:pb-0 md:pl-14"
                >
                  <span
                    data-node
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[5px] h-3 w-3 border-2 border-hairline bg-obsidian"
                  />

                  <div data-entry-body className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="hud-label text-paper">
                        {entry.period}
                      </span>
                      <TechChip label={meta.label} tone={meta.tone} />
                      {entry.note ? (
                        <span className="hud-label text-cyan">
                          {entry.note}
                        </span>
                      ) : null}
                    </div>

                    <h3
                      lang={entry.lang}
                      className={
                        entry.kind === "publication"
                          ? "font-display text-lg leading-snug font-bold text-paper md:text-2xl"
                          : "display-heading text-[clamp(1.5rem,2.6vw,2.5rem)]"
                      }
                    >
                      {entry.title}
                    </h3>

                    <p className="hud-label text-lime">{entry.organization}</p>

                    <p className="max-w-2xl text-sm text-muted md:text-base">
                      {entry.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}