import type { Metadata } from "next";
import { Eye, Hammer, ImageIcon, Network, Rocket, Target, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Ticker } from "@/components/Ticker";
import { CtaBand } from "@/components/CtaBand";
import { JourneyTrack } from "@/components/JourneyTrack";
import { Reveal, ScrollScale, ScrollWords, Stagger, StaggerItem } from "@/components/motion";
import { Button, Pair, Panel, Section, SectionHeading } from "@/components/ui";
import { media } from "@/lib/site";

export const metadata: Metadata = {
  title: "About AIC",
  description: "AIC MUJ is the Atal Incubation Centre at Manipal University Jaipur, supported by Atal Innovation Mission, NITI Aayog.",
};

const help = [
  { title: "Incubate", body: "Structured programmes from first idea to funded startup.", Icon: Rocket, photo: media.cowork },
  { title: "Mentor", body: "Faculty and industry experts who meet founders every week.", Icon: Users, photo: media.mentor },
  { title: "Connect", body: "Introductions to investors, partners, government schemes and customers.", Icon: Network, photo: media.pitch },
  { title: "Build", body: "Labs, makerspace and workspace to turn prototypes into products.", Icon: Hammer, photo: media.hardware },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About AIC"
        title="We help Jaipur's founders turn ideas into companies."
        intro="AIC MUJ is the Atal Incubation Centre at Manipal University Jaipur, set up with support from Atal Innovation Mission, NITI Aayog."
        image="Photo: AIC MUJ building or team"
        actions={
          <>
            <Button href="/team">Meet the team</Button>
            <Button href="/programmes" variant="outline">
              Our programmes
            </Button>
          </>
        }
      />

      <Section tone="paper">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading
              eyebrow="Why we exist"
              title="Mission and vision."
              note="Draft wording. AIC to confirm its official mission and vision."
            />
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
            <ScrollScale from={0.92}>
              <article className="flex flex-col gap-6 rounded-3xl bg-sky p-8 lg:p-12">
                <span className="grid size-14 place-items-center rounded-[14px] bg-white/20">
                  <Target className="size-7" strokeWidth={1.7} />
                </span>
                <p className="text-[13px] font-semibold tracking-[0.08em]">OUR MISSION</p>
                <ScrollWords
                  className="text-2xl font-semibold leading-[1.15] tracking-[-0.02em] lg:text-[32px]"
                  text="To give student and early-stage founders the mentors, space and network they need to build companies that solve real problems."
                />
              </article>
            </ScrollScale>
            <ScrollScale from={0.92}>
              <article className="flex flex-col gap-6 rounded-3xl bg-navy p-8 text-white lg:p-12">
                <span className="grid size-14 place-items-center rounded-[14px] bg-white/20">
                  <Eye className="size-7" strokeWidth={1.7} />
                </span>
                <p className="text-[13px] font-semibold tracking-[0.08em]">OUR VISION</p>
                <ScrollWords
                  className="text-2xl font-semibold leading-[1.15] tracking-[-0.02em] lg:text-[32px]"
                  text="A Jaipur where any student with a good idea has a clear path to start, fund and grow a company."
                />
              </article>
            </ScrollScale>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading eyebrow="Our story" title="How we got here." note="Years marked TBC need to be confirmed by AIC." />
          </Reveal>
          <JourneyTrack
            points={[{ content: "01" }, { content: "02" }, { content: "03" }, { content: "04", active: true }]}
            labels={[
              {
                kicker: "2016",
                title: "Atal Innovation Mission",
                body: "NITI Aayog launches AIM to grow innovation and entrepreneurship across India.",
              },
              { kicker: "TBC", title: "AIC MUJ is set up", body: "Manipal University Jaipur opens its Atal Incubation Centre on campus." },
              { kicker: "TBC", title: "First cohort", body: "The first teams join pre-incubation and incubation." },
              { kicker: "Today", title: "37+ startups", body: "Teams across AI, climate, health and hardware supported so far." },
            ]}
          />
        </div>
      </Section>

      <Ticker items={["Incubate", "Mentor", "Connect", "Build", "Launch"]} />

      <Section tone="paper">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading eyebrow="What we do" title="Four ways we help." />
          </Reveal>
          <ScrollScale>
            <Panel tone="panel" roundedTopLeft>
              <Stagger className="grid gap-5 p-4 sm:p-6 lg:grid-cols-2 lg:p-8">
                {help.map(({ Icon, ...h }) => (
                  <StaggerItem key={h.title}>
                    <Pair {...h} icon={<Icon className="size-5" strokeWidth={1.8} />} />
                  </StaggerItem>
                ))}
              </Stagger>
            </Panel>
          </ScrollScale>
        </div>
      </Section>

      <Section tone="white">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading eyebrow="Backed by" title="Part of a national network." note="Official logos to be added with permission." />
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3">
            {["Atal Innovation Mission", "NITI Aayog", "Manipal University Jaipur"].map((name) => (
              <StaggerItem key={name}>
                <div className="flex h-[180px] flex-col items-center justify-center gap-3 rounded-[18px] bg-paper text-ink-soft transition-colors hover:bg-sky-soft">
                  <ImageIcon className="size-8" strokeWidth={1.5} />
                  <p className="text-[15px] font-medium">Logo: {name}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <CtaBand
        title="Want to build with us?"
        body="Apply to a programme or get in touch with the team."
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
