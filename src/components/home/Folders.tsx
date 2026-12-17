"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { FlaskConical, Laptop, Lightbulb, MapPin, Rocket, Star, type LucideIcon } from "lucide-react";
import { media } from "@/lib/site";
import { cn } from "../ui";

type Folder = {
  name: string;
  months: string;
  href: string;
  photos: [string, string, string];
  stickers: [LucideIcon, LucideIcon];
};

const folders: Folder[] = [
  {
    name: "Pre-incubation",
    months: "3–6 months",
    href: "/programmes#pre-incubation",
    photos: [media.team, media.printer, media.mentor],
    stickers: [Lightbulb, MapPin],
  },
  {
    name: "Incubation",
    months: "12–24 months",
    href: "/programmes#incubation",
    photos: [media.cowork, media.hardware, media.pitch],
    stickers: [Rocket, Star],
  },
  {
    name: "Internships",
    months: "1–6 months",
    href: "/programmes#internships",
    photos: [media.campus, media.drone, media.team],
    stickers: [Laptop, FlaskConical],
  },
];

export function Folders() {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const child = el.firstElementChild as HTMLElement | null;
    const w = child ? child.offsetWidth + 24 : el.clientWidth;
    setActive(Math.min(folders.length - 1, Math.round(el.scrollLeft / w)));
  };

  const goTo = (i: number) => {
    const el = scroller.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (el && child) el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={scroller}
        onScroll={onScroll}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 sm:-mx-10 sm:px-10 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0"
      >
        {folders.map((f, i) => (
          <FolderCard key={f.name} folder={f} index={i} />
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-2 lg:hidden" role="tablist" aria-label="Programme folders">
        {folders.map((f, i) => (
          <button
            key={f.name}
            role="tab"
            aria-selected={active === i}
            aria-label={f.name}
            onClick={() => goTo(i)}
            className={cn("h-1.5 rounded-full transition-all duration-300", active === i ? "w-8 bg-accent" : "w-1.5 bg-ink/20")}
          />
        ))}
      </div>
    </div>
  );
}

function FolderCard({ folder, index }: { folder: Folder; index: number }) {
  const [S1, S2] = folder.stickers;
  const rotations = ["rotate-[8deg]", "rotate-0", "-rotate-[8deg]"];
  const lefts = ["left-[16%]", "left-[33%]", "left-[50%]"];
  return (
    <Link
      href={folder.href}
      className="group flex w-[78vw] max-w-[384px] shrink-0 snap-center flex-col items-center gap-3.5 text-center sm:w-[340px] lg:w-auto lg:max-w-none"
    >
      <div className="relative aspect-[384/320] w-full [perspective:900px]">
        {/* back of the folder */}
        <div className="absolute left-[8%] top-[12.5%] h-[11%] w-[31%] rounded-xl bg-fold" />
        <div className="absolute left-[8%] top-[20%] h-[69%] w-[83%] rounded-[18px] bg-fold" />
        {/* photos peeking out (float on a loop, rise on hover) */}
        {folder.photos.map((src, i) => (
          <div
            key={i}
            className={cn(
              "absolute top-[8%] h-[50%] w-[34%] transition-transform duration-500 ease-out-expo group-hover:-translate-y-[14%]",
              lefts[i],
              i === 1 && "group-hover:-translate-y-[20%]",
            )}
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            <div
              className={cn("h-full w-full animate-float rounded-xl bg-white p-1.5 shadow-lift", rotations[i])}
              style={{ animationDelay: `${(index * 3 + i) * -0.35}s` }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-lg">
                <Image src={src} alt="" fill sizes="130px" className="object-cover" />
              </div>
            </div>
          </div>
        ))}
        {/* frosted front of the folder */}
        <div className="absolute bottom-[6%] left-[6%] h-[62.5%] w-[88%] origin-bottom rounded-[20px] border border-white/70 bg-white/60 shadow-[0_20px_40px_-20px_rgb(12_27_46/0.35)] backdrop-blur-xl transition-transform duration-500 ease-out-expo group-hover:[transform:rotateX(-14deg)]">
          <span
            className="absolute left-[8%] top-[22%] grid size-14 -rotate-[8deg] animate-bob place-items-center rounded-[14px] bg-white shadow-cloud sm:size-16"
            style={{ animationDelay: `${index * -0.4}s` }}
          >
            <S1 className="size-7 text-accent" strokeWidth={1.8} />
          </span>
          <span
            className="absolute right-[10%] top-[45%] grid size-14 rotate-[10deg] animate-bob place-items-center rounded-[14px] bg-white shadow-cloud sm:size-16"
            style={{ animationDelay: `${index * -0.4 - 0.8}s` }}
          >
            <S2 className="size-7 text-[#3b7ac0]" strokeWidth={1.8} />
          </span>
        </div>
      </div>
      <h3 className="text-[26px] font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent">{folder.name}</h3>
      <span className="rounded-full bg-paper px-3.5 py-1.5 text-[15px] font-medium text-ink-soft">{folder.months}</span>
    </Link>
  );
}
