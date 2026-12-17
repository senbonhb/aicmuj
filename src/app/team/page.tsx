import type { Metadata } from "next";
import { CalendarClock, Mail, Presentation, Rocket } from "lucide-react";
import { LinkedInIcon } from "@/components/BrandIcons";
import { PageHero } from "@/components/PageHero";
import { Ticker } from "@/components/Ticker";
import { MentorGrid } from "@/components/MentorGrid";
import { Parallax, Reveal, ScrollScale, Stagger, StaggerItem } from "@/components/motion";
import { Button, Eyebrow, ImagePlaceholder, Panel, Section, SectionHeading, Tab } from "@/components/ui";
import { leadership } from "@/lib/site";

export const metadata: Metadata = {
  title: "Team",
  description: "The leadership team and mentors behind AIC MUJ.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        crumb="Team"
        title="The people behind AIC MUJ."
        intro="Our leadership team, and the mentors who work with founders every week."
        image="Photo: the AIC team together"
        actions={
          <>
            <Button href="#mentors">Meet the mentors</Button>
            <Button href="#become-a-mentor" variant="outline">
              Become a mentor
            </Button>
          </>
        }
      />

      <Section tone="paper">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading
              eyebrow="Leadership"
              title="Leadership team."
              note="Names from public listings. AIC to confirm roles and add photos."
            />
          </Reveal>
          <ScrollScale>
            <Tab tone="panel" className="sm:ml-10">Leadership</Tab>
            <Panel tone="panel">
              <Stagger className="grid gap-5 p-4 min-[480px]:grid-cols-2 sm:p-6 lg:grid-cols-4 lg:p-8">
                {leadership.map((p) => (
                  <StaggerItem key={p.name}>
                    <article className="group overflow-hidden rounded-[18px] bg-white transition-shadow hover:shadow-lift">
                      <div className="overflow-hidden">
                        <ImagePlaceholder
                          label={`Photo: ${p.name}`}
                          className="h-[260px] rounded-none border-0 transition-transform duration-700 ease-out-expo group-hover:scale-105 lg:h-[300px]"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5 p-5">
                        <h3 className="text-[21px] font-semibold tracking-[-0.02em]">{p.name}</h3>
                        <p className="text-[15px] text-ink-soft">{p.role}</p>
                        <div className="flex gap-2 pt-2">
                          <a href="#" aria-label={`${p.name} on LinkedIn`} className="grid size-8 place-items-center rounded-[10px] bg-paper hover:bg-sky-soft">
                            <LinkedInIcon className="size-4" />
                          </a>
                          <a href="/contact" aria-label={`Email ${p.name}`} className="grid size-8 place-items-center rounded-[10px] bg-paper hover:bg-sky-soft">
                            <Mail className="size-4" />
                          </a>
                        </div>
                      </div>
                    </article>
                  </StaggerItem>
                ))}
              </Stagger>
            </Panel>
          </ScrollScale>
        </div>
      </Section>

      <Ticker items={["Faculty mentors", "Industry experts", "Founders", "Investors", "Alumni"]} />

      <Section id="mentors" tone="white">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading
              eyebrow="Mentors"
              title="Mentors who have built things."
              note="Placeholders. Add each mentor's photo, role and organisation."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <MentorGrid />
          </Reveal>
        </div>
      </Section>

      <Section id="become-a-mentor" tone="navy">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          <Reveal className="flex flex-1 flex-col gap-5">
            <Eyebrow>Become a mentor</Eyebrow>
            <h2 className="text-[44px] font-semibold leading-[1] tracking-[-0.045em] lg:text-[56px]">
              Give a few hours. Shape a company.
            </h2>
            {[
              { Icon: CalendarClock, text: "Meet founders for one or two hours a month" },
              { Icon: Presentation, text: "Share what you know in workshops and pitch reviews" },
              { Icon: Rocket, text: "Get early access to the startups we incubate" },
            ].map(({ Icon, text }) => (
              <p key={text} className="flex items-center gap-3 text-[17px] font-medium text-white/85">
                <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-white/10">
                  <Icon className="size-4" />
                </span>
                {text}
              </p>
            ))}
            <div className="pt-2">
              <Button href="/contact" variant="light">
                Talk to us about mentoring
              </Button>
            </div>
          </Reveal>
          <Parallax distance={40} className="lg:w-[520px] lg:shrink-0">
            <ImagePlaceholder dark label="Photo: mentor session" className="h-[300px] lg:h-[420px]" />
          </Parallax>
        </div>
      </Section>
    </>
  );
}
