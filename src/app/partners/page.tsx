import type { Metadata } from "next";
import { Factory, GraduationCap, ImageIcon, Landmark, Lightbulb, Trophy, TrendingUp, UserPlus } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Ticker } from "@/components/Ticker";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Button, Section, SectionHeading, cn } from "@/components/ui";

export const metadata: Metadata = {
  title: "Partners",
  description: "Government bodies, universities, companies and investors who work with AIC MUJ.",
};

const groups = [
  { title: "Government and funding", body: "Schemes and grants that fund early-stage startups, such as Atal Innovation Mission.", Icon: Landmark },
  { title: "Academic", body: "Universities and research labs that share expertise and equipment.", Icon: GraduationCap },
  { title: "Industry", body: "Companies that mentor founders, run pilots and buy from startups.", Icon: Factory },
  { title: "Investors and networks", body: "Angel networks, funds and incubator networks that back our teams.", Icon: TrendingUp },
];

const benefits = [
  { title: "Meet founders early", body: "See new ideas before anyone else, at demo days and pitch nights.", Icon: Lightbulb },
  { title: "Run a challenge", body: "Set a problem from your company and let student teams solve it.", Icon: Trophy },
  { title: "Mentor and hire", body: "Coach founders and find interns and future hires.", Icon: UserPlus },
];

function LogoBox({ className }: { className?: string }) {
  return (
    <div className={cn("flex shrink-0 items-center justify-center gap-2 rounded-[14px] text-sm font-medium text-ink-soft", className)}>
      <ImageIcon className="size-5" strokeWidth={1.6} />
      Partner logo
    </div>
  );
}

export default function PartnersPage() {
  return (
    <>
      <PageHero
        crumb="Partners"
        title="Partners who help our founders grow."
        intro="Government bodies, universities, companies and investors who work with AIC MUJ. Logos are placeholders until each partnership is confirmed."
        image="Photo: partner event"
        actions={
          <>
            <Button href="#partner-with-us">Partner with us</Button>
            <Button href="/facilities" variant="outline">
              See facilities
            </Button>
          </>
        }
      />

      {/* Logo wall: two rows sliding in opposite directions */}
      <section aria-label="Partner logos" className="flex flex-col gap-8 overflow-hidden bg-white py-[72px]">
        {(["left", "right"] as const).map((dir) => (
          <div key={dir} className="marquee relative">
            <div
              className={cn("marquee-track flex w-max", dir === "left" ? "animate-marquee-left" : "animate-marquee-right")}
              style={{ ["--marquee-duration" as string]: "45s" }}
            >
              {[0, 1].map((copy) => (
                <div key={copy} className="flex gap-4 pr-4" aria-hidden={copy === 1}>
                  {Array.from({ length: 10 }, (_, i) => (
                    <LogoBox key={i} className="h-24 w-[200px] bg-paper" />
                  ))}
                </div>
              ))}
            </div>
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white sm:w-40" />
            <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white sm:w-40" />
          </div>
        ))}
      </section>

      <Section tone="paper">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading
              eyebrow="Who we work with"
              title="Four kinds of partners."
              note="Which organisations appear here is up to AIC. These groups are a suggested structure."
            />
          </Reveal>
          <div className="divide-y divide-ink/10">
            {groups.map(({ Icon, ...g }) => (
              <Reveal key={g.title} className="flex flex-col gap-6 py-9 lg:flex-row lg:items-center lg:gap-10">
                <div className="flex flex-col gap-3 lg:w-[380px] lg:shrink-0">
                  <span className="grid size-12 place-items-center rounded-[14px] bg-sky-soft">
                    <Icon className="size-6" strokeWidth={1.8} />
                  </span>
                  <h3 className="text-[28px] font-semibold tracking-[-0.02em]">{g.title}</h3>
                  <p className="text-base text-ink-soft">{g.body}</p>
                </div>
                <Stagger className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-3">
                  {[0, 1, 2].map((i) => (
                    <StaggerItem key={i} className={i === 2 ? "col-span-2 sm:col-span-1" : ""}>
                      <LogoBox className="h-[120px] w-full bg-white transition-shadow hover:shadow-lift" />
                    </StaggerItem>
                  ))}
                </Stagger>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Ticker items={["Government", "Academic", "Industry", "Investors", "Networks"]} />

      <Section id="partner-with-us" tone="navy">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="Partner with us"
              title="Work with Jaipur's next startups."
              note="Tell us what you have in mind and we will set up a call."
            />
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3">
            {benefits.map(({ Icon, ...b }) => (
              <StaggerItem key={b.title}>
                <article className="flex h-full flex-col gap-3.5 rounded-[20px] bg-white/6 p-8 transition-colors hover:bg-white/10">
                  <span className="grid size-12 place-items-center rounded-[14px] bg-sky text-ink">
                    <Icon className="size-6" strokeWidth={1.8} />
                  </span>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em]">{b.title}</h3>
                  <p className="text-base text-white/72">{b.body}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="pt-10">
            <Button href="/contact?topic=partner" variant="light">
              Start a partnership
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
