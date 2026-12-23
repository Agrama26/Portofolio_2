import { useLayoutEffect, useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import GitHubIcon from "@/components/ui/iconGitHub";
import { gsap } from "@/lib/gsap";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { profile, heroKeywords } from "@/data/profile";
import SectionIndex from "@/components/ui/SectionIndex";
import MarqueeText from "@/components/ui/MarqueeText";
import ViewfinderCorners from "@/components/ui/ViewfinderCorners";
import MagneticButton from "@/components/ui/MagneticButton";

interface NameLine {
    text: string;
    variant: "solid" | "outline";
    indent: string;
}

const NAME_LINES: readonly NameLine[] = [
    { text: "AGUNG", variant: "solid", indent: "" },
    { text: "RAMADHAN", variant: "outline", indent: "md:pl-[7vw]" },
    { text: "SETIAWAN", variant: "solid", indent: "md:pl-[2vw]" },
] as const;

const SUBJECT_ROWS: readonly { label: string; value: string }[] = [
    { label: "ROLE", value: "Full-Stack & AI Developer" },
    { label: "BASE", value: profile.location },
    { label: "ORIGIN", value: "Pangkalan Susu, Langkat" },
    { label: "STUDY", value: `D4 Informatics Eng. // GPA ${profile.education.gpa}` },
];

export default function KineticHero() {
    const sectionRef = useRef<HTMLElement>(null);
    const lenis = useLenis();
    const reducedMotion = useReducedMotion();

    useLayoutEffect(() => {
        if (reducedMotion) return;

        let removeListener: (() => void) | undefined;

        const ctx = gsap.context(() => {
            const scrollConfig = {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
            } as const;

            // Latar grid: parallax lambat
            gsap.to("[data-hero-bg]", {
                yPercent: 18,
                ease: "none",
                scrollTrigger: scrollConfig,
            });

            // Baris nama: bergeser berlawanan arah saat scroll
            gsap.utils.toArray<HTMLElement>("[data-line]").forEach((line, i) => {
                gsap.to(line, {
                    xPercent: i % 2 === 0 ? -6 : 6,
                    ease: "none",
                    scrollTrigger: scrollConfig,
                });
            });

            // Intro: dibuat dalam keadaan paused, dimainkan setelah preloader selesai
            const intro = gsap.timeline({
                paused: true,
                defaults: { ease: "power4.out" },
            });

            intro
                .from("[data-char]", {
                    yPercent: 115,
                    rotate: 8,
                    transformOrigin: "0% 100%",
                    duration: 1.1,
                    stagger: 0.035,
                })
                .from(
                    "[data-hero-fade]",
                    {
                        y: 24,
                        opacity: 0,
                        duration: 0.9,
                        stagger: 0.1,
                    },
                    "-=0.6",
                );

            const play = () => {
                intro.play();
            };

            if (document.documentElement.dataset.loaded === "true") {
                play();
            } else {
                window.addEventListener("preloader:done", play, { once: true });
                removeListener = () =>
                    window.removeEventListener("preloader:done", play);
            }
        }, sectionRef);

        return () => {
            removeListener?.();
            ctx.revert();
        };
    }, [reducedMotion]);

    const goToProjects = () => {
        const target = document.getElementById("projects");
        if (!target) return;
        if (lenis) {
            lenis.scrollTo(target, { duration: 1.8 });
        } else {
            target.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section
            id="hero"
            ref={sectionRef}
            className="relative flex min-h-screen flex-col overflow-hidden border-b border-hairline"
        >
            {/* Latar: grid + glow lime */}
            <div
                data-hero-bg
                aria-hidden="true"
                className="grid-lines pointer-events-none absolute inset-x-0 -top-[10%] h-[120%]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "radial-gradient(60% 50% at 78% 62%, rgba(204,255,0,0.10) 0%, rgba(204,255,0,0) 70%)",
                }}
            />

            <div className="relative flex flex-1 flex-col px-8 pt-24 pb-10 md:px-24 md:pt-28">
                {/* Baris meta atas */}
                <div
                    data-hero-fade
                    className="flex items-center justify-between gap-6"
                >
                    <SectionIndex index="00" label="INDEX" />
                    <p className="hud-label text-cyan">
                        {profile.location.toUpperCase()} // {profile.coordinates}
                    </p>
                </div>

                <div className="mt-auto flex flex-col gap-10 pt-12">
                    {/* Nama kinetik */}
                    <h1
                        aria-label={profile.fullName}
                        className="display-heading flex flex-col text-[clamp(2.75rem,11vw,9rem)]"
                    >
                        {NAME_LINES.map((line) => (
                            <span
                                key={line.text}
                                data-line
                                aria-hidden="true"
                                className={`block will-change-transform ${line.indent}`}
                            >
                                <span className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
                                    {line.text.split("").map((char, i) => (
                                        <span
                                            key={`${line.text}-${i}`}
                                            data-char
                                            className={`inline-block will-change-transform ${line.variant === "outline" ? "text-outline-lime" : ""
                                                }`}
                                        >
                                            {char}
                                        </span>
                                    ))}
                                </span>
                            </span>
                        ))}
                    </h1>

                    {/* Deskripsi + CTA + kartu subjek */}
                    <div className="grid items-end gap-8 lg:grid-cols-12">
                        <div className="flex flex-col gap-8 lg:col-span-7">
                            <p
                                data-hero-fade
                                className="max-w-xl text-base text-muted md:text-lg"
                            >
                                {profile.headline}. Building production-minded web systems and
                                applied computer vision, from field-collected datasets to
                                deployed full-stack products.
                            </p>

                            <div data-hero-fade className="flex flex-wrap items-center gap-8">
                                <MagneticButton
                                    onClick={goToProjects}
                                    className="hud-label group inline-flex bg-lime px-6 py-4 text-obsidian transition-colors duration-300 hover:bg-paper"
                                >
                                    View Projects
                                    <ArrowDownRight
                                        aria-hidden="true"
                                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                                    />
                                </MagneticButton>

                                <MagneticButton
                                    href={profile.github.href}
                                    external
                                    className="hud-label inline-flex border border-hairline px-6 py-4 text-paper transition-colors duration-300 hover:border-lime hover:text-lime"
                                >
                                    <GitHubIcon aria-hidden="true" className="h-4 w-4" />
                                    GitHub // {profile.github.label}
                                </MagneticButton>
                            </div>
                        </div>

                        <div data-hero-fade className="hidden lg:col-span-5 lg:block">
                            <ViewfinderCorners label="SUBJECT // 001" tone="lime">
                                <dl className="surface-panel divide-y divide-hairline px-6 pt-12 pb-3">
                                    {SUBJECT_ROWS.map((row) => (
                                        <div
                                            key={row.label}
                                            className="flex items-baseline justify-between gap-6 py-3"
                                        >
                                            <dt className="hud-label shrink-0 text-cyan">
                                                {row.label}
                                            </dt>
                                            <dd className="text-right text-sm text-paper">
                                                {row.value}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </ViewfinderCorners>
                        </div>
                    </div>
                </div>
            </div>

            {/* Marquee */}
            <div
                data-hero-fade
                className="relative mb-14 border-y border-hairline bg-obsidian/70 py-3"
            >
                <MarqueeText items={heroKeywords} duration={45} className="text-paper" />
            </div>
        </section>
    );
}