import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CornerTone = "lime" | "cyan" | "paper" | "obsidian";

interface ViewfinderCornersProps {
  children?: ReactNode;
  className?: string;
  /** Panjang lengan bracket dalam px. */
  size?: number;
  /** Tebal garis bracket dalam px. */
  thickness?: number;
  tone?: CornerTone;
  /** Label HUD kecil di dalam sudut kiri atas, mis. "REC // 01". */
  label?: string;
  /** Sudut bergeser keluar saat hover. */
  expandOnHover?: boolean;
}

const TONE_COLOR: Record<CornerTone, string> = {
  lime: "var(--color-lime)",
  cyan: "var(--color-cyan)",
  paper: "var(--color-paper)",
  obsidian: "var(--color-obsidian)",
};

interface CornerConfig {
  key: string;
  position: string;
  hover: string;
  borders: ("Top" | "Right" | "Bottom" | "Left")[];
}

const CORNERS: readonly CornerConfig[] = [
  {
    key: "tl",
    position: "top-0 left-0",
    hover: "group-hover/vf:-translate-x-1.5 group-hover/vf:-translate-y-1.5",
    borders: ["Top", "Left"],
  },
  {
    key: "tr",
    position: "top-0 right-0",
    hover: "group-hover/vf:translate-x-1.5 group-hover/vf:-translate-y-1.5",
    borders: ["Top", "Right"],
  },
  {
    key: "br",
    position: "right-0 bottom-0",
    hover: "group-hover/vf:translate-x-1.5 group-hover/vf:translate-y-1.5",
    borders: ["Bottom", "Right"],
  },
  {
    key: "bl",
    position: "bottom-0 left-0",
    hover: "group-hover/vf:-translate-x-1.5 group-hover/vf:translate-y-1.5",
    borders: ["Bottom", "Left"],
  },
] as const;

export default function ViewfinderCorners({
  children,
  className,
  size = 22,
  thickness = 2,
  tone = "lime",
  label,
  expandOnHover = true,
}: ViewfinderCornersProps) {
  const color = TONE_COLOR[tone];

  const cornerStyle = (borders: CornerConfig["borders"]): CSSProperties => {
    const style: Record<string, string | number> = {
      width: size,
      height: size,
      borderColor: color,
    };
    borders.forEach((side) => {
      style[`border${side}Width`] = thickness;
      style[`border${side}Style`] = "solid";
    });
    return style as CSSProperties;
  };

  return (
    <div className={cn("group/vf relative", className)}>
      {children}

      {CORNERS.map((corner) => (
        <span
          key={corner.key}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute z-10 transition-transform duration-300 ease-out",
            corner.position,
            expandOnHover && corner.hover,
          )}
          style={cornerStyle(corner.borders)}
        />
      ))}

      {label ? (
        <span
          className="hud-label pointer-events-none absolute top-3 left-4 z-10"
          style={{ color }}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
}