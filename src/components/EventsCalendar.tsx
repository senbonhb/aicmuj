"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { GridPaper, cn } from "./ui";

type EventType = "Pitch night" | "Office hours" | "Workshop";
type CalEvent = { date: string; title: string; type: EventType; time: string; place: string };

// Sample events from the design. In production these would come from AIC's calendar feed.
const EVENTS: CalEvent[] = [
  { date: "2026-11-12", title: "Startup bootcamp", type: "Workshop", time: "Thu · 10:00 AM", place: "AIC event hall" },
  { date: "2026-11-26", title: "Founder office hours", type: "Office hours", time: "Thu · 11:00 AM", place: "Mentor rooms" },
  { date: "2026-12-03", title: "Design thinking workshop", type: "Workshop", time: "Thu · 3:00 PM", place: "AIC event hall" },
  { date: "2026-12-09", title: "Investor connect", type: "Pitch night", time: "Wed · 5:00 PM", place: "AIC event hall" },
  { date: "2026-12-18", title: "Pitch practice night", type: "Pitch night", time: "Fri · 5:00 PM", place: "AIC event hall" },
  { date: "2026-12-22", title: "Founder office hours", type: "Office hours", time: "Tue · 11:00 AM", place: "Mentor rooms" },
  { date: "2026-12-29", title: "Customer discovery workshop", type: "Workshop", time: "Tue · 3:00 PM", place: "AIC event hall" },
  { date: "2027-01-12", title: "Founder office hours", type: "Office hours", time: "Tue · 11:00 AM", place: "Mentor rooms" },
];

// Fixed "today" for the sample calendar so the page can be prerendered.
const TODAY = "2026-12-15";

const typeColor: Record<EventType, string> = {
  "Pitch night": "bg-accent",
  "Office hours": "bg-sky",
  Workshop: "bg-mustard",
};
const typeText: Record<EventType, string> = {
  "Pitch night": "text-accent",
  "Office hours": "text-sky",
  Workshop: "text-mustard",
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SHORT = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const pad = (n: number) => String(n).padStart(2, "0");

export function EventsCalendar() {
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(11); // December
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [selected, setSelected] = useState<string | null>(null);

  const first = new Date(Date.UTC(year, month, 1));
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const lead = (first.getUTCDay() + 6) % 7; // Monday-first
  const cells = Math.ceil((lead + daysInMonth) / 7) * 7;

  const shift = (d: number) => {
    const m = month + d;
    setYear(year + Math.floor(m / 12));
    setMonth(((m % 12) + 12) % 12);
    setSelected(null);
  };

  const list = EVENTS.filter((e) => (tab === "upcoming" ? e.date >= TODAY : e.date < TODAY))
    .filter((e) => !selected || e.date === selected)
    .sort((a, b) => (tab === "upcoming" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));

  return (
    <div>
      <div className="flex gap-2 sm:ml-10" role="tablist">
        {(["upcoming", "past"] as const).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => {
              setTab(t);
              setSelected(null);
            }}
            className={cn(
              "h-12 rounded-t-[14px] px-7 pb-3 pt-3.5 text-[17px] font-semibold capitalize transition-colors",
              tab === t ? "bg-sky" : "bg-sky-panel hover:bg-sky/60",
            )}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="relative overflow-hidden rounded-3xl rounded-tl-none bg-sky sm:rounded-tl-3xl">
        <GridPaper />
        <div className="relative flex flex-col gap-6 p-4 sm:p-6 lg:flex-row lg:p-8">
          {/* Month grid */}
          <div className="flex flex-col gap-4 rounded-[18px] bg-white p-4 sm:p-6 lg:w-[700px] lg:shrink-0">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold tracking-[-0.02em] sm:text-[28px]">
                {MONTHS[month]} {year}
              </h3>
              <div className="flex gap-2">
                <button aria-label="Previous month" onClick={() => shift(-1)} className="grid size-10 place-items-center rounded-[10px] bg-paper hover:bg-sky-soft">
                  <ChevronLeft className="size-5" />
                </button>
                <button aria-label="Next month" onClick={() => shift(1)} className="grid size-10 place-items-center rounded-[10px] bg-paper hover:bg-sky-soft">
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 text-xs font-semibold text-ink-soft">
              {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d) => (
                <span key={d} className="pl-1.5 sm:pl-2.5">
                  <span className="sm:hidden">{d[0]}</span>
                  <span className="hidden sm:inline">{d}</span>
                </span>
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${year}-${month}`}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-7 overflow-hidden rounded-xl ring-1 ring-line"
              >
                {Array.from({ length: cells }, (_, i) => {
                  const day = i - lead + 1;
                  const inMonth = day >= 1 && day <= daysInMonth;
                  const iso = `${year}-${pad(month + 1)}-${pad(day)}`;
                  const evs = inMonth ? EVENTS.filter((e) => e.date === iso) : [];
                  const isToday = iso === TODAY;
                  const isPast = iso < TODAY;
                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={!inMonth || evs.length === 0}
                      onClick={() => {
                        setSelected(selected === iso ? null : iso);
                        setTab(isPast ? "past" : "upcoming");
                      }}
                      className={cn(
                        "flex h-14 flex-col items-start gap-1 border-b border-r border-line p-1.5 text-left transition-colors sm:h-[84px] sm:p-2.5 [&:nth-child(7n)]:border-r-0",
                        !inMonth && "bg-paper",
                        evs.length > 0 && "cursor-pointer hover:bg-sky-soft",
                        selected === iso && "bg-sky-soft",
                      )}
                    >
                      {inMonth && (
                        <span
                          className={cn(
                            "grid size-7 place-items-center rounded-lg text-[15px] font-medium sm:size-[30px]",
                            isToday ? "bg-navy text-white" : isPast ? "text-ink-soft/60" : "text-ink",
                          )}
                        >
                          {day}
                        </span>
                      )}
                      {evs.map((e) => (
                        <span key={e.title} className="flex items-center gap-1 text-[11px] font-medium text-ink-soft">
                          <span className={cn("size-2 shrink-0 rounded-full", typeColor[e.type], isPast && "opacity-50")} />
                          <span className="hidden sm:inline">{isPast ? "Past" : "Event"}</span>
                        </span>
                      ))}
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-medium text-ink-soft">
              {(Object.keys(typeColor) as EventType[]).map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className={cn("size-2.5 rounded-full", typeColor[t])} />
                  {t}
                </span>
              ))}
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-[3px] bg-navy" /> Today
              </span>
            </div>
          </div>

          {/* Event list */}
          <div className="flex flex-1 flex-col gap-4">
            <p className="text-xs font-semibold tracking-[0.08em]">
              {tab === "upcoming" ? "UPCOMING" : "PAST"}
              {selected && (
                <button onClick={() => setSelected(null)} className="ml-3 font-medium normal-case tracking-normal underline">
                  Show all
                </button>
              )}
            </p>
            <AnimatePresence mode="popLayout">
              {list.map((e) => {
                const [, m, d] = e.date.split("-");
                return (
                  <motion.article
                    layout
                    key={e.date + e.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-4 rounded-2xl bg-white p-4"
                  >
                    <div className="flex h-20 w-[72px] shrink-0 flex-col items-center justify-center rounded-xl bg-navy text-white">
                      <span className="text-[30px] font-semibold leading-none">{Number(d)}</span>
                      <span className={cn("text-xs font-semibold", typeText[e.type])}>{SHORT[Number(m) - 1]}</span>
                    </div>
                    <div className="flex min-w-0 flex-col gap-1.5">
                      <p className="text-xs font-medium text-ink-soft">{e.type}&nbsp;&nbsp;·&nbsp;&nbsp;sample</p>
                      <h4 className="text-[19px] font-semibold leading-6 tracking-[-0.01em]">{e.title}</h4>
                      <p className="text-sm text-ink-soft">
                        {e.time}&nbsp;&nbsp;·&nbsp;&nbsp;{e.place}
                      </p>
                      {tab === "upcoming" ? (
                        <a href="/contact" className="group flex w-fit items-center gap-1.5 text-sm font-semibold text-accent">
                          Register <ArrowRight className="size-4 animate-nudge" />
                        </a>
                      ) : (
                        <a href="#past" className="group flex w-fit items-center gap-1.5 text-sm font-semibold">
                          View recap <ArrowRight className="size-4" />
                        </a>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
            {list.length === 0 && <p className="rounded-2xl bg-white/60 p-5 text-sm">No events here yet.</p>}
            {tab === "upcoming" && (
              <p className="flex items-start gap-3 rounded-[14px] bg-white/35 px-4 py-3.5 text-sm font-medium">
                <CalendarDays className="size-5 shrink-0" />
                Demo day (winter cohort): January 2027, date to be announced
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
