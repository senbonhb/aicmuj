import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, Check, Lightbulb, Rocket, Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Ticker } from "@/components/Ticker";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JourneyTrack } from "@/components/JourneyTrack";
import { Reveal, ScrollScale, Stagger, StaggerItem } from "@/components/motion";
import { Button, Eyebrow, H2, ImagePlaceholder, Panel, Section, SectionHeading, Tab, TextLink, cn } from "@/components/ui";

export const metadata: Metadata = {
  title: "Programmes",
  description: "Pre-incubation, incubation and internships at AIC MUJ.",
};

const overview = [
  {
    n: "01",
    id: "pre-incubation",
    name: "Pre-incubation",
    months: "3–6 months",
    Icon: Lightbulb,
    bestFor: "Students and first-time founders with an idea or early prototype.",
    youGet: "Mentor check-ins, makerspace access, workshops and a demo session.",
  },
  {
    n: "02",
    id: "incubation",
    name: "Incubation",
    months: "12–24 months",
    Icon: Rocket,
    bestFor: "Startups with a working product, pilot users or early revenue.",
    youGet: "A dedicated desk, labs, industry mentors and help raising funds.",
  },
  {
    n: "03",
    id: "internships",
    name: "Internships",
    months: "1–6 months",
    Icon: Briefcase,
    bestFor: "Students who want to work inside a real startup.",
    youGet: "Real projects with an incubated startup and a certificate on completion.",
  },
];

const details = [
  {
    id: "pre-incubation",
    kicker: "01  ·  3–6 months  ·  Idea stage",
    name: "Pre-incubation",
    tone: "white" as const,
    intro:
      "For students and first-time founders with an idea or an early prototype. Over 3 to 6 months you test the problem, build a first version and find your first users, with a mentor beside you every week.",
    who: [
      "Students and alumni from any branch or year",
      "Teams of 1 to 4 with an idea or rough prototype",
      "Founders from Jaipur and across Rajasthan",
    ],
    get: [
      "Weekly check-ins with a mentor",
      "Makerspace, 3D printers and lab access",
      "Workshops on customer discovery, product and pitching",
      "A demo session at the end of the cohort",
    ],
    cta: "Apply for pre-incubation",
    photos: ["Photo: a team sketching an idea", "Photo: makerspace", "Photo: mentor session"],
  },
  {
    id: "incubation",
    kicker: "02  ·  12–24 months  ·  Product and growth",
    name: "Incubation",
    tone: "navy" as const,
    mediaFirst: true,
    intro:
      "For startups with a working product, pilot users or early revenue. Over 12 to 24 months we help you grow, with a dedicated desk on campus, lab access, industry mentors and help raising grants and seed funding.",
    who: [
      "Registered startups, or teams ready to register",
      "A working product, pilot or first customers",
      "Founders able to work from the MUJ campus",
    ],
    get: [
      "A dedicated desk and meeting rooms",
      "Electronics lab and prototyping equipment",
      "Industry and faculty mentors",
      "Help with grants, funding and investor introductions",
      "Legal, IP and compliance support through partners",
    ],
    cta: "Apply for incubation",
    photos: ["Photo: incubated team at their desk", "Photo: electronics lab", "Photo: investor pitch"],
  },
  {
    id: "internships",
    kicker: "03  ·  1–6 months  ·  For students",
    name: "Internships",
    tone: "white" as const,
    intro:
      "For students who want to work inside a real startup. Join the product team of one of our incubated startups for 1 to 6 months, and learn how a company is built from the inside.",
    who: [
      "MUJ students from any branch or year",
      "Students who can commit time each week",
      "Anyone curious about starting up later",
    ],
    get: [
      "Real projects with a startup team",
      "Mentoring from founders",
      "A certificate on completion",
      "A path into our pre-incubation programme",
    ],
    cta: "Apply for an internship",
    photos: ["Photo: intern with a founder", "Photo: product stand-up", "Photo: team at work"],
  },
];

const faqs = [
  {
    q: "Do I need a registered company to apply?",
    a: "No. For pre-incubation an idea and a committed team is enough. For incubation you should be registered or ready to register.",
  },
  { q: "Is there a fee?", a: "Fees and any equity terms are still to be confirmed by AIC. We will publish them here before applications open." },
  { q: "Can founders from outside MUJ apply?", a: "Yes, founders from Jaipur and across Rajasthan can apply. Some programmes may give priority to MUJ students (to confirm)." },
  { q: "How are teams selected?", a: "The AIC team reviews every application, then shortlisted teams get a call and a short pitch to a panel." },
  { q: "When do applications open?", a: "Applications for the next cohort are open now. Intake dates for each programme will be announced on this page." },
];

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        crumb="Programmes"
        title="Programmes for every stage of your startup."
        intro="From a first idea to a funded company. Pick the programme that matches where you are today, and move up when you are ready."
        image="Hero photo: founders working at AIC"
        className="pb-0 md:pb-0 lg:pb-0"
        actions={
          <>
            <Button href="/apply">Apply now</Button>
            <Button href="#overview" variant="outline">
              Compare programmes
            </Button>
          </>
        }
      >
        <div className="no-scrollbar mx-auto mt-14 flex max-w-[1200px] gap-2 overflow-x-auto pl-0 sm:pl-6">
          {overview.map((p, i) => (
            <Link
              key={p.id}
              href={`#${p.id}`}
              className={cn(
                "shrink-0 rounded-t-[14px] px-7 pb-3 pt-3.5 text-[17px] font-semibold transition-colors",
                i === 0 ? "bg-paper" : "bg-sky-panel hover:bg-paper",
              )}
            >
              {p.n}&nbsp;&nbsp;{p.name}
            </Link>
          ))}
        </div>
      </PageHero>

      {/* Overview */}
      <Section id="overview" tone="paper" className="lg:pt-24">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading
              title="Three ways in."
              note="Durations and eligibility below are drafts. We will confirm them with the AIC team before launch."
            />
          </Reveal>
          <ScrollScale>
            <Panel tone="panel" roundedTopLeft>
              <Stagger className="grid gap-5 p-4 sm:p-6 md:grid-cols-3 lg:p-8">
                {overview.map((p) => (
                  <StaggerItem key={p.id}>
                    <article className="flex h-full flex-col gap-[18px] rounded-[18px] bg-white p-7 transition-shadow duration-300 hover:shadow-lift">
                      <div className="flex items-start justify-between">
                        <span className="grid size-[52px] place-items-center rounded-[14px] bg-sky-soft">
                          <p.Icon className="size-6" strokeWidth={1.8} />
                        </span>
                        <span className="rounded-lg bg-navy px-3 py-1.5 text-[13px] font-medium text-white">{p.months}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-accent">{p.n}</p>
                        <h3 className="text-[30px] font-semibold tracking-[-0.03em]">{p.name}</h3>
                      </div>
                      <hr className="border-line" />
                      <div className="flex flex-col gap-1.5">
                        <p className="text-[11px] font-semibold tracking-[0.08em] text-ink-soft">BEST FOR</p>
                        <p className="text-base">{p.bestFor}</p>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <p className="text-[11px] font-semibold tracking-[0.08em] text-ink-soft">YOU GET</p>
                        <p className="text-base">{p.youGet}</p>
                      </div>
                      <TextLink href={`#${p.id}`} className="mt-auto text-[15px]">
                        Read more
                      </TextLink>
                    </article>
                  </StaggerItem>
                ))}
              </Stagger>
            </Panel>
          </ScrollScale>
        </div>
      </Section>

      <Ticker items={["Pre-incubation", "Incubation", "Internships", "Mentors", "Labs", "Demo day"]} />

      {details.map((d) => (
        <Section key={d.id} id={d.id} tone={d.tone}>
          <div className="mx-auto max-w-[1200px]">
            <Reveal className="flex flex-col gap-3 pb-8">
              <Eyebrow>{d.kicker}</Eyebrow>
              <h2 className="text-5xl font-semibold leading-[1] tracking-[-0.045em] lg:text-[72px]">{d.name}</h2>
            </Reveal>
            <ScrollScale>
              <Tab tone="sky" className="sm:ml-10">{d.name}</Tab>
              <Panel tone="sky">
                <div className={cn("flex flex-col gap-6 p-4 sm:p-6 lg:flex-row lg:p-8", d.mediaFirst && "lg:flex-row-reverse")}>
                  <div className="flex flex-col gap-7 rounded-[18px] bg-white p-6 text-ink sm:p-8 lg:flex-[1.53] lg:p-10">
                    <p className="text-lg leading-7 lg:text-xl lg:leading-[30px]">{d.intro}</p>
                    <div className="grid gap-8 sm:grid-cols-2">
                      <CheckList title="WHO IT IS FOR" items={d.who} />
                      <CheckList title="WHAT YOU GET" items={d.get} />
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <Button href={`/apply?programme=${d.id}`}>{d.cta}</Button>
                      <span className="text-sm font-medium text-ink-soft">Next intake dates: to be announced</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 lg:flex-1">
                    <ImagePlaceholder label={d.photos[0]} className="h-[240px] lg:h-[300px]" />
                    <div className="grid grid-cols-2 gap-4">
                      <ImagePlaceholder label={d.photos[1]} className="h-[160px] p-3 lg:h-[180px]" />
                      <ImagePlaceholder label={d.photos[2]} className="h-[160px] p-3 lg:h-[180px]" />
                    </div>
                  </div>
                </div>
              </Panel>
            </ScrollScale>
          </div>
        </Section>
      ))}

      {/* How they connect */}
      <Section tone="paper">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-12">
          <Reveal className="flex flex-col gap-3">
            <Eyebrow>How they connect</Eyebrow>
            <H2>Start small. Move up when you are ready.</H2>
          </Reveal>
          <JourneyTrack
            points={[
              { content: <Lightbulb className="size-6" />, active: true },
              { content: <Sparkles className="size-6" /> },
              { content: <Rocket className="size-6" /> },
              { content: <Check className="size-6" /> },
            ]}
            labels={[
              { title: "Your idea", body: "You have a problem worth solving." },
              { title: "Pre-incubation", body: "Test it and build a first version." },
              { title: "Incubation", body: "Grow the product, team and revenue." },
              { title: "Graduation", body: "Leave with funding and a network." },
            ]}
          />
          <Reveal className="flex items-start gap-3.5 rounded-[14px] bg-sky-soft px-6 py-[18px]">
            <Briefcase className="mt-0.5 size-6 shrink-0" strokeWidth={1.8} />
            <p className="text-base font-medium">
              Internships run alongside every stage. Students can join a startup at any time and later start their own idea in
              pre-incubation.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-12 lg:flex-row lg:gap-20">
          <Reveal className="flex flex-col gap-4 lg:w-[380px] lg:shrink-0">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="text-[44px] font-semibold leading-[1] tracking-[-0.045em] lg:text-[56px]">Questions, answered.</h2>
            <p className="text-[17px] leading-[26px] text-ink-soft">
              Answers are drafts until confirmed by AIC. Still unsure? Write to us.
            </p>
            <TextLink href="/contact">Contact the team</TextLink>
          </Reveal>
          <Reveal delay={0.1} className="flex-1">
            <Faq items={faqs} />
          </Reveal>
        </div>
      </Section>

      <CtaBand
        title="Ready to build with us?"
        body="Applications go straight to the AIC team. We will get back to you by email."
      />
      <Ticker tone="sky" items={["Applications open", "Apply for the next cohort", "Book a campus visit", "Talk to a mentor"]} />
    </>
  );
}

function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-semibold tracking-[0.08em] text-accent">{title}</p>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-base text-ink-soft">
            <span className="grid size-6 shrink-0 place-items-center rounded-md bg-sky-soft text-ink">
              <Check className="size-4" strokeWidth={2.4} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
