import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ImageIcon } from "lucide-react";
import type { ReactNode } from "react";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/* ---------- Layout ---------- */

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1200px]", className)}>{children}</div>;
}

export function Section({
  children,
  className,
  id,
  tone = "paper",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "paper" | "white" | "navy" | "sky";
}) {
  const tones = {
    paper: "bg-paper text-ink",
    white: "bg-white text-ink",
    navy: "bg-navy text-white",
    sky: "bg-sky text-ink",
  };
  return (
    <section id={id} className={cn("scroll-mt-28 px-5 py-20 sm:px-10 md:py-24 lg:px-[120px] lg:py-[120px]", tones[tone], className)}>
      {children}
    </section>
  );
}

/* ---------- Type ---------- */

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-[15px] font-medium leading-5 tracking-[-0.005em] text-accent", className)}>{children}</p>;
}

export function H2({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[60px] lg:leading-[62px]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** Title on the left, short note on the right (stacks on small screens). */
export function SectionHeading({
  eyebrow,
  title,
  note,
  dark,
  className,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  note?: ReactNode;
  dark?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-5 pb-8 md:flex-row md:items-end md:justify-between md:gap-10 md:pb-9", className)}>
      <div className="flex max-w-[740px] flex-col gap-3">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <H2>{title}</H2>
      </div>
      {note && (
        <p className={cn("max-w-[380px] text-[17px] leading-[26px]", dark ? "text-white/72" : "text-ink-soft")}>{note}</p>
      )}
      {children}
    </div>
  );
}

/* ---------- Buttons ---------- */

type ButtonVariant = "dark" | "light" | "outline" | "outline-light" | "accent";

const buttonStyles: Record<ButtonVariant, string> = {
  dark: "bg-ink text-white hover:bg-navy",
  light: "bg-white text-ink hover:bg-sky-soft",
  accent: "bg-accent text-white hover:brightness-110",
  outline: "text-ink ring-[1.5px] ring-inset ring-ink/80 hover:bg-ink hover:text-white",
  "outline-light": "text-white ring-[1.5px] ring-inset ring-white/70 hover:bg-white hover:text-ink",
};

export function Button({
  href,
  children,
  variant = "dark",
  className,
  icon = "right",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  icon?: "right" | "up-right" | "none";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-3 rounded-[10px] py-3.5 pl-[22px] pr-[18px] text-base font-medium leading-5 tracking-[-0.005em] transition-[background-color,color,transform,filter] duration-300 active:scale-[0.97]",
        buttonStyles[variant],
        className,
      )}
    >
      {children}
      {icon !== "none" && <MovingArrow kind={icon} />}
    </Link>
  );
}

/** The arrow that gently nudges right (motion spec: 5px, 1.6s, ease in-out). */
export function MovingArrow({ kind = "right", className }: { kind?: "right" | "up-right"; className?: string }) {
  const Icon = kind === "up-right" ? ArrowUpRight : ArrowRight;
  return <Icon aria-hidden className={cn("size-5 shrink-0 animate-nudge", className)} strokeWidth={2} />;
}

export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2 text-base font-semibold hover:text-accent", className)}>
      {children}
      <MovingArrow className="size-[18px]" />
    </Link>
  );
}

/* ---------- Media ---------- */

/** Dashed placeholder for photos AIC still needs to supply. */
export function ImagePlaceholder({
  label,
  className,
  dark,
}: {
  label: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={cn(
        "flex flex-col items-center justify-center gap-2.5 rounded-2xl border-[1.5px] border-dashed p-6 text-center",
        dark ? "border-white/30 bg-white/8 text-white/75" : "border-sky bg-sky-soft text-ink-soft",
        className,
      )}
    >
      <ImageIcon aria-hidden className="size-8" strokeWidth={1.5} />
      <p className="max-w-[260px] text-[13px] font-medium leading-[18px]">{label}</p>
    </div>
  );
}

export function Photo({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 50vw, 300px",
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

/* ---------- Tabbed panel (folder tab + grid paper) ---------- */

export function GridPaper({ className }: { className?: string }) {
  return <div aria-hidden className={cn("grid-paper pointer-events-none absolute inset-0 animate-grid-drift", className)} />;
}

export function Tab({
  children,
  className,
  tone = "sky",
}: {
  children: ReactNode;
  className?: string;
  tone?: "sky" | "panel" | "navy" | "paper";
}) {
  const tones = {
    sky: "bg-sky text-ink",
    panel: "bg-sky-panel text-ink",
    navy: "bg-navy text-white",
    paper: "bg-paper text-ink",
  };
  return (
    <span
      className={cn(
        "inline-flex h-12 items-center rounded-t-[14px] px-7 pb-3 pt-3.5 text-[17px] font-semibold leading-[22px]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Panel({
  children,
  className,
  tone = "sky",
  grid = true,
  roundedTopLeft = false,
}: {
  children: ReactNode;
  className?: string;
  tone?: "sky" | "panel" | "navy";
  grid?: boolean;
  roundedTopLeft?: boolean;
}) {
  const tones = { sky: "bg-sky", panel: "bg-sky-panel", navy: "bg-navy" };
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl",
        !roundedTopLeft && "rounded-tl-none sm:rounded-tl-3xl",
        tones[tone],
        className,
      )}
    >
      {grid && <GridPaper />}
      <div className="relative">{children}</div>
    </div>
  );
}

/** Photo + white text card side by side, as used across the site. */
export function Pair({
  title,
  body,
  photo,
  placeholder,
  icon,
  className,
}: {
  title: string;
  body: string;
  photo?: string;
  placeholder?: string;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("group flex gap-2", className)}>
      {photo ? (
        <Photo
          src={photo}
          alt={title}
          className="aspect-square w-[38%] max-w-[220px] shrink-0 rounded-[18px] transition-transform duration-500 ease-out-expo group-hover:-rotate-2 group-hover:scale-[1.03]"
        />
      ) : (
        <ImagePlaceholder
          label={placeholder ?? `Photo: ${title}`}
          className="aspect-square w-[38%] max-w-[220px] shrink-0 p-3"
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-2 rounded-[18px] bg-white p-5 text-ink transition-shadow duration-300 group-hover:shadow-lift lg:p-[22px]">
        {icon && (
          <span className="mb-1 grid size-11 place-items-center rounded-[14px] bg-sky-soft text-ink">{icon}</span>
        )}
        <h3 className="text-[20px] font-semibold leading-7 tracking-[-0.02em] lg:text-[22px]">{title}</h3>
        <p className="text-[15px] leading-[22px] text-ink-soft">{body}</p>
      </div>
    </div>
  );
}

export function Chip({
  children,
  active,
  onClick,
  className,
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full px-3.5 py-2 text-sm font-medium leading-[18px] transition-colors duration-200",
        active ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-inset ring-ink/15 hover:bg-sky-soft",
        className,
      )}
    >
      {children}
    </button>
  );
}
