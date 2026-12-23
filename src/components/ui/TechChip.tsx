import { cn } from "@/lib/utils";

type ChipTone = "cyan" | "lime" | "muted";

interface TechChipProps {
  label: string;
  tone?: ChipTone;
  className?: string;
}

const TONE_CLASS: Record<ChipTone, string> = {
  cyan: "border-cyan/40 text-cyan",
  lime: "border-lime/40 text-lime",
  muted: "border-hairline text-muted",
};

export default function TechChip({
  label,
  tone = "cyan",
  className,
}: TechChipProps) {
  return (
    <span
      className={cn(
        "hud-label inline-flex items-center border px-2.5 py-1.5",
        TONE_CLASS[tone],
        className,
      )}
    >
      {label}
    </span>
  );
}