import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { profile } from "@/data/profile";

const BIO =
  "I'm a D4 Informatics Engineering graduate from Politeknik Negeri Lhokseumawe, based in Aceh and originally from Pangkalan Susu, Langkat. I build full-stack web systems and applied computer vision models, from field-collected datasets to deployed products.";

const WORDS = BIO.split(" ");

const STATS: readonly { value: string; label: string }[] = [
  { value: "3.80", label: "GPA / 4.00" },
  { value: "2,500", label: "Field-collected images" },
  { value: "05", label: "Branches in the WMS" },
  { value: "02", label: "Publications // 2026" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>("[data-word]");
      const stats = gsap.utils.toArray<HTMLElement>("[data-stat]");
      const mm = gsap.matchMedia();

      // Desktop & tablet: pin, kata menyala, lalu statistik muncul
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=140%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          words,
          { opacity: 0.15 },
          { opacity: 1, ease: "none", stagger: 0.1, duration: 0.3 },
        ).from(
          stats,
          { y: 30, opacity: 0, ease: "none", stagger: 0.15, duration: 0.5 },
          ">-0.2",
        );
      });

      // Mobile: tanpa pin, hanya scrub saat paragraf melewati viewport
      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          words,
          { opacity: 0.15 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: {
              trigger: textRef.current,
              start: "top 85%",
              end: "bottom 55%",
              scrub: true,
            },
          },
        );

        gsap.from(stats, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: "[data-stats]",
            start: "top 90%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      data-hud="light"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden border-b border-hairline bg-paper px-8 pt-28 pb-24 text-obsidian md:h-screen md:px-24"
    >
      <p className="hud-label mb-8 flex items-center gap-4">
        <span>[01 // PROFILE]</span>
        <span aria-hidden="true" className="h-px w-16 bg-obsidian/40" />
        <span className="hidden text-obsidian/60 sm:inline">
          {profile.fullName.toUpperCase()}
        </span>
      </p>

      <h2 className="sr-only">Profile</h2>
      <p className="sr-only">{BIO}</p>
      <p
        ref={textRef}
        aria-hidden="true"
        className="max-w-6xl font-display text-[clamp(1.5rem,3.3vw,3.4rem)] leading-[1.15] font-bold tracking-tight"
      >
        {WORDS.map((word, i) => (
          <span key={`${word}-${i}`} data-word className="mr-[0.28em] inline-block">
            {word}
          </span>
        ))}
      </p>

      <dl
        data-stats
        className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-obsidian/20 pt-6 md:mt-16 md:grid-cols-4"
      >
        {STATS.map((stat) => (
          <div key={stat.label} data-stat className="flex flex-col gap-2">
            <dd className="display-heading order-1 text-[clamp(2rem,4.5vw,4rem)]">
              {stat.value}
            </dd>
            <dt className="hud-label order-2 text-obsidian/60">{stat.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}