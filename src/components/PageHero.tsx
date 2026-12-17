import Link from "next/link";
import type { ReactNode } from "react";
import { HeroIn, Parallax } from "./motion";
import { ImagePlaceholder, cn } from "./ui";

/** Sky-blue hero used at the top of every inner page. */
export function PageHero({
  crumb,
  title,
  intro,
  actions,
  image,
  aside,
  children,
  className,
}: {
  crumb: string;
  title: string;
  intro: string;
  actions?: ReactNode;
  image?: string;
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("overflow-hidden bg-sky px-5 pb-16 pt-32 sm:px-10 md:pb-20 lg:px-[120px] lg:pb-24 lg:pt-[168px]", className)}>
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex flex-1 flex-col gap-6">
          <HeroIn delay={0.05}>
            <nav aria-label="Breadcrumb" className="text-sm font-medium text-ink-soft">
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
              <span className="px-2">/</span>
              <span aria-current="page">{crumb}</span>
            </nav>
          </HeroIn>
          <HeroIn delay={0.15}>
            <h1 className="text-[44px] font-semibold leading-[1] tracking-[-0.05em] sm:text-6xl lg:text-[76px] lg:leading-[74px]">
              {title}
            </h1>
          </HeroIn>
          <HeroIn delay={0.28}>
            <p className="max-w-[600px] text-lg leading-[28px] text-ink-soft lg:text-xl lg:leading-[30px]">{intro}</p>
          </HeroIn>
          {actions && (
            <HeroIn delay={0.4} className="flex flex-wrap gap-4">
              {actions}
            </HeroIn>
          )}
        </div>
        {aside ?? (
          <HeroIn delay={0.35} y={48} className="w-full lg:w-[500px] lg:shrink-0">
            <Parallax distance={30}>
              <ImagePlaceholder label={image ?? "Photo"} className="h-[260px] sm:h-[340px] lg:h-[400px]" />
            </Parallax>
          </HeroIn>
        )}
      </div>
      {children}
    </section>
  );
}
