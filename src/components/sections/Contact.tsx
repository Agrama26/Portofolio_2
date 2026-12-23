import { useEffect, useRef } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import GitHubIcon from "@/components/ui/iconGitHub";
import { gsap } from "@/lib/gsap";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { profile } from "@/data/profile";
import SectionIndex from "@/components/ui/SectionIndex";
import ViewfinderCorners from "@/components/ui/ViewfinderCorners";
import MagneticButton from "@/components/ui/MagneticButton";

const INFO_ROWS: readonly { label: string; value: string }[] = [
  { label: "BASE", value: profile.location },
  { label: "ORIGIN", value: profile.origin },
  { label: "STUDY", value: profile.education.institution },
  { label: "GITHUB", value: `github.com/${profile.github.label}` },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 55%",
          once: true,
        },
      });

      tl.from("[data-contact-line]", {
        yPercent: 110,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.12,
      }).from(
        "[data-contact-fade]",
        {
          y: 24,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
        },
        "-=0.7",
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const backToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="grid-lines relative flex min-h-screen flex-col justify-between overflow-hidden px-8 pt-28 pb-24 md:px-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 45% at 20% 75%, rgba(204,255,0,0.09) 0%, rgba(204,255,0,0) 70%)",
        }}
      />

      <div className="relative flex flex-col gap-10">
        <SectionIndex index="07" label="TRANSMIT" />

        <h2
          aria-label="Let's build something together"
          className="display-heading flex flex-col text-[clamp(3rem,11vw,10rem)]"
        >
          <span aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
            <span data-contact-line className="block">
              Let&rsquo;s build
            </span>
          </span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
            <span data-contact-line className="text-outline-lime block">
              something
            </span>
          </span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
            <span data-contact-line className="block text-lime">
              together.
            </span>
          </span>
        </h2>
      </div>

      <div className="relative mt-16 grid items-end gap-10 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-6">
          <p data-contact-fade className="max-w-lg text-base text-muted md:text-lg">
            Open to full-stack and applied AI work. The fastest way to see how I
            build is through the code, so start with the repositories.
          </p>

          <div data-contact-fade>
            <div data-contact-fade>
              <MagneticButton
                href={profile.github.href}
                external
                strength={0.4}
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
        </div>

        <div data-contact-fade className="lg:col-span-6">
          <ViewfinderCorners label="TRANSMIT // 005" tone="lime">
            <dl className="surface-panel divide-y divide-hairline px-6 pt-12 pb-3">
              {INFO_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-6 py-3"
                >
                  <dt className="hud-label shrink-0 text-cyan">{row.label}</dt>
                  <dd className="text-right text-sm text-paper">{row.value}</dd>
                </div>
              ))}
            </dl>
          </ViewfinderCorners>
        </div>
      </div>

      <footer
        data-contact-fade
        className="relative mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6"
      >
        <p className="hud-label text-muted">
          &copy; 2026 {profile.fullName}
        </p>
        <button
          type="button"
          onClick={backToTop}
          className="hud-label group inline-flex items-center gap-3 text-paper transition-colors duration-300 hover:text-lime"
        >
          Back to top
          <ArrowUp
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
          />
        </button>
      </footer>
    </section>
  );
}