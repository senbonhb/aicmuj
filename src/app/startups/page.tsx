import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Ticker } from "@/components/Ticker";
import { CtaBand } from "@/components/CtaBand";
import { CountUp } from "@/components/CountUp";
import { StartupDirectory } from "@/components/StartupDirectory";
import { Parallax, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Button, Eyebrow, ImagePlaceholder, Section, SectionHeading } from "@/components/ui";
import { sectors } from "@/lib/site";

export const metadata: Metadata = {
  title: "Startups",
  description: "Startups built at AIC MUJ across AI, climate, health and hardware.",
};

type Stat = { value?: number; suffix?: string; text?: string; label: string; note: string; accent?: boolean };

const stats: Stat[] = [
  { value: 37, suffix: "+", label: "Startups supported", note: "Self-reported, to confirm", accent: true },
  { value: 6, label: "Focus sectors", note: "AI, climate, health and more" },
  { value: 3, label: "Programmes", note: "Pre-incubation to internships" },
  { text: "—", label: "Funding raised", note: "To confirm with AIC" },
];

export default function StartupsPage() {
  return (
    <>
      <PageHero
        crumb="Startups"
        title="Startups built at AIC MUJ."
        intro="37+ teams supported so far, across AI, climate, health and hardware. The names and logos below are placeholders until AIC shares the real list."
        image="Photo: founders at demo day"
        actions={
          <>
            <Button href="/apply">Apply to incubate</Button>
            <Button href="/programmes" variant="outline">
              See programmes
            </Button>
          </>
        }
      />

      <section className="bg-white px-5 py-14 sm:px-10 lg:px-[120px]">
        <Stagger className="mx-auto grid max-w-[1200px] grid-cols-2 gap-y-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StaggerItem key={s.label} className={i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""}>
              <p className={`text-5xl font-semibold tracking-[-0.04em] lg:text-[56px] ${s.accent ? "text-accent" : ""}`}>
                {s.value !== undefined ? <CountUp value={s.value} suffix={s.suffix} /> : s.text}
              </p>
              <p className="pt-1.5 text-lg font-semibold">{s.label}</p>
              <p className="text-sm text-ink-soft">{s.note}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <Section tone="paper">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading
              eyebrow="Directory"
              title="Every team, one place."
              note="Filter by sector. Each card will open the startup's website or profile."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <StartupDirectory />
          </Reveal>
        </div>
      </Section>

      <Ticker items={[...sectors]} />

      <Section tone="navy">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          <Parallax distance={40} className="lg:w-[560px] lg:shrink-0">
            <ImagePlaceholder dark label="Photo: featured founder and team" className="h-[300px] lg:h-[440px]" />
          </Parallax>
          <Reveal className="flex flex-col gap-6">
            <Eyebrow>Founder story</Eyebrow>
            <blockquote className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] lg:text-[40px]">
              “A short quote from a founder about what building at AIC MUJ changed for them goes here.”
            </blockquote>
            <p className="text-[17px] font-medium text-white/80">Founder name&nbsp;&nbsp;·&nbsp;&nbsp;Startup name</p>
            <span className="w-fit rounded-full bg-white/10 px-3.5 py-2 text-sm font-medium">Sample: replace with a real story</span>
          </Reveal>
        </div>
      </Section>

      <div className="h-px bg-white/10" />
      <CtaBand
        title="Building something? Join the next cohort."
        body="Tell us about your idea. The AIC team reviews every application."
      />
    </>
  );
}
