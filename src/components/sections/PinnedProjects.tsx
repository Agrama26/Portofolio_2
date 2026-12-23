import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import GitHubIcon from "@/components/ui/iconGitHub";
import { gsap } from "@/lib/gsap";
import { clamp, pad2 } from "@/lib/utils";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import type { Project } from "@/types";
import SectionIndex from "@/components/ui/SectionIndex";
import TechChip from "@/components/ui/TechChip";
import ViewfinderCorners from "@/components/ui/ViewfinderCorners";
import MagneticButton from "@/components/ui/MagneticButton";
import { useLenis } from "@/hooks/useLenis";

/** Intro + semua proyek + panel penutup (GitHub). */
const PANEL_COUNT = projects.length + 2;

function labelFor(active: number): string {
    if (active <= 0) return "INTRO";
    if (active >= PANEL_COUNT - 1) return "GITHUB";
    return `PROJECT ${pad2(active)} / ${pad2(projects.length)}`;
}

const PANEL_BASE =
    "relative flex shrink-0 items-center border-b border-hairline px-6 py-20 md:h-screen md:w-screen md:border-r md:border-b-0 md:px-24 md:pt-28 md:pb-24";

function IntroPanel() {
    return (
        <div data-project-panel className={PANEL_BASE}>
            <div className="relative flex w-full flex-col gap-8">
                <SectionIndex index="04" label="PINNED SHOWCASE" />
                <h2 className="display-heading text-[clamp(3rem,10vw,9rem)]">
                    Selected
                    <br />
                    <span className="text-outline-lime">Works</span>
                </h2>
                <p className="max-w-lg text-base text-muted md:text-lg">
                    {pad2(projects.length)} projects across deep learning, multi-branch
                    inventory, and hospital operations. Each one shipped as a complete
                    system, not just a model or a mockup.
                </p>
                <p className="hud-label hidden items-center gap-3 text-cyan md:flex">
                    SCROLL TO TRAVERSE
                    <span aria-hidden="true" className="h-px w-16 bg-cyan" />
                    <span aria-hidden="true">&rarr;</span>
                </p>
            </div>
        </div>
    );
}

function ProjectPanel({ project }: { project: Project }) {
    return (
        <article data-project-panel className={PANEL_BASE}>
            {/* Nomor raksasa sebagai latar */}
            <span
                aria-hidden="true"
                className="display-heading text-outline pointer-events-none absolute right-6 bottom-4 text-[clamp(7rem,18vw,16rem)] opacity-[0.12] select-none md:right-20 md:bottom-12"
            >
                {project.index}
            </span>

            <div className="relative grid w-full gap-10 md:grid-cols-12 md:items-center md:gap-12">
                {/* Kolom kiri: narasi */}
                <div className="flex flex-col gap-6 md:col-span-7">
                    <SectionIndex
                        index={project.index}
                        label={project.category.toUpperCase()}
                    />

                    <h3 className="display-heading text-[clamp(2.25rem,5.2vw,5.5rem)]">
                        {project.title}
                    </h3>

                    <p className="max-w-2xl text-sm text-muted md:text-base">
                        {project.summary}
                    </p>

                    <ul className="flex max-w-2xl flex-col gap-3">
                        {project.highlights.map((highlight) => (
                            <li
                                key={highlight}
                                className="flex items-start gap-3 text-sm text-paper/90"
                            >
                                <span
                                    aria-hidden="true"
                                    className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-lime"
                                />
                                {highlight}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Kolom kanan: lembar spesifikasi */}
                <ViewfinderCorners
                    className="md:col-span-5"
                    label={`SPEC // ${project.index}`}
                    tone="lime"
                >
                    <div className="surface-panel flex flex-col gap-6 p-6 pt-12 md:p-8 md:pt-14">
                        <dl className="divide-y divide-hairline">
                            {project.specs.map((spec) => (
                                <div
                                    key={spec.label}
                                    className="flex items-baseline justify-between gap-6 py-3"
                                >
                                    <dt className="hud-label shrink-0 text-cyan">{spec.label}</dt>
                                    <dd className="text-right text-sm text-paper">
                                        {spec.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>

                        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                            {project.stack.map((tech) => (
                                <li key={tech}>
                                    <TechChip label={tech} tone="muted" />
                                </li>
                            ))}
                        </ul>

                        {project.repoUrl ? (
                            <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="hud-label group inline-flex items-center justify-between gap-3 border border-lime px-5 py-4 text-lime transition-colors duration-300 hover:bg-lime hover:text-obsidian"
                            >
                                View Repository
                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </a>
                        ) : null}
                    </div>
                </ViewfinderCorners>
            </div>
        </article>
    );
}

function OutroPanel() {
    return (
        <div data-project-panel className={PANEL_BASE}>
            <div className="relative flex w-full flex-col items-start gap-8">
                <SectionIndex index="03" label="END OF ARCHIVE" tone="cyan" />
                <h3 className="display-heading text-[clamp(2.5rem,7vw,7rem)]">
                    More on
                    <br />
                    <span className="text-lime">GitHub</span>
                </h3>
                <MagneticButton
                    href={profile.github.href}
                    external
                    className="hud-label group inline-flex bg-lime px-6 py-4 text-obsidian transition-colors duration-300 hover:bg-paper"
                >
                    <GitHubIcon aria-hidden="true" className="h-4 w-4" />
                    github.com/{profile.github.label}
                    <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                </MagneticButton>
            </div>
        </div>
    );
}

export default function PinnedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  const lenis = useLenis();
  const lenisRef = useRef(lenis);

  // Efek utama berjalan sekali; ref ini menjaga handler fokus tetap memakai Lenis terbaru
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop & tablet: pin + geser horizontal
      mm.add("(min-width: 768px)", () => {
        const track = trackRef.current;
        if (!track) return;

        const getDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (barRef.current) {
                barRef.current.style.transform = `scaleX(${self.progress})`;
              }
              if (counterRef.current) {
                const active = clamp(
                  Math.round(self.progress * (PANEL_COUNT - 1)),
                  0,
                  PANEL_COUNT - 1,
                );
                counterRef.current.textContent = labelFor(active);
              }
            },
          },
        });

        const st = tween.scrollTrigger;

        // Keyboard: saat elemen di panel yang belum terlihat mendapat fokus,
        // gulung halaman ke posisi progres panel itu agar panel masuk layar.
        const onFocusIn = (event: FocusEvent) => {
          if (!st) return;

          const target = event.target;
          if (!(target instanceof HTMLElement)) return;

          const panel = target.closest<HTMLElement>("[data-project-panel]");
          if (!panel) return;

          const distance = getDistance();
          if (distance <= 0) return;

          const offset = clamp(panel.offsetLeft, 0, distance);
          const y = st.start + (offset / distance) * (st.end - st.start);

          const instance = lenisRef.current;
          if (instance) {
            instance.scrollTo(y, { immediate: true, force: true });
          } else {
            window.scrollTo(0, y);
          }
        };

        track.addEventListener("focusin", onFocusIn);

        return () => {
          track.removeEventListener("focusin", onFocusIn);
        };
      });

      // Mobile: layout vertikal tanpa pin, hanya reveal ringan
      mm.add("(max-width: 767px)", () => {
        gsap.utils
          .toArray<HTMLElement>("[data-project-panel]")
          .forEach((panel) => {
            gsap.from(panel, {
              opacity: 0,
              y: 48,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: panel,
                start: "top 88%",
                once: true,
              },
            });
          });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-clip border-b border-hairline md:h-screen"
    >
      {/* Indikator progres (hanya desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-24 z-20 hidden flex-col items-end gap-2 md:flex"
      >
        <span ref={counterRef} className="hud-label text-paper">
          INTRO
        </span>
        <div className="h-[3px] w-40 overflow-hidden bg-white/15">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-lime"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex flex-col will-change-transform md:h-full md:w-max md:flex-row"
      >
        <IntroPanel />
        {projects.map((project) => (
          <ProjectPanel key={project.id} project={project} />
        ))}
        <OutroPanel />
      </div>
    </section>
  );
}