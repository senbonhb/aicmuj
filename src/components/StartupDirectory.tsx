"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { sectors, toneClasses, type Tone } from "@/lib/site";
import { sectorIcon } from "./StartupTile";
import { Chip, GridPaper, cn } from "./ui";

type Startup = { letter: string; sector: string; stage: string; tone: Tone };

// Placeholder directory: AIC will replace these with the real list.
const tones: Tone[] = ["sky", "navy", "white", "accent", "mustard", "white"];
const stages = ["Incubation", "Incubation", "Pre-incubation", "Incubation", "Pre-incubation", "Incubation", "Pre-incubation", "Graduated"];
const sectorOrder = ["AI and deep tech", "Climate and EV", "HealthTech", "AR and VR", "Climate and EV", "Hardware", "Environment", "AI and deep tech", "HealthTech", "Hardware", "AI and deep tech", "Environment"];

const startups: Startup[] = Array.from({ length: 24 }, (_, i) => ({
  letter: String.fromCharCode(65 + (i % 26)),
  sector: sectorOrder[i % sectorOrder.length],
  stage: stages[i % stages.length],
  tone: tones[i % tones.length],
}));

const PAGE = 12;

export function StartupDirectory() {
  const [filter, setFilter] = useState<string>("All");
  const [shown, setShown] = useState(PAGE);
  const list = startups.filter((s) => filter === "All" || s.sector === filter);
  const visible = list.slice(0, shown);

  return (
    <div>
      <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-7 sm:mx-0 sm:flex-wrap sm:px-0">
        {["All", ...sectors].map((s) => (
          <Chip
            key={s}
            active={filter === s}
            onClick={() => {
              setFilter(s);
              setShown(PAGE);
            }}
            className="shrink-0"
          >
            {s}
          </Chip>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-3xl bg-sky-panel p-4 sm:p-6">
        <GridPaper />
        <motion.div layout className="relative grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((s, i) => {
              const t = toneClasses[s.tone];
              const Icon = sectorIcon[s.sector];
              return (
                <motion.a
                  layout
                  key={s.letter + s.sector}
                  href="#"
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: (i % PAGE) * 0.03 }}
                  className={cn(
                    "group flex min-h-[300px] flex-col gap-3 rounded-[20px] p-[22px] transition-shadow hover:shadow-lift",
                    t.bg,
                    t.text,
                    t.border,
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span className={cn("grid size-[52px] place-items-center rounded-[14px] border text-xl font-semibold", t.chip)}>
                      {s.letter}
                    </span>
                    <span className={cn("rounded-full border px-2.5 py-1 text-xs font-medium", t.chip)}>{s.stage}</span>
                  </div>
                  <span className="flex-1" />
                  <Icon className="size-9" strokeWidth={1.6} aria-hidden />
                  <h3 className="text-2xl font-semibold tracking-[-0.02em]">Startup name</h3>
                  <p className="text-sm opacity-85">One line on what they build. {s.sector}.</p>
                  <span className="flex items-center gap-1.5 text-sm font-medium">
                    Visit website
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </motion.a>
              );
            })}
          </AnimatePresence>
        </motion.div>
        {visible.length === 0 && <p className="relative py-16 text-center text-ink-soft">No startups in this sector yet.</p>}
      </div>

      {shown < list.length && (
        <div className="flex justify-center pt-8">
          <button
            type="button"
            onClick={() => setShown((n) => n + PAGE)}
            className="inline-flex items-center gap-3 rounded-[10px] py-3.5 pl-[22px] pr-[18px] font-medium ring-[1.5px] ring-inset ring-ink/80 transition-colors hover:bg-ink hover:text-white"
          >
            Load more startups <ChevronDown className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
