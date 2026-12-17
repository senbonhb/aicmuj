import { Box, Cpu, Eye, HeartPulse, Leaf, Stethoscope, Zap, type LucideIcon } from "lucide-react";
import { toneClasses, type Tone } from "@/lib/site";
import { cn } from "./ui";

export const sectorIcon: Record<string, LucideIcon> = {
  "AI and deep tech": Cpu,
  "Climate and EV": Leaf,
  HealthTech: Stethoscope,
  "AR and VR": Eye,
  "EV charging": Zap,
  Hardware: Box,
  "Environmental health": HeartPulse,
  Environment: Leaf,
};

export type StartupSample = { sector: string; tone: Tone };

// Order of the sample tiles in the Figma slideshow.
export const startupSamples: StartupSample[] = [
  { sector: "AI and deep tech", tone: "sky" },
  { sector: "Climate and EV", tone: "navy" },
  { sector: "HealthTech", tone: "white" },
  { sector: "AR and VR", tone: "accent" },
  { sector: "EV charging", tone: "mustard" },
  { sector: "Hardware", tone: "white" },
  { sector: "Environmental health", tone: "sky" },
  { sector: "AI and deep tech", tone: "navy" },
];

/** Compact tile used in the home page's sliding rows. */
export function StartupTile({ sector, tone, name = "Startup name" }: StartupSample & { name?: string }) {
  const t = toneClasses[tone];
  const Icon = sectorIcon[sector] ?? Cpu;
  return (
    <article
      className={cn(
        "flex h-[200px] w-[230px] shrink-0 flex-col gap-3 rounded-[22px] p-5 transition-transform duration-300 hover:-translate-y-1.5 sm:h-[250px] sm:w-[288px] sm:p-[22px]",
        t.bg,
        t.text,
        t.border,
      )}
    >
      <span className={cn("w-fit rounded-full border px-2.5 py-1 text-xs font-medium", t.chip)}>{sector}</span>
      <span className="flex-1" />
      <Icon className="size-8 sm:size-9" strokeWidth={1.6} aria-hidden />
      <h3 className="text-xl font-semibold tracking-[-0.02em] sm:text-[22px]">{name}</h3>
      <p className="text-sm opacity-85">One line on what they build.</p>
    </article>
  );
}
