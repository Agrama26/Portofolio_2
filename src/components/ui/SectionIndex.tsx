import { cn } from "@/lib/utils";

type IndexTone = "lime" | "cyan" | "muted";

interface SectionIndexProps {
  index: string;
  label: string;
  tone?: IndexTone;
  className?: string;
}

const TONE_CLASS: Record<IndexTone, string> = {
  lime: "text-lime",
  cyan: "text-cyan",
  muted: "text-muted",
};

/** Label HUD bergaya [01 // ARCHIVE]. */
export default function SectionIndex({
  index,
  label,
  tone = "lime",
  className,
}: SectionIndexProps) {
  return (
    <p className={cn("hud-label", TONE_CLASS[tone], className)}>
      [{index} // {label}]
    </p>
  );
}