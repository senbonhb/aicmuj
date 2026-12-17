import type { Metadata } from "next";
import { Armchair, CalendarClock, Cpu, MapPin, Phone, Printer, Presentation, Users, Wifi } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Ticker } from "@/components/Ticker";
import { Parallax, Reveal, ScrollScale, Stagger, StaggerItem } from "@/components/motion";
import { Button, Eyebrow, H2, Pair, Panel, Section, SectionHeading, Tab, cn } from "@/components/ui";
import { contact, media } from "@/lib/site";

export const metadata: Metadata = {
  title: "Facilities",
  description: "Workspace, labs and rooms for mentors and events at Manipal University Jaipur.",
};

const spaces = [
  { title: "Co-working space", body: "Open desks and quiet corners for every incubated team.", Icon: Armchair, photo: media.cowork },
  { title: "Electronics lab", body: "Soldering stations, test gear and components for hardware teams.", Icon: Cpu, photo: media.hardware },
  { title: "Makerspace", body: "3D printers and hand tools to build prototypes fast.", Icon: Printer, photo: media.printer },
  { title: "Mentor rooms", body: "Small rooms for office hours with faculty and industry mentors.", Icon: Users, photo: media.mentor },
  { title: "Event hall", body: "Space for workshops, pitch nights and demo days.", Icon: Presentation },
  { title: "Campus access", body: "Wi-Fi, library and university labs through MUJ.", Icon: Wifi, photo: media.campus },
];

const access = [
  ["Co-working space", "Shared desks", "Dedicated desk", "With host startup"],
  ["Electronics lab", "Booked slots", "Full access", "With host startup"],
  ["Makerspace", "Booked slots", "Full access", "With host startup"],
  ["Mentor rooms", "Weekly slot", "On request", "—"],
  ["Event hall", "Events only", "Events and demo day", "Events only"],
];

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        crumb="Facilities"
        title="Everything you need to build, on one campus."
        intro="Workspace, labs and rooms for mentors and events at Manipal University Jaipur. Incubated teams get access as part of their programme."
        image="Photo: AIC workspace"
        actions={
          <>
            <Button href="/contact">Book a campus visit</Button>
            <Button href="/programmes" variant="outline">
              See programmes
            </Button>
          </>
        }
      />

      <Section tone="paper">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading
              eyebrow="Spaces"
              title="Built for building."
              note="Photos are placeholders. Equipment lists and access rules to be confirmed with AIC."
            />
          </Reveal>
          <ScrollScale>
            <Tab tone="sky" className="sm:ml-10">All spaces</Tab>
            <Panel tone="sky">
              <Stagger className="grid gap-5 p-4 sm:p-6 lg:grid-cols-2 lg:p-8">
                {spaces.map(({ Icon, ...s }) => (
                  <StaggerItem key={s.title}>
                    <Pair {...s} icon={<Icon className="size-5" strokeWidth={1.8} />} placeholder={`Photo: ${s.title}`} />
                  </StaggerItem>
                ))}
              </Stagger>
            </Panel>
          </ScrollScale>
        </div>
      </Section>

      <Ticker items={["Co-working", "Electronics lab", "Makerspace", "Mentor rooms", "Event hall"]} />

      <Section tone="white">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading
              eyebrow="Who gets what"
              title="Access by programme."
              note="A draft of who can use which space. AIC will confirm the final rules."
            />
          </Reveal>
          <Reveal delay={0.1} className="overflow-x-auto rounded-[20px] ring-1 ring-line">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-navy text-white">
                  {["Space", "Pre-incubation", "Incubation", "Internships"].map((h) => (
                    <th key={h} scope="col" className="px-6 py-5 text-[15px] font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {access.map((row, i) => (
                  <tr key={row[0]} className={cn(i % 2 ? "bg-paper" : "bg-white", "transition-colors hover:bg-sky-soft")}>
                    {row.map((cell, j) =>
                      j === 0 ? (
                        <th key={j} scope="row" className="px-6 py-5 text-[17px] font-semibold">
                          {cell}
                        </th>
                      ) : (
                        <td key={j} className="px-6 py-5 text-[17px]">
                          {cell}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </Section>

      <Section tone="navy">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          <Reveal className="flex flex-col gap-6 lg:flex-1">
            <Eyebrow>Visit us</Eyebrow>
            <H2>Come and see the space.</H2>
            <InfoRow Icon={MapPin}>Manipal University Jaipur, Dehmi Kalan, Jaipur 302007</InfoRow>
            <InfoRow Icon={CalendarClock}>Visiting hours: to confirm with AIC</InfoRow>
            <InfoRow Icon={Phone}>{contact.phone} (to confirm)</InfoRow>
            <div className="pt-2">
              <Button href="/contact" variant="light">
                Book a campus visit
              </Button>
            </div>
          </Reveal>
          <Parallax distance={30} className="lg:w-[560px] lg:shrink-0">
            <iframe
              title="Map: Manipal University Jaipur"
              src={contact.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full rounded-2xl border-0 grayscale-[30%] lg:h-[420px]"
            />
          </Parallax>
        </div>
      </Section>
    </>
  );
}

function InfoRow({ Icon, children }: { Icon: typeof MapPin; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3.5 text-[17px] font-medium text-white/85">
      <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-white/10">
        <Icon className="size-5" strokeWidth={1.8} />
      </span>
      {children}
    </p>
  );
}
