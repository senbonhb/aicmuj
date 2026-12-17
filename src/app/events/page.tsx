import type { Metadata } from "next";
import { ArrowRight, Calendar } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Ticker } from "@/components/Ticker";
import { EventsCalendar } from "@/components/EventsCalendar";
import { SubscribeForm } from "@/components/forms/SubscribeForm";
import { Reveal, ScrollScale, Stagger, StaggerItem } from "@/components/motion";
import { Button, Eyebrow, H2, ImagePlaceholder, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Events",
  description: "Pitch nights, mentor office hours, workshops and demo days at AIC MUJ.",
};

const past = [
  { title: "Startup bootcamp", when: "Nov 2026" },
  { title: "Design thinking workshop", when: "Oct 2026" },
  { title: "Investor connect", when: "Sep 2026" },
  { title: "Campus hackathon", when: "Aug 2026" },
  { title: "Women in startups panel", when: "Jul 2026" },
  { title: "Demo day, summer cohort", when: "Jun 2026" },
];

export default function EventsPage() {
  return (
    <>
      <PageHero
        crumb="Events"
        title="Events, workshops and demo days."
        intro="Pitch nights, mentor office hours and workshops at AIC MUJ. Events shown here are samples until AIC shares its real calendar."
        image="Photo: pitch night at AIC"
        actions={
          <>
            <Button href="#calendar">See upcoming events</Button>
            <Button href="/contact" variant="outline">
              Host a session
            </Button>
          </>
        }
      />

      <Section id="calendar" tone="paper">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading
              eyebrow="Calendar"
              title="What is on this month."
              note="Sample events. In the build this connects to the AIC calendar, so new events appear here automatically."
            />
          </Reveal>
          <ScrollScale from={0.94}>
            <EventsCalendar />
          </ScrollScale>
        </div>
      </Section>

      <Ticker items={["Pitch nights", "Office hours", "Workshops", "Hackathons", "Demo day"]} />

      <Section id="past" tone="white">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading eyebrow="Past events" title="Missed one? Catch up." note="Recaps with photos and slides. These are sample entries." />
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {past.map((p) => (
              <StaggerItem key={p.title}>
                <article className="group overflow-hidden rounded-[18px] bg-white ring-1 ring-line transition-shadow hover:shadow-lift">
                  <div className="overflow-hidden">
                    <ImagePlaceholder
                      label={`Photo: ${p.title}`}
                      className="h-[220px] rounded-none border-0 transition-transform duration-700 ease-out-expo group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col gap-2.5 p-[22px]">
                    <p className="flex items-center gap-2 text-[13px] font-medium text-ink-soft">
                      <Calendar className="size-4" /> {p.when}&nbsp;&nbsp;·&nbsp;&nbsp;sample
                    </p>
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{p.title}</h3>
                    <a href="#past" className="flex w-fit items-center gap-1.5 text-sm font-semibold hover:text-accent">
                      View recap <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="flex justify-center pt-8">
            <Button href="#past" variant="outline">
              See all past events
            </Button>
          </div>
        </div>
      </Section>

      <Section tone="navy">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
          <Reveal className="flex flex-1 flex-col gap-4">
            <Eyebrow>Stay in the loop</Eyebrow>
            <H2>Never miss an event.</H2>
            <p className="max-w-[560px] text-lg text-white/72">
              Get new events by email, about twice a month. Want to run a session at AIC? Talk to us.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="w-full lg:w-[500px]">
            <SubscribeForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
