import { Stagger, StaggerItem } from "../motion";
import { Tab } from "../ui";

const steps = [
  { n: "01", when: "Week 1", title: "Apply online", body: "Tell us about your team and your idea." },
  { n: "02", when: "Weeks 2–3", title: "Meet the team", body: "A call and a pitch to the panel." },
  { n: "03", when: "Months 1–24", title: "Build with support", body: "Desk, labs, mentors and grants help." },
  { n: "04", when: "At graduation", title: "Demo day", body: "Show your progress to investors." },
];

/** "How it works" calendar strip with the looping orange progress sweep. */
export function Timeline() {
  return (
    <div>
      <Tab tone="navy" className="ml-0 sm:ml-10">How it works</Tab>
      <div className="relative overflow-hidden rounded-b-3xl rounded-tr-3xl bg-navy text-white sm:rounded-3xl sm:rounded-tl-none">
        {/* sweeping timeline line: fills left to right every 8s */}
        <div className="absolute inset-x-0 top-0 h-[5px] overflow-hidden">
          <div className="h-full w-full animate-sweep bg-accent" />
        </div>
        <Stagger className="grid sm:grid-cols-2 lg:grid-cols-4" gap={0.12}>
          {steps.map((s, i) => (
            <StaggerItem
              key={s.n}
              className={[
                "flex flex-col gap-2.5 border-white/10 p-7 pb-9",
                i > 0 ? "border-t sm:border-t-0" : "",
                i % 2 === 1 ? "sm:border-l" : "",
                i >= 2 ? "sm:border-t lg:border-t-0" : "",
                i === 2 ? "lg:border-l" : "",
              ].join(" ")}
            >
              <div className="flex items-start justify-between gap-3 lg:flex-col lg:items-start lg:gap-[90px]">
                <span className="text-[40px] font-medium leading-none text-accent">{s.n}</span>
                <span className="rounded-lg bg-sky px-2.5 py-[5px] text-[13px] font-medium text-black lg:order-last lg:-mb-1">
                  {s.when}
                </span>
              </div>
              <h3 className="text-[26px] font-semibold tracking-[-0.02em]">{s.title}</h3>
              <p className="text-base text-white/70">{s.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
