import Link from "next/link";
import { HomeHero } from "@/components/home/Hero";
import { Folders } from "@/components/home/Folders";
import { StartupRows } from "@/components/home/StartupRows";
import { Timeline } from "@/components/home/Timeline";
import { Ticker } from "@/components/Ticker";
import { Reveal, ScrollScale, Stagger, StaggerItem } from "@/components/motion";
import { Button, Eyebrow, H2, MovingArrow, Pair, Panel, Section, Tab, cn } from "@/components/ui";
import { leadership, media } from "@/lib/site";

const about = [
  { title: "Who we are", body: "An incubator inside Manipal University Jaipur, backed by Atal Innovation Mission, NITI Aayog.", photo: media.team },
  { title: "What we give", body: "Mentors, lab access, workspace and introductions to investors and partners.", photo: media.mentor },
  { title: "Who we back", body: "Students and early-stage founders in AI and deep tech, climate and EV, and HealthTech.", photo: media.hardware },
  { title: "Where it leads", body: "37+ startups supported so far, from first prototype to first customers.", photo: media.pitch },
];

const facilities = [
  { title: "Workspace", body: "Desks and meeting rooms for every incubated team.", photo: media.cowork },
  { title: "Electronics lab", body: "Soldering stations and test gear for hardware teams.", photo: media.hardware },
  { title: "Makerspace", body: "3D printers and tools to build prototypes fast.", photo: media.printer },
  { title: "Mentor rooms", body: "Office hours with faculty and industry experts.", photo: media.mentor },
];

const personTone = {
  accent: "bg-accent text-white",
  sky: "bg-sky text-ink",
  mustard: "bg-mustard text-ink",
  navy: "bg-navy text-white",
} as const;

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* About */}
      <Section tone="paper" className="lg:pb-[120px] lg:pt-[140px]">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="flex flex-col gap-4 pb-7 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-3">
              <Eyebrow className="md:hidden">About us</Eyebrow>
              <H2>About AIC MUJ</H2>
            </div>
            <p className="max-w-[380px] text-[17px] leading-[26px] text-ink-soft">
              The Atal Incubation Centre at Manipal University Jaipur, set up with Atal Innovation Mission, NITI Aayog.
            </p>
          </Reveal>
          <ScrollScale>
            <Panel tone="panel" roundedTopLeft>
              <Stagger className="grid gap-5 p-4 sm:p-6 lg:grid-cols-2 lg:p-10">
                {about.map((a) => (
                  <StaggerItem key={a.title}>
                    <Pair {...a} />
                  </StaggerItem>
                ))}
              </Stagger>
              <div className="flex items-end justify-between px-4 sm:px-6 lg:px-10">
                <Tab tone="paper" className="max-sm:hidden">About us</Tab>
                <span className="sm:hidden" />
                <Link href="/about" className="group flex items-center gap-2.5 whitespace-nowrap pb-3.5 text-base font-medium hover:text-accent">
                  Read our story <MovingArrow />
                </Link>
              </div>
            </Panel>
          </ScrollScale>
        </div>
      </Section>

      <Ticker items={["Pre-incubation", "Incubation", "Internships", "Mentors", "Labs", "Demo day"]} />

      {/* Programmes as folders */}
      <Section tone="white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-12">
          <Reveal className="flex flex-col items-center gap-3.5 text-center">
            <Eyebrow>Programmes</Eyebrow>
            <H2>Pick your folder.</H2>
            <p className="text-base text-ink-soft lg:hidden">Swipe to see all three.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Folders />
          </Reveal>
        </div>
      </Section>

      {/* Facilities */}
      <Section tone="navy">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="flex flex-col gap-4 pb-7 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-3">
              <Eyebrow className="md:hidden">Facilities</Eyebrow>
              <H2>Built for building.</H2>
            </div>
            <p className="max-w-[380px] text-[17px] leading-[26px] text-white/72">
              Labs, workspace and mentors on the Manipal University Jaipur campus.
            </p>
          </Reveal>
          <ScrollScale>
            <Tab tone="sky" className="sm:ml-10">Facilities</Tab>
            <Panel tone="sky">
              <Stagger className="grid gap-5 p-4 sm:p-6 lg:grid-cols-2 lg:p-10">
                {facilities.map((f) => (
                  <StaggerItem key={f.title}>
                    <Pair {...f} />
                  </StaggerItem>
                ))}
              </Stagger>
            </Panel>
          </ScrollScale>
        </div>
      </Section>

      {/* Startups slideshow */}
      <section className="overflow-hidden bg-paper py-20 md:py-24 lg:py-[120px]">
        <Reveal className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 pb-10 sm:flex-row sm:items-end sm:justify-between sm:px-10 lg:px-[120px] lg:pb-12">
          <div className="flex flex-col gap-4">
            <Eyebrow>Startups</Eyebrow>
            <H2>Built here.</H2>
            <p className="max-w-[420px] text-base text-ink-soft lg:hidden">
              A few of the 37+ teams we have supported. Names are placeholders.
            </p>
          </div>
          <Button href="/startups" className="w-fit max-sm:hidden">
            See all startups
          </Button>
        </Reveal>
        <StartupRows />
        <div className="mt-8 flex justify-center px-5 sm:hidden">
          <Button href="/startups">See all startups</Button>
        </div>
      </section>

      {/* How it works */}
      <Section tone="white">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="flex flex-col gap-4 pb-9 lg:flex-row lg:items-end lg:gap-10">
            <div className="flex flex-col gap-3">
              <Eyebrow className="lg:hidden">How it works</Eyebrow>
              <h2 className="text-[44px] font-semibold leading-[1] tracking-[-0.045em] sm:text-6xl lg:text-[84px] lg:leading-[84px]">
                From application <br className="hidden lg:block" />
                to demo day.
              </h2>
            </div>
            <p className="max-w-[300px] text-[17px] font-medium leading-6 text-ink-soft lg:pb-2">
              A draft of the stages. We will confirm the exact steps and timings with AIC.
            </p>
          </Reveal>
          <ScrollScale from={0.94}>
            <Timeline />
          </ScrollScale>
        </div>
      </Section>

      <Ticker tone="sky" items={["Applications open", "Apply for the next cohort", "Book a campus visit", "Talk to a mentor"]} />

      {/* Leadership */}
      <Section tone="paper" className="lg:pb-[140px]">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="flex flex-col gap-3 pb-7">
            <Eyebrow className="md:hidden">Team</Eyebrow>
            <H2>The people behind AIC.</H2>
          </Reveal>
          <ScrollScale>
            <Tab tone="panel" className="sm:ml-10">Leadership</Tab>
            <Panel tone="panel">
              <Stagger className="grid gap-5 p-4 sm:p-6 lg:grid-cols-2 lg:p-10 lg:pb-6">
                {leadership.map((p) => (
                  <StaggerItem key={p.name} className="group flex gap-2">
                    <div
                      className={cn(
                        "flex aspect-square w-[38%] max-w-[200px] shrink-0 items-start rounded-[18px] p-4 text-5xl font-semibold tracking-[-0.04em] transition-transform duration-500 ease-out-expo group-hover:-rotate-2 lg:text-[64px]",
                        personTone[p.tone],
                      )}
                      aria-hidden
                    >
                      {p.initials}
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-2 rounded-[18px] bg-white p-5 lg:p-[22px]">
                      <h3 className="text-xl font-semibold tracking-[-0.02em] lg:text-[22px]">{p.name}</h3>
                      <p className="text-[15px] text-ink-soft">{p.role}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
              <div className="flex justify-stretch px-4 pb-6 sm:justify-end sm:px-6 lg:px-10 lg:pb-8">
                <Button href="/team" className="w-full sm:w-auto">
                  Meet the full team
                </Button>
              </div>
            </Panel>
          </ScrollScale>
        </div>
      </Section>
    </>
  );
}
