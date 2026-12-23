import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import gsap from "gsap";
import { ChevronLeft, ChevronRight, UserRound } from "lucide-react";
import { characters } from "./characters";

export default function CharacterSelect() {
  const root = useRef<HTMLElement>(null);
  const startX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [missing, setMissing] = useState<Record<string, boolean>>({});
  const active = characters[index];

  const step = (dir: number) =>
    setIndex((i) => (i + dir + characters.length) % characters.length);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".char-figure", { x: 60, autoAlpha: 0, duration: 0.45, ease: "power3.out" });
      });
    }, root);
    return () => ctx.revert();
  }, [index]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  const onPointerUp = (e: PointerEvent) => {
    if (startX.current === null) return;
    const delta = e.clientX - startX.current;
    if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
    startX.current = null;
  };

  return (
    <section
      id="characters"
      ref={root}
      onKeyDown={onKeyDown}
      className="grid min-h-svh items-center gap-8 bg-paper px-6 py-20 text-ink md:grid-cols-[1fr_1.2fr] md:px-16"
    >
      <div>
        <p className="hud mb-4">[02] Character select</p>
        <h2 className="display text-4xl md:text-6xl">{active.name}</h2>
        <p className="mt-6 max-w-md" aria-live="polite">{active.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {active.skills.map((s) => (
            <li key={s} className="hud border border-ink/20 px-3 py-1">{s}</li>
          ))}
        </ul>
        <div className="mt-10 flex gap-2">
          <button onClick={() => step(-1)} aria-label="Previous character" className="border border-ink p-3">
            <ChevronLeft />
          </button>
          <button onClick={() => step(1)} aria-label="Next character" className="border border-ink p-3">
            <ChevronRight />
          </button>
        </div>
      </div>

      <div>
        <div
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (startX.current = null)}
          className="relative h-[60svh] touch-pan-y select-none overflow-hidden bg-surface text-paper"
        >
          <div key={active.id} className="char-figure flex h-full items-end justify-center">
            {missing[active.id] ? (
              <UserRound className="h-4/5 w-4/5 text-white/10" strokeWidth={0.6} />
            ) : (
              <img
                src={active.photo}
                alt={`Agung in ${active.outfit.toLowerCase()}`}
                draggable={false}
                onError={() => setMissing((m) => ({ ...m, [active.id]: true }))}
                className="h-full w-full object-contain object-bottom"
              />
            )}
          </div>
          <p className="hud absolute left-4 top-4 text-lime">{active.outfit}</p>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2">
          {characters.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              className={`hud border-2 px-1 py-3 ${i === index ? "border-ink bg-lime" : "border-ink/15"}`}
            >
              {c.id}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}