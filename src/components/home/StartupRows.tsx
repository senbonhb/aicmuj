import { StartupTile, startupSamples } from "../StartupTile";
import { cn } from "../ui";

/** Two rows of startup tiles sliding continuously in opposite directions (40s per loop). */
export function StartupRows() {
  const row1 = [...startupSamples, ...startupSamples.slice(0, 7)];
  const row2 = [...startupSamples.slice(3), ...startupSamples, ...startupSamples.slice(0, 2)];
  return (
    <div className="relative flex flex-col gap-4">
      <Row items={row1} direction="left" />
      <Row items={row2} direction="right" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-paper to-transparent sm:w-40" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-paper to-transparent sm:w-40" />
    </div>
  );
}

function Row({ items, direction }: { items: typeof startupSamples; direction: "left" | "right" }) {
  return (
    <div className="marquee overflow-hidden">
      <div
        className={cn("marquee-track flex w-max", direction === "left" ? "animate-marquee-left" : "animate-marquee-right")}
        style={{ ["--marquee-duration" as string]: "40s" }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-4 pr-4" aria-hidden={copy === 1}>
            {items.map((s, i) => (
              <StartupTile key={i} {...s} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
