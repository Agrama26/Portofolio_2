import { cn } from "@/lib/utils";

interface MarqueeTextProps {
  items: readonly string[];
  className?: string;
  itemClassName?: string;
  /** Durasi satu putaran penuh dalam detik. */
  duration?: number;
}

export default function MarqueeText({
  items,
  className,
  itemClassName,
  duration = 40,
}: MarqueeTextProps) {
  const renderGroup = (hidden: boolean) => (
    <ul
      aria-hidden={hidden ? true : undefined}
      className="flex shrink-0 items-center"
    >
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className={cn("hud-label whitespace-nowrap", itemClassName)}>
            {item}
          </span>
          <span aria-hidden="true" className="hud-label mx-6 text-lime">
            //
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        className="flex w-max animate-marquee hover:[animation-play-state:paused]"
        style={{ animationDuration: `${duration}s` }}
      >
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}