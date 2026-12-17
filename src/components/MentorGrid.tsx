"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Chip, ImagePlaceholder } from "./ui";

const AREAS = ["Technology", "Business and finance", "Legal and IP", "Design and product", "Healthcare"] as const;

// Placeholder mentors from the design; AIC will add real names, photos and organisations.
const mentors = [
  { area: "Technology", focus: "AI and ML" },
  { area: "Business and finance", focus: "Fundraising" },
  { area: "Legal and IP", focus: "Patents" },
  { area: "Design and product", focus: "UX" },
  { area: "Healthcare", focus: "MedTech" },
  { area: "Technology", focus: "Hardware" },
  { area: "Business and finance", focus: "Go-to-market" },
  { area: "Design and product", focus: "Branding" },
];

export function MentorGrid() {
  const [filter, setFilter] = useState("All");
  const list = mentors.map((m, i) => ({ ...m, id: i })).filter((m) => filter === "All" || m.area === filter);

  return (
    <div>
      <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-7 sm:mx-0 sm:flex-wrap sm:px-0">
        {["All", ...AREAS].map((a) => (
          <Chip key={a} active={filter === a} onClick={() => setFilter(a)} className="shrink-0">
            {a}
          </Chip>
        ))}
      </div>
      <motion.div layout className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((m) => (
            <motion.article
              layout
              key={m.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="group overflow-hidden rounded-[18px] bg-white ring-1 ring-line transition-shadow hover:shadow-lift"
            >
              <ImagePlaceholder label="Photo: mentor" className="h-[240px] rounded-none border-0" />
              <div className="flex flex-col gap-2 p-5">
                <h3 className="text-[21px] font-semibold tracking-[-0.02em]">Mentor name</h3>
                <p className="text-[15px] text-ink-soft">Role, Organisation</p>
                <div className="flex flex-wrap gap-1.5 pt-1.5">
                  <span className="rounded-md bg-sky-soft px-2.5 py-1 text-xs font-medium">{m.area}</span>
                  <span className="rounded-md bg-paper px-2.5 py-1 text-xs font-medium">{m.focus}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
