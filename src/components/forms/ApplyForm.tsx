"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Loader2, RotateCcw } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { submitToWeb3Forms } from "@/lib/web3forms";
import { sectors } from "@/lib/site";
import { cn } from "../ui";
import { Field, Honeypot, Input, Select, Textarea } from "./fields";

const PROGRAMMES = [
  { id: "pre-incubation", name: "Pre-incubation", note: "3–6 months · idea stage" },
  { id: "incubation", name: "Incubation", note: "12–24 months · product stage" },
  { id: "internships", name: "Internship", note: "1–6 months · students" },
];

type Status = "idle" | "sending" | "done" | "error";

/** Reads ?programme=… so "Apply for incubation" buttons preselect the right card. */
export function ApplyFormFromParams() {
  const params = useSearchParams();
  const p = params.get("programme");
  return <ApplyForm initialProgramme={PROGRAMMES.some((x) => x.id === p) ? p! : undefined} />;
}

export function ApplyForm({ initialProgramme }: { initialProgramme?: string }) {
  const [programme, setProgramme] = useState(initialProgramme ?? PROGRAMMES[0].id);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  async function send(form: HTMLFormElement) {
    setStatus("sending");
    const res = await submitToWeb3Forms(form, { subject: "New AIC application", from_name: "AIC MUJ website" });
    if (res.ok) {
      setStatus("done");
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      setError(res.message);
      setStatus("error");
    }
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void send(e.currentTarget);
  }

  return (
    <div ref={topRef} className="scroll-mt-28">
      <AnimatePresence mode="wait">
        {status === "done" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-4 rounded-3xl bg-sky px-6 py-12 sm:px-10 sm:py-14"
            role="status"
          >
            <motion.span
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
              className="grid size-[72px] place-items-center rounded-[20px] bg-ink text-white"
            >
              <Check className="size-9" strokeWidth={2.4} />
            </motion.span>
            <h2 className="text-4xl font-semibold tracking-[-0.03em] lg:text-[44px]">Application received.</h2>
            <p className="max-w-[560px] text-[17px] leading-[26px] text-ink-soft">
              Thanks for applying. The AIC team will reply within a few working days (timeline to confirm).
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/" className="inline-flex items-center gap-3 rounded-[10px] bg-ink py-3.5 pl-[22px] pr-[18px] font-medium text-white hover:bg-navy">
                Back to home <ArrowRight className="size-5 animate-nudge" />
              </Link>
              <Link href="/events" className="inline-flex items-center gap-3 rounded-[10px] py-3.5 pl-[22px] pr-[18px] font-medium ring-[1.5px] ring-inset ring-ink/80 hover:bg-ink hover:text-white">
                See upcoming events <ArrowRight className="size-5" />
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col gap-7 rounded-3xl bg-white p-6 sm:p-11"
            aria-describedby={status === "error" ? "apply-error" : undefined}
          >
            <Honeypot />
            <input type="hidden" name="programme" value={PROGRAMMES.find((p) => p.id === programme)?.name ?? programme} />

            <Part n={1}>About you</Part>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" required htmlFor="a-name">
                <Input id="a-name" name="name" required autoComplete="name" placeholder="Your name" />
              </Field>
              <Field label="Email" required htmlFor="a-email">
                <Input id="a-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
              </Field>
              <Field label="Phone" required htmlFor="a-phone">
                <Input id="a-phone" name="phone" type="tel" required autoComplete="tel" placeholder="+91" />
              </Field>
              <Field label="College or organisation" required htmlFor="a-org">
                <Input id="a-org" name="organisation" required placeholder="e.g. Manipal University Jaipur" />
              </Field>
            </div>

            <Part n={2} className="pt-4">Your programme</Part>
            <fieldset className="grid gap-4 sm:grid-cols-3">
              <legend className="sr-only">Programme</legend>
              {PROGRAMMES.map((p) => {
                const checked = programme === p.id;
                return (
                  <label
                    key={p.id}
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-[14px] p-[18px] ring-[1.5px] ring-inset transition-colors",
                      checked ? "bg-sky-soft ring-sky" : "bg-white ring-line hover:bg-paper",
                    )}
                  >
                    <input
                      type="radio"
                      name="programme_choice"
                      value={p.id}
                      checked={checked}
                      onChange={() => setProgramme(p.id)}
                      className="peer sr-only"
                    />
                    <span
                      className={cn(
                        "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ring-2 ring-inset peer-focus-visible:outline-2 peer-focus-visible:outline-accent",
                        checked ? "bg-ink ring-ink" : "ring-ink/30",
                      )}
                    >
                      {checked && <span className="size-2 rounded-full bg-white" />}
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="text-[17px] font-semibold">{p.name}</span>
                      <span className="text-[13px] text-ink-soft">{p.note}</span>
                    </span>
                  </label>
                );
              })}
            </fieldset>

            <Part n={3} className="pt-4">Your startup or idea</Part>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Startup or idea name" required htmlFor="a-startup">
                <Input id="a-startup" name="startup_name" required placeholder="Working name is fine" />
              </Field>
              <Field label="Stage" required htmlFor="a-stage">
                <Select id="a-stage" name="stage" required placeholder="Idea, prototype, early users or revenue">
                  <option>Idea</option>
                  <option>Prototype</option>
                  <option>Early users</option>
                  <option>Revenue</option>
                </Select>
              </Field>
              <Field label="Sector" htmlFor="a-sector">
                <Select id="a-sector" name="sector" placeholder="Choose a sector">
                  {sectors.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                  <option>Other</option>
                </Select>
              </Field>
              <Field label="Team size" htmlFor="a-team">
                <Select id="a-team" name="team_size" placeholder="Number of people">
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4</option>
                  <option>5 or more</option>
                </Select>
              </Field>
            </div>
            <Field label="What problem are you solving?" required htmlFor="a-problem">
              <Textarea
                id="a-problem"
                name="problem"
                required
                placeholder="Describe the problem and who has it, in a few sentences."
              />
            </Field>
            <Field
              label="Website or pitch deck link"
              htmlFor="a-link"
              hint="Share a Google Drive or DocSend link. The form takes links, not file uploads, so it works on the free Web3Forms plan."
            >
              <Input id="a-link" name="link" type="url" placeholder="https://" />
            </Field>

            <label className="flex cursor-pointer items-start gap-3 text-[15px]">
              <input type="checkbox" name="consent" value="yes" required className="mt-0.5 size-[22px] shrink-0 accent-ink" />
              I agree that AIC MUJ can contact me about this application.
            </label>

            <AnimatePresence>
              {status === "error" && (
                <motion.div
                  id="apply-error"
                  role="alert"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col gap-3 rounded-[18px] bg-paper p-6">
                    <p className="text-xs font-semibold tracking-[0.08em] text-accent">SENDING FAILED</p>
                    <p className="text-2xl font-semibold tracking-[-0.02em]">Something went wrong.</p>
                    <p className="text-base text-ink-soft">
                      Your answers are still here. Try again, or write to us from the{" "}
                      <Link href="/contact" className="underline">
                        contact page
                      </Link>
                      .
                    </p>
                    <p className="text-sm text-ink-soft/80">{error}</p>
                    <button
                      type="button"
                      onClick={() => formRef.current?.requestSubmit()}
                      className="inline-flex w-fit items-center gap-2 rounded-[10px] px-5 py-3 font-medium ring-[1.5px] ring-inset ring-ink/80 hover:bg-ink hover:text-white"
                    >
                      Try again <RotateCcw className="size-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink-soft">* Required</p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center justify-center gap-3 rounded-[10px] bg-ink py-3.5 pl-[22px] pr-[18px] font-medium text-white transition-colors hover:bg-navy disabled:opacity-70"
              >
                {status === "sending" ? (
                  <>
                    Sending <Loader2 className="size-5 animate-spin" />
                  </>
                ) : (
                  <>
                    Submit application <ArrowRight className="size-5 animate-nudge" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Part({ n, children, className }: { n: number; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="grid size-9 place-items-center rounded-[10px] bg-sky text-base font-semibold">{n}</span>
      <h2 className="text-2xl font-semibold tracking-[-0.02em] lg:text-[26px]">{children}</h2>
    </div>
  );
}
