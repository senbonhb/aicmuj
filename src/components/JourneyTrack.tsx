import type { ReactNode } from "react";
import { Stagger, StaggerItem } from "./motion";
import { cn } from "./ui";

/**
 * Four checkpoints joined by segments; an orange fill sweeps along each
 * segment on a loop (the "sweeping timeline line" from the motion spec).
 */
export function JourneyTrack({
  points,
  labels,
}: {
  points: { content: ReactNode; active?: boolean }[];
  labels: { kicker?: string; title: string; body: string }[];
}) {
  return (
    <div className="flex flex-col gap-6">
      {/* desktop / tablet: horizontal track */}
      <div className="hidden items-center sm:flex">
        {points.map((p, i) => (
          <div key={i} className={cn("flex items-center", i < points.length - 1 && "flex-1")}>
            <Checkpoint active={p.active}>{p.content}</Checkpoint>
            {i < points.length - 1 && (
              <div className="relative mx-0 h-1.5 flex-1 overflow-hidden rounded-full bg-ink/12">
                <div className="absolute inset-0 animate-sweep rounded-full bg-accent" style={{ animationDelay: `${i * -2.6}s` }} />
              </div>
            )}
          </div>
        ))}
      </div>
      <Stagger className="grid gap-8 sm:grid-cols-4 sm:gap-6" gap={0.12}>
        {labels.map((l, i) => (
          <StaggerItem key={l.title} className="flex gap-4 sm:block">
            <div className="flex flex-col items-center sm:hidden">
              <Checkpoint active={points[i]?.active}>{points[i]?.content}</Checkpoint>
              {i < labels.length - 1 && (
                <div className="relative mt-2 w-1.5 flex-1 overflow-hidden rounded-full bg-ink/12">
                  <div className="absolute inset-0 animate-sweep rounded-full bg-accent [animation-name:sweep-down]" />
                </div>
              )}
            </div>
            <div className="flex flex-col gap-1.5 pb-2">
              {l.kicker && <p className="text-[40px] font-semibold leading-none tracking-[-0.03em] text-accent">{l.kicker}</p>}
              <h3 className="text-[22px] font-semibold tracking-[-0.02em] lg:text-2xl">{l.title}</h3>
              <p className="text-[15px] leading-[22px] text-ink-soft lg:text-base">{l.body}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

function Checkpoint({ children, active }: { children: ReactNode; active?: boolean }) {
  return (
    <span
      className={cn(
        "grid size-[60px] shrink-0 place-items-center rounded-2xl text-lg font-semibold shadow-cloud",
        active ? "bg-accent text-white" : "bg-white text-ink",
      )}
    >
      {children}
    </span>
  );
}
