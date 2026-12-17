import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { InstagramIcon, LinkedInIcon, XIcon } from "@/components/BrandIcons";
import { Reveal, ScrollScale, Stagger, StaggerItem } from "@/components/motion";
import { Section, SectionHeading } from "@/components/ui";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about programmes, visits, mentoring or partnerships? Talk to the AIC MUJ team.",
};

const details = [
  { label: "VISIT", value: contact.address, Icon: MapPin },
  { label: "CALL", value: `${contact.phone} (to confirm)`, Icon: Phone, href: contact.phoneHref },
  { label: "EMAIL", value: "Email address to confirm with AIC", Icon: Mail },
  { label: "HOURS", value: "Monday to Friday, hours to confirm", Icon: Clock },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        title="Talk to the AIC team."
        intro="Questions about programmes, visits, mentoring or partnerships. Send us a message and we will reply by email."
        image="Photo: AIC front desk or campus"
      />

      <Section tone="paper">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 lg:flex-row lg:items-start">
          <Stagger className="flex flex-col gap-4 lg:w-[420px] lg:shrink-0">
            {details.map(({ Icon, ...d }) => (
              <StaggerItem key={d.label}>
                <div className="flex gap-4 rounded-2xl bg-white p-[22px]">
                  <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-sky-soft">
                    <Icon className="size-6" strokeWidth={1.8} />
                  </span>
                  <div className="flex flex-col gap-1">
                    <p className="text-xs font-semibold tracking-[0.08em] text-ink-soft">{d.label}</p>
                    {d.href ? (
                      <a href={d.href} className="text-[17px] font-medium leading-6 hover:text-accent">
                        {d.value}
                      </a>
                    ) : (
                      <p className="text-[17px] font-medium leading-6">{d.value}</p>
                    )}
                  </div>
                </div>
              </StaggerItem>
            ))}
            <StaggerItem className="flex gap-2.5 pt-2">
              {[
                { label: "LinkedIn", Icon: LinkedInIcon },
                { label: "Instagram", Icon: InstagramIcon },
                { label: "X", Icon: XIcon },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={`AIC MUJ on ${label} (link to add)`}
                  className="grid size-12 place-items-center rounded-[14px] bg-white transition-colors hover:bg-sky"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </StaggerItem>
          </Stagger>
          <Reveal delay={0.1} className="flex-1">
            <ContactForm />
          </Reveal>
        </div>
      </Section>

      <Section tone="white">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <SectionHeading
              eyebrow="Find us"
              title="On the MUJ campus."
              note="About 30 km from Jaipur city centre, on the Jaipur–Ajmer Expressway (to confirm)."
            />
          </Reveal>
          <ScrollScale>
            <iframe
              title="Map: Manipal University Jaipur"
              src={contact.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full rounded-2xl border-0 lg:h-[440px]"
            />
          </ScrollScale>
        </div>
      </Section>
    </>
  );
}
