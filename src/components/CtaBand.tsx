import { Reveal, ScrollWords } from "./motion";
import { Button } from "./ui";

/** Dark navy closing call-to-action used at the end of inner pages. */
export function CtaBand({
  title,
  body,
  primary = { label: "Apply now", href: "/apply" },
  secondary = { label: "Talk to us", href: "/contact" },
}: {
  title: string;
  body: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-navy px-5 py-24 text-white sm:px-10 lg:px-[120px] lg:py-[120px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7">
        <ScrollWords
          text={title}
          className="max-w-[1000px] text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-[72px]"
        />
        <Reveal delay={0.1}>
          <p className="max-w-[640px] text-[19px] leading-7 text-white/72">{body}</p>
        </Reveal>
        <Reveal delay={0.2} className="flex flex-wrap gap-4">
          <Button href={primary.href} variant="light">
            {primary.label}
          </Button>
          <Button href={secondary.href} variant="outline-light">
            {secondary.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
