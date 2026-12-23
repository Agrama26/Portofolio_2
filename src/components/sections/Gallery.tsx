import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn, pad2 } from "@/lib/utils";
import { galleryOrgs, galleryPhotos } from "@/data/gallery";
import type { GalleryPhoto } from "@/types";
import SectionIndex from "@/components/ui/SectionIndex";
import ViewfinderCorners from "@/components/ui/ViewfinderCorners";

const ALL = "all";
const ORG_BY_ID = new Map(galleryOrgs.map((org) => [org.id, org]));

interface PhotoFaceProps {
  photo: GalleryPhoto;
  index: number;
  className?: string;
  imageClassName?: string;
  loading?: "lazy" | "eager";
}

/** Foto asli bila `src` ada, placeholder HUD bila belum. */
function PhotoFace({
  photo,
  index,
  className,
  imageClassName,
  loading = "lazy",
}: PhotoFaceProps) {
  if (photo.src) {
    return (
      <img
        src={photo.src}
        alt={photo.alt}
        loading={loading}
        decoding="async"
        draggable={false}
        className={cn("h-full w-full", imageClassName)}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Foto belum tersedia: ${photo.alt}`}
      className={cn(
        "grid-lines flex h-full w-full flex-col items-center justify-center gap-3 bg-surface text-muted",
        className,
      )}
    >
      <span className="display-heading text-outline text-[clamp(3rem,8vw,6rem)] opacity-40">
        {pad2(index + 1)}
      </span>
      <span className="hud-label">PHOTO PENDING</span>
    </div>
  );
}

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const firstRun = useRef(true);

  const lenis = useLenis();
  const reducedMotion = useReducedMotion();

  const [filter, setFilter] = useState<string>(ALL);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible = useMemo(
    () =>
      filter === ALL
        ? galleryPhotos
        : galleryPhotos.filter((photo) => photo.orgId === filter),
    [filter],
  );

  const isOpen = openIndex !== null;
  const activePhoto = openIndex !== null ? visible[openIndex] : undefined;
  const activeOrg = activePhoto ? ORG_BY_ID.get(activePhoto.orgId) : undefined;

  /* Judul: sekali saat section mendekat */
  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-archive-title]", {
        yPercent: 110,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: "[data-archive-header]",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  /* Foto masuk saat scroll, dan diulang setiap filter berganti */
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) return;

      gsap.from("[data-photo]", {
        opacity: 0,
        y: 32,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.06,
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    // Tinggi grid berubah saat filter berganti: hitung ulang trigger di bawahnya
    const raf = requestAnimationFrame(() => {
      if (!firstRun.current) ScrollTrigger.refresh();
      firstRun.current = false;
    });

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [filter, reducedMotion]);

  const close = useCallback(() => setOpenIndex(null), []);

  const move = useCallback(
    (direction: 1 | -1) => {
      setOpenIndex((index) => {
        if (index === null || visible.length === 0) return null;
        return (index + direction + visible.length) % visible.length;
      });
    },
    [visible.length],
  );

  /* Lightbox: kunci scroll, fokus, keyboard, jebakan Tab */
  useEffect(() => {
    if (!isOpen) return;

    const previous = document.activeElement as HTMLElement | null;
    lenis?.stop();
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowRight") {
        move(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        move(-1);
        return;
      }
      if (event.key === "Tab") {
        const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(
          "button:not([disabled])",
        );
        if (!nodes || nodes.length === 0) return;

        const first = nodes[0];
        const last = nodes[nodes.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      lenis?.start();
      previous?.focus();
    };
  }, [isOpen, lenis, close, move]);

  const onBackdropClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget) close();
  };

  const countFor = (orgId: string) =>
    galleryPhotos.filter((photo) => photo.orgId === orgId).length;

  const filters: readonly { id: string; label: string; count: number }[] = [
    { id: ALL, label: "ALL", count: galleryPhotos.length },
    ...galleryOrgs.map((org) => ({
      id: org.id,
      label: org.short,
      count: countFor(org.id),
    })),
  ];

  const activeFilterOrg = filter === ALL ? undefined : ORG_BY_ID.get(filter);

  return (
    <section
      id="archive"
      ref={sectionRef}
      className="relative border-b border-hairline px-6 py-28 md:px-24 md:py-40"
    >
      {/* Header */}
      <div data-archive-header className="mb-12 flex flex-col gap-6 md:mb-16">
        <SectionIndex index="06" label="ARCHIVE" />
        <h2 className="display-heading flex flex-col text-[clamp(3rem,10vw,9rem)]">
          <span className="block overflow-hidden pb-[0.08em]">
            <span data-archive-title className="block">
              Campus
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span data-archive-title className="text-outline-lime block">
              Archive
            </span>
          </span>
        </h2>
        <p className="max-w-xl text-sm text-muted md:text-base">
          Documentation of activities from the organizations I took part in
          during university.
        </p>
      </div>

      {/* Filter */}
      <div className="mb-8 flex flex-col gap-4 md:mb-12">
        <ul aria-label="Filter organisasi" className="flex flex-wrap gap-2">
          {filters.map((item) => {
            const isActive = item.id === filter;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "hud-label inline-flex items-center gap-2 border px-4 py-3 transition-colors duration-300",
                    isActive
                      ? "border-lime bg-lime text-obsidian"
                      : "border-hairline text-paper hover:border-lime hover:text-lime",
                  )}
                >
                  {item.label}
                  <span className={isActive ? "opacity-70" : "text-muted"}>
                    {pad2(item.count)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <p
          aria-live="polite"
          className="hud-label flex flex-wrap items-center gap-x-4 gap-y-1 text-cyan"
        >
          <span>
            SHOWING {pad2(visible.length)} / {pad2(galleryPhotos.length)}
          </span>
          {activeFilterOrg ? (
            <span className="text-muted">
              {activeFilterOrg.role.toUpperCase()} // {activeFilterOrg.period}
            </span>
          ) : null}
        </p>
      </div>

      {/* Grid */}
      {visible.length === 0 ? (
        <p className="hud-label text-muted">NO PHOTOS YET</p>
      ) : (
        <ul
          ref={gridRef}
          aria-label="Foto kegiatan organisasi"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((photo, i) => {
            const org = ORG_BY_ID.get(photo.orgId);
            return (
              <li key={photo.id} data-photo>
                <ViewfinderCorners tone="lime" size={18}>
                  <button
                    type="button"
                    data-cursor-label="VIEW"
                    onClick={() => setOpenIndex(i)}
                    aria-label={`Perbesar foto: ${photo.caption}`}
                    className="group relative block aspect-[4/3] w-full overflow-hidden border border-hairline text-left"
                  >
                    <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                      <PhotoFace
                        photo={photo}
                        index={i}
                        imageClassName="object-cover"
                      />
                    </div>

                    <span className="hud-label pointer-events-none absolute top-3 left-3 bg-obsidian/80 px-2 py-1 text-lime">
                      {pad2(i + 1)}
                    </span>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent px-4 pt-10 pb-4 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                      <span className="hud-label text-cyan">
                        {org?.short}
                        {photo.year ? ` // ${photo.year}` : ""}
                      </span>
                      <span className="text-sm text-paper">{photo.caption}</span>
                    </div>
                  </button>
                </ViewfinderCorners>
              </li>
            );
          })}
        </ul>
      )}

      {/* Lightbox */}
      {isOpen && activePhoto ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ${pad2((openIndex ?? 0) + 1)} dari ${pad2(visible.length)}: ${activePhoto.caption}`}
          onClick={onBackdropClick}
          className="fixed inset-0 z-[125] flex animate-fade-up flex-col bg-obsidian/95 backdrop-blur-sm"
          style={{
            paddingTop: "max(1rem, env(safe-area-inset-top))",
            paddingBottom: "max(1rem, env(safe-area-inset-bottom))",
          }}
        >
          <div
            onClick={onBackdropClick}
            className="flex items-center justify-between gap-4 px-4 md:px-10"
          >
            <p className="hud-label text-lime tabular-nums">
              [{pad2((openIndex ?? 0) + 1)} / {pad2(visible.length)}]
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Tutup"
              className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-paper transition-colors duration-300 hover:border-lime hover:text-lime"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

          <div
            onClick={onBackdropClick}
            className="flex min-h-0 flex-1 items-center justify-center gap-2 px-2 md:gap-6 md:px-10"
          >
            <button
              type="button"
              onClick={() => move(-1)}
              disabled={visible.length < 2}
              aria-label="Foto sebelumnya"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-hairline text-paper transition-colors duration-300 hover:border-lime hover:text-lime disabled:opacity-30"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>

            <figure className="flex min-h-0 min-w-0 flex-1 flex-col items-center gap-5">
              <div className="flex min-h-0 w-full flex-1 items-center justify-center">
                {activePhoto.src ? (
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    decoding="async"
                    draggable={false}
                    className="max-h-[68vh] w-auto max-w-full border border-hairline object-contain"
                  />
                ) : (
                  <div className="aspect-[4/3] w-full max-w-3xl border border-hairline">
                    <PhotoFace photo={activePhoto} index={openIndex ?? 0} />
                  </div>
                )}
              </div>

              <figcaption className="flex max-w-2xl flex-col items-center gap-2 text-center">
                <span className="hud-label text-cyan">
                  {activeOrg?.name.toUpperCase()}
                  {activePhoto.year ? ` // ${activePhoto.year}` : ""}
                </span>
                <span className="text-sm text-paper md:text-base">
                  {activePhoto.caption}
                </span>
                {activeOrg ? (
                  <span className="hud-label text-muted">
                    {activeOrg.role.toUpperCase()} // {activeOrg.period}
                  </span>
                ) : null}
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={() => move(1)}
              disabled={visible.length < 2}
              aria-label="Foto berikutnya"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-hairline text-paper transition-colors duration-300 hover:border-lime hover:text-lime disabled:opacity-30"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}