"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { media } from "@/lib/site";
import { EASE_OUT } from "../motion";
import { cn } from "../ui";

type Card =
  | { kind: "photo"; src: string; label: string }
  | { kind: "type"; bg: string; fg: string; big: ReactNode; bigClass?: string; caption?: string; captionClass?: string };

// The 20 cards on the rotating wall, in the order they appear in Figma.
const cards: Card[] = [
  { kind: "photo", src: media.team, label: "Founders at work" },
  { kind: "type", bg: "bg-accent", fg: "text-white", big: "37+", bigClass: "text-[0.44em]", caption: "startups supported" },
  { kind: "photo", src: media.hardware, label: "Hardware lab" },
  { kind: "type", bg: "bg-ink", fg: "text-white", big: "AIC", bigClass: "text-[0.5em]", caption: "Manipal University Jaipur", captionClass: "text-sky-soft" },
  { kind: "photo", src: media.pitch, label: "Demo day" },
  { kind: "type", bg: "bg-sky-soft", fg: "text-ink", big: <>Pre-<br />incubation</>, bigClass: "text-[0.155em] leading-[1.05]", caption: "3–6 months", captionClass: "text-ink-soft" },
  { kind: "photo", src: media.printer, label: "Makerspace" },
  { kind: "type", bg: "bg-mustard", fg: "text-ink", big: <>Build<br />the first<br />version.</>, bigClass: "text-[0.18em] leading-[1.02]" },
  { kind: "photo", src: media.mentor, label: "Mentor hours" },
  { kind: "type", bg: "bg-navy", fg: "text-white", big: "02", bigClass: "text-[0.55em]", caption: "Incubation, 12–24 months", captionClass: "text-sky-soft" },
  { kind: "photo", src: media.drone, label: "Robotics" },
  { kind: "type", bg: "bg-terracotta", fg: "text-white", big: <>Made in<br />Jaipur.</>, bigClass: "text-[0.18em] leading-[1.02]" },
  { kind: "photo", src: media.cowork, label: "Coworking" },
  { kind: "type", bg: "bg-white", fg: "text-ink", big: <>Idea<br />to MVP<br />to market</>, bigClass: "text-[0.165em] leading-[1.02]" },
  { kind: "photo", src: media.campus, label: "MUJ campus" },
  { kind: "type", bg: "bg-accent", fg: "text-white", big: <>Apply<br />now.</>, bigClass: "text-[0.235em] leading-[0.98]", caption: "Next cohort is open" },
  { kind: "photo", src: media.team, label: "Teams" },
  { kind: "type", bg: "bg-ink", fg: "text-white", big: <>AIM<br />NITI<br />Aayog</>, bigClass: "text-[0.18em] leading-[1]", caption: "Backed by Atal Innovation Mission", captionClass: "text-sky-soft" },
  { kind: "photo", src: media.hardware, label: "Prototypes" },
  { kind: "type", bg: "bg-sky-soft", fg: "text-ink", big: "03", bigClass: "text-[0.55em]", caption: "Internships", captionClass: "text-ink-soft" },
];

const STEP = 360 / cards.length;

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  // Apple-style scroll choreography: copy drifts up and fades, the wall tips back and shrinks.
  const introY = useTransform(p, [0, 0.6], [0, -120]);
  const introOpacity = useTransform(p, [0, 0.45], [1, 0]);
  const introScale = useTransform(p, [0, 0.6], [1, 0.94]);
  const wallRotateX = useTransform(p, [0, 1], [0, 22]);
  const wallScale = useTransform(p, [0, 1], [1, 0.82]);
  const wallY = useTransform(p, [0, 1], [0, -40]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-sky pt-28 sm:pt-32 lg:pt-[148px]">
      <motion.div
        style={reduce ? undefined : { y: introY, opacity: introOpacity, scale: introScale }}
        className="relative z-10 mx-auto flex max-w-[1260px] flex-col gap-6 px-5 sm:px-10 md:items-center md:text-center"
      >
        <Rise delay={0.16}>
          <p className="text-[15px] font-medium text-ink-soft md:text-base">Atal Incubation Centre at Manipal University Jaipur</p>
        </Rise>
        <Rise delay={0.29}>
          <h1 className="text-[46px] font-semibold leading-[0.98] tracking-[-0.05em] sm:text-[68px] lg:text-[92px] lg:leading-[0.93]">
            Where Jaipur’s boldest ideas <br className="hidden lg:block" />
            become companies.
          </h1>
        </Rise>
        <Rise delay={0.43}>
          <p className="max-w-[640px] text-lg leading-7 text-ink-soft lg:text-xl lg:leading-[30px]">
            We back student and early-stage founders from first prototype to first customers, with mentors, labs, workspace
            and investor connections.
          </p>
        </Rise>
        <Rise delay={0.58} className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-7">
          <Link
            href="/apply"
            className="group inline-flex items-center justify-center gap-2.5 rounded-lg bg-ink py-[15px] pl-[22px] pr-[18px] text-base font-medium text-white transition-transform active:scale-95"
          >
            Apply for incubation
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
          </Link>
          <Link href="/programmes" className="text-center text-base font-medium underline underline-offset-4 hover:text-navy">
            Explore programmes
          </Link>
        </Rise>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE_OUT, delay: 0.6 }}
        className="relative mt-6 h-[360px] sm:h-[460px] lg:h-[600px]"
      >
        <div
          className={cn(
            "absolute inset-0 [perspective:800px] sm:[perspective:950px] lg:[perspective:1100px]",
            "[--card-w:150px] [--card-h:198px] [--ring-r:520px] [--ring-z:90px]",
            "sm:[--card-w:190px] sm:[--card-h:250px] sm:[--ring-r:660px] sm:[--ring-z:120px]",
            "lg:[--card-w:220px] lg:[--card-h:290px] lg:[--ring-r:800px] lg:[--ring-z:160px]",
          )}
        >
          <motion.div
            aria-label="A rotating wall of AIC moments"
            role="img"
            style={reduce ? undefined : { rotateX: wallRotateX, scale: wallScale, y: wallY }}
            className="absolute left-1/2 top-1/2 h-[var(--card-h)] w-[var(--card-w)] -translate-x-1/2 -translate-y-1/2 [transform-style:preserve-3d]"
          >
            <div className="absolute inset-0 animate-ring [transform-style:preserve-3d]">
              {cards.map((card, i) => (
                <WallCard key={i} card={card} index={i} />
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="relative z-10 flex justify-between px-5 pb-7 pt-2 text-[13px] font-medium text-ink-soft sm:px-10 sm:text-sm">
        <span>Scroll to explore</span>
        <span>37+ startups supported so far</span>
      </div>
    </section>
  );
}

function Rise({ children, delay, className }: { children: ReactNode; delay: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}

function WallCard({ card, index }: { card: Card; index: number }) {
  const style = {
    transform: `rotateY(${index * STEP}deg) translateZ(calc(var(--ring-r) * -1))`,
    backfaceVisibility: "hidden",
    fontSize: "var(--card-w)",
  } as CSSProperties;

  if (card.kind === "photo") {
    return (
      <figure style={style} className="absolute inset-0 overflow-hidden rounded-md bg-navy shadow-lift">
        <Image src={card.src} alt={card.label} fill sizes="220px" className="object-cover" />
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-3 pb-3 pt-8 text-[13px] font-medium text-white">
          {card.label}
        </figcaption>
      </figure>
    );
  }

  return (
    <div style={style} className={cn("absolute inset-0 flex flex-col justify-between rounded-md p-3.5 shadow-lift", card.bg, card.fg)}>
      <p className={cn("font-semibold leading-none tracking-[-0.05em]", card.bigClass)}>{card.big}</p>
      {card.caption && <p className={cn("text-[13px] font-medium leading-4", card.captionClass)}>{card.caption}</p>}
    </div>
  );
}
