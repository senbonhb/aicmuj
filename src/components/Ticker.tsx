import { cn } from "./ui";

/**
 * Endless ticker strip. The item list is rendered twice and the track slides
 * by exactly half its width, so the loop never jumps.
 * Motion spec: orange tickers move left (30s per loop), sky tickers move right (40s).
 */
export function Ticker({
  items,
  tone = "accent",
  direction,
  duration,
}: {
  items: string[];
  tone?: "accent" | "sky";
  direction?: "left" | "right";
  duration?: number;
}) {
  const dir = direction ?? (tone === "accent" ? "left" : "right");
  const secs = duration ?? (tone === "accent" ? 30 : 40);
  // Repeat the list so one half is always wider than the widest screen.
  const half = Array.from({ length: Math.max(2, Math.ceil(12 / items.length)) }, () => items).flat();

  return (
    <div
      className={cn(
        "marquee relative flex h-16 items-center overflow-hidden md:h-[84px]",
        tone === "accent" ? "bg-accent text-white" : "bg-sky text-ink",
      )}
      aria-label={items.join(", ")}
      role="marquee"
    >
      <div
        className={cn("marquee-track flex w-max", dir === "left" ? "animate-marquee-left" : "animate-marquee-right")}
        style={{ ["--marquee-duration" as string]: `${secs}s` }}
        aria-hidden
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {half.map((item, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span className="whitespace-nowrap px-[18px] text-2xl font-semibold leading-9 tracking-[-0.02em] md:text-[30px]">
                  {item}
                </span>
                <span className="px-[18px] text-lg md:text-[22px]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
