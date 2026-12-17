import type { Metadata } from "next";
import { Suspense } from "react";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ApplyForm, ApplyFormFromParams } from "@/components/forms/ApplyForm";
import { HeroIn, Reveal } from "@/components/motion";
import { cn } from "@/components/ui";

export const metadata: Metadata = {
  title: "Apply",
  description: "Apply to AIC MUJ's pre-incubation, incubation or internship programmes.",
};

const steps = [
  { title: "You apply", body: "Fill in the form below. It takes about 10 minutes." },
  { title: "We review", body: "The AIC team reads every application." },
  { title: "We talk", body: "Shortlisted teams get a call and a short pitch." },
  { title: "You start", body: "Join the next cohort of your programme." },
];

const tips = [
  "Have a one-line description of your idea ready",
  "Know who is on your team",
  "Keep a link to any deck or demo handy",
];

export default function ApplyPage() {
  return (
    <>
      <PageHero
        crumb="Apply"
        title="Apply to AIC MUJ."
        intro="Takes about 10 minutes. Your answers go straight to the AIC team, who will get back to you by email."
        aside={
          <HeroIn delay={0.35} y={40} className="w-full lg:w-[440px] lg:shrink-0">
            <ol className="flex flex-col gap-[18px] rounded-[20px] bg-navy p-8 text-white">
              <li className="text-xs font-semibold tracking-[0.08em] text-white/70">WHAT HAPPENS NEXT</li>
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-3.5">
                  <span
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-lg text-[15px] font-semibold",
                      i === 0 ? "bg-accent" : "bg-white/12",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-lg font-semibold">{s.title}</span>
                    <span className="text-sm text-white/70">{s.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </HeroIn>
        }
      />

      <section className="bg-paper px-5 py-20 sm:px-10 lg:px-[120px] lg:py-[120px]">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 lg:flex-row lg:items-start">
          <Reveal className="min-w-0 flex-1">
            <Suspense fallback={<ApplyForm />}>
              <ApplyFormFromParams />
            </Suspense>
          </Reveal>
          <Reveal delay={0.15} className="flex flex-col gap-5 lg:sticky lg:top-28 lg:w-[360px] lg:shrink-0">
            <div className="flex flex-col gap-3 rounded-[20px] bg-sky p-7">
              <h2 className="text-[22px] font-semibold tracking-[-0.02em]">Before you start</h2>
              {tips.map((t) => (
                <p key={t} className="flex gap-2.5 text-[15px]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </p>
              ))}
            </div>
            <div className="flex flex-col gap-2.5 rounded-[20px] bg-white p-6">
              <p className="text-xs font-semibold tracking-[0.08em] text-accent">HOW IT IS SENT</p>
              <p className="text-sm leading-[22px]">
                Your application is sent securely through Web3Forms to the AIC inbox. We only use your details to respond to
                this application.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
