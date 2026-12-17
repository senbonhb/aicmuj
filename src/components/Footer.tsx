import Link from "next/link";
import { contact } from "@/lib/site";
import { FooterWordmark } from "./FooterWordmark";

const columns = [
  {
    title: "Programmes",
    links: [
      { label: "Pre-incubation", href: "/programmes#pre-incubation" },
      { label: "Incubation", href: "/programmes#incubation" },
      { label: "Internships", href: "/programmes#internships" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Startups", href: "/startups" },
      { label: "Team", href: "/team" },
      { label: "Facilities", href: "/facilities" },
      { label: "Events", href: "/events" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About AIC", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Partners", href: "/partners" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink px-5 pb-10 pt-20 text-white sm:px-10 lg:px-[120px] lg:pt-24">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-14 lg:gap-[72px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5 lg:gap-10">
          <div className="col-span-2 flex flex-col gap-4 md:col-span-3 lg:col-span-1">
            <Link href="/" className="text-[40px] font-semibold leading-[44px] tracking-[-0.03em]">
              AIC MUJ
            </Link>
            <p className="max-w-[280px] text-base leading-6 text-sky-soft">
              Atal Incubation Centre at Manipal University Jaipur.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <p className="text-sm font-medium text-mustard">{col.title}</p>
              {col.links.map((l) => (
                <Link
                  key={l.label + l.href}
                  href={l.href}
                  className="w-fit text-base leading-[22px] text-white/90 transition-colors hover:text-sky"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
            <p className="text-sm font-medium text-mustard">Visit</p>
            <p className="text-base leading-[22px]">Manipal University Jaipur</p>
            <p className="text-base leading-[22px]">Dehmi Kalan, Jaipur 302007</p>
            <a href={contact.phoneHref} className="w-fit text-base leading-[22px] hover:text-sky">
              {contact.phone}
            </a>
          </div>
        </div>

        <FooterWordmark />

        <div className="flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-sky-soft sm:flex-row sm:justify-between">
          <p>© 2026 AIC MUJ Incubation Foundation</p>
          <p>Supported by Atal Innovation Mission, NITI Aayog</p>
        </div>
      </div>
    </footer>
  );
}
