"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  Handshake,
  Info,
  Lightbulb,
  Mail,
  Menu,
  Rocket,
  Users,
  X,
} from "lucide-react";
import { aboutMenu, mainLinks, programmesMenu, type NavItem } from "@/lib/site";
import { cn } from "./ui";

const programmeIcons = [Lightbulb, Rocket, Briefcase];
const aboutIcons = [Info, Users, Handshake, Mail];

const cloud = "bg-cloud shadow-cloud";

export function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  // Hide the clouds while reading down the page, bring them back on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (mobileOpen) return;
    if (y < 240) setHidden(false);
    else if (y > prev + 4) setHidden(true);
    else if (y < prev - 4) setHidden(false);
  });

  // Close the mobile menu after navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
  }

  const isActive = (href: string) => pathname === href.split("#")[0];

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-10 lg:pt-7"
      animate={{ y: hidden ? "-130%" : "0%" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---------- Desktop: three floating clouds ---------- */}
      <nav aria-label="Main" className="hidden items-center justify-between xl:flex">
        <Link
          href="/apply"
          className={cn(cloud, "flex items-center gap-2.5 whitespace-nowrap rounded-[14px] py-[13px] pl-4 pr-5 text-[15px] font-medium leading-5")}
        >
          <span className="size-3 animate-pulse-dot rounded-full bg-go" />
          Applications open
        </Link>

        <div className={cn(cloud, "flex items-center gap-0.5 rounded-[14px] py-1.5 pl-1.5 pr-2")}>
          <Link
            href="/"
            aria-label="AIC MUJ home"
            className="grid size-11 place-items-center rounded-[10px] bg-ink text-xs font-semibold tracking-[0.02em] text-white transition-transform hover:scale-95"
          >
            AIC
          </Link>
          <span className="w-2" />
          <Dropdown label="Programmes" items={programmesMenu} icons={programmeIcons} width={440} promo active={pathname === "/programmes"} />
          {mainLinks.map((l) => (
            <NavLink key={l.href} href={l.href} active={isActive(l.href)}>
              {l.label}
            </NavLink>
          ))}
          <Dropdown
            label="About"
            items={aboutMenu}
            icons={aboutIcons}
            width={340}
            active={["/about", "/partners", "/contact"].includes(pathname)}
            alignRight
          />
        </div>

        <Link
          href="/apply"
          className={cn(
            cloud,
            "group flex items-center gap-2.5 rounded-[14px] py-2 pl-2 pr-5 text-[15px] font-medium leading-5 transition-transform hover:-translate-y-0.5",
          )}
        >
          <span className="grid size-8 place-items-center rounded-[10px] bg-accent text-white">
            <ArrowUpRight className="size-[18px] transition-transform duration-300 group-hover:rotate-45" />
          </span>
          Apply for incubation
        </Link>
      </nav>

      {/* ---------- Tablet & phone: one cloud with a ☰ menu ---------- */}
      <div className="xl:hidden">
        <motion.div layout className={cn(cloud, "overflow-hidden rounded-[18px] p-2")}>
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5" aria-label="AIC MUJ home">
              <span className="grid size-11 place-items-center rounded-[10px] bg-ink text-xs font-semibold text-white">AIC</span>
              <span className="text-[17px] font-semibold tracking-[-0.01em]">AIC MUJ</span>
            </Link>
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((o) => !o)}
              className="grid size-11 place-items-center rounded-[12px] bg-sky-soft transition-colors hover:bg-sky"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? "x" : "menu"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {mobileOpen ? <X className="size-[22px]" /> : <Menu className="size-[22px]" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>

          <AnimatePresence initial={false}>
            {mobileOpen && (
              <motion.nav
                id="mobile-menu"
                aria-label="Mobile"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-[calc(100dvh-110px)] overflow-y-auto"
              >
                <motion.ul
                  className="px-3 pb-2 pt-3"
                  initial="hidden"
                  animate="show"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } } }}
                >
                  <MobileRow href="/programmes" label="Programmes" />
                  <motion.li variants={rowVariants} className="flex flex-wrap gap-2 pb-4">
                    {programmesMenu.map((p) => (
                      <Link
                        key={p.href}
                        href={p.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-full bg-sky-soft px-3.5 py-2 text-sm font-medium hover:bg-sky"
                      >
                        {p.label}
                      </Link>
                    ))}
                  </motion.li>
                  {mainLinks.map((l) => (
                    <MobileRow key={l.href} href={l.href} label={l.label} />
                  ))}
                  <MobileRow href="/about" label="About" />
                  <motion.li variants={rowVariants} className="flex flex-wrap gap-2 pb-4">
                    {aboutMenu.slice(1).map((p) => (
                      <Link
                        key={p.href}
                        href={p.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-full bg-sky-soft px-3.5 py-2 text-sm font-medium hover:bg-sky"
                      >
                        {p.label}
                      </Link>
                    ))}
                  </motion.li>
                  <motion.li variants={rowVariants} className="flex flex-col items-center gap-3 pt-2">
                    <Link
                      href="/apply"
                      className="flex h-[52px] w-full items-center justify-center rounded-[12px] bg-accent text-base font-medium text-white"
                    >
                      Apply for incubation
                    </Link>
                    <span className="flex items-center gap-2 text-sm font-medium text-ink-soft">
                      <span className="size-2.5 rounded-full bg-go" /> Applications open
                    </span>
                  </motion.li>
                </motion.ul>
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.header>
  );
}

const rowVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

function MobileRow({ href, label }: { href: string; label: string }) {
  return (
    <motion.li variants={rowVariants} className="border-b border-ink/8 last:border-0">
      <Link href={href} className="flex items-center justify-between py-3.5 text-[22px] font-semibold tracking-[-0.02em]">
        {label}
        <ArrowUpRight className="size-5 text-ink-soft" />
      </Link>
    </motion.li>
  );
}

function NavLink({ href, active, children }: { href: string; active?: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative rounded-lg px-3.5 py-[9px] text-base font-semibold leading-[22px] tracking-[-0.01em] transition-colors duration-200 hover:bg-sky-soft",
        active && "bg-sky-soft",
      )}
    >
      {children}
    </Link>
  );
}

function Dropdown({
  label,
  items,
  icons,
  width,
  promo,
  active,
  alignRight,
}: {
  label: string;
  items: NavItem[];
  icons: typeof programmeIcons;
  width: number;
  promo?: boolean;
  active?: boolean;
  alignRight?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const show = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) hide();
      }}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex items-center gap-1 rounded-lg py-[9px] pl-3.5 pr-2.5 text-base font-semibold leading-[22px] tracking-[-0.01em] transition-colors duration-200",
          (open || active) && "bg-sky-soft",
          "hover:bg-sky-soft",
        )}
      >
        {label}
        <ChevronDown
          className={cn("size-[18px] transition-transform duration-[250ms]", open && "rotate-180")}
          strokeWidth={2.2}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ width }}
            className={cn(
              "absolute top-full pt-3",
              alignRight ? "right-0 origin-top-right" : "left-0 origin-top-left",
            )}
          >
            <div className={cn(cloud, "rounded-[18px] p-2.5")}>
              <ul>
                {items.map((item, i) => {
                  const Icon = icons[i];
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group flex items-center gap-3.5 rounded-xl p-2.5 transition-colors hover:bg-white"
                      >
                        <span className="grid size-11 place-items-center rounded-xl bg-sky-soft transition-colors group-hover:bg-sky">
                          <Icon className="size-5" strokeWidth={1.8} />
                        </span>
                        <span className="flex flex-col">
                          <span className="text-base font-semibold leading-[22px]">{item.label}</span>
                          <span className="text-sm leading-5 text-ink-soft">{item.description}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {promo && (
                <div className="mt-1.5 flex items-center justify-between gap-3 rounded-xl bg-accent py-2 pl-4 pr-2 text-white">
                  <span className="text-[15px] font-medium">Next cohort applications are open</span>
                  <Link
                    href="/apply"
                    className="rounded-[10px] bg-ink px-4 py-2.5 text-[15px] font-medium transition-transform hover:scale-95"
                  >
                    Apply now
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
