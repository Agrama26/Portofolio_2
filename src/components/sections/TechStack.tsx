import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { techGroups } from "@/data/techStack";
import SectionIndex from "@/components/ui/SectionIndex";

export default function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-stack-title]", {
        yPercent: 110,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: "[data-stack-header]",
          start: "top 80%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-stack-row]").forEach((row) => {
        const line = row.querySelector("[data-row-line]");
        const head = row.querySelectorAll("[data-row-head]");
        const items = row.querySelectorAll("[data-stack-item]");

        gsap
          .timeline({
            scrollTrigger: { trigger: row, start: "top 85%", once: true },
          })
          .fromTo(
            line,
            { scaleX: 0 },
            { scaleX: 1, duration: 1.1, ease: "power3.out" },
          )
          .from(
            head,
            { y: 30, opacity: 0, duration: 0.7, ease: "power3.out" },
            0.1,
          )
          .from(
            items,
            {
              y: 20,
              opacity: 0,
              duration: 0.5,
              ease: "power3.out",
              stagger: 0.04,
            },
            0.25,
          );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="relative border-b border-hairline px-8 py-28 md:px-24 md:py-40"
    >
      <div data-stack-header className="mb-16 flex flex-col gap-6 md:mb-24">
        <SectionIndex index="03" label="TECH STACK" />
        <h2 className="display-heading flex flex-col text-[clamp(3rem,10vw,9rem)]">
          <span className="block overflow-hidden pb-[0.08em]">
            <span data-stack-title className="block">
              Core
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span data-stack-title className="text-outline-lime block">
              Stack
            </span>
          </span>
        </h2>
      </div>

      <div>
        {techGroups.map((group) => (
          <div
            key={group.id}
            data-stack-row
            className="group relative grid gap-6 py-10 transition-colors duration-300 hover:bg-surface md:grid-cols-12 md:gap-12 md:px-6 md:py-14"
          >
            <span
              data-row-line
              aria-hidden="true"
              className="absolute top-0 left-0 h-px w-full origin-left bg-lime"
            />

            <div
              data-row-head
              className="flex flex-col gap-3 md:col-span-4"
            >
              <span className="hud-label text-cyan">[{group.index}]</span>
              <h3 className="display-heading text-[clamp(1.75rem,3.6vw,3.5rem)] transition-colors duration-300 group-hover:text-lime">
                {group.title}
              </h3>
            </div>

            <ul
              className="flex flex-wrap content-start gap-3 md:col-span-8"
              aria-label={group.title}
            >
              {group.items.map((item) => (
                <li
                  key={item}
                  data-stack-item
                  className="border border-hairline px-4 py-2 text-sm text-paper transition-colors duration-300 hover:border-lime hover:text-lime md:text-base"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div aria-hidden="true" className="h-px w-full bg-hairline" />
      </div>
    </section>
  );
}