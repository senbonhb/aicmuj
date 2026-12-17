"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Loader2, RotateCcw } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { submitToWeb3Forms } from "@/lib/web3forms";
import { GridPaper, cn } from "../ui";
import { Field, Honeypot, Input, Select, Textarea } from "./fields";

const TOPICS = ["Apply to a programme", "Become a mentor", "Partner with us", "Visit the campus", "Something else"];

export function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const res = await submitToWeb3Forms(e.currentTarget, { subject: `New AIC website message: ${topic}` });
    if (res.ok) {
      setState("done");
      formRef.current?.reset();
    } else {
      setError(res.message);
      setState("error");
    }
  }

  return (
    <div className="relative overflow-hidden rounded-3xl bg-sky-panel p-6 sm:p-10">
      <GridPaper />
      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative flex min-h-[420px] flex-col items-start justify-center gap-4"
          >
            <span className="grid size-[72px] place-items-center rounded-[20px] bg-ink text-white">
              <Check className="size-9" />
            </span>
            <h2 className="text-4xl font-semibold tracking-[-0.03em]">Message sent.</h2>
            <p className="max-w-[460px] text-[17px] text-ink-soft">Thanks for writing. The AIC team will reply by email.</p>
            <button
              type="button"
              onClick={() => setState("idle")}
              className="mt-2 inline-flex items-center gap-2 rounded-[10px] px-5 py-3 font-medium ring-[1.5px] ring-inset ring-ink/80 hover:bg-ink hover:text-white"
            >
              Send another <RotateCcw className="size-4" />
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            initial={false}
            exit={{ opacity: 0, y: -16 }}
            className="relative flex flex-col gap-5"
          >
            <h2 className="text-3xl font-semibold tracking-[-0.03em] lg:text-4xl">Send a message</h2>
            <Honeypot />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" required htmlFor="c-name">
                <Input id="c-name" name="name" required autoComplete="name" placeholder="Your name" />
              </Field>
              <Field label="Email" required htmlFor="c-email">
                <Input id="c-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
              </Field>
              <Field label="Phone" htmlFor="c-phone">
                <Input id="c-phone" name="phone" type="tel" autoComplete="tel" placeholder="Optional" />
              </Field>
              <Field label="Topic" required htmlFor="c-topic">
                <Select id="c-topic" name="topic" required placeholder="Choose a topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </Select>
              </Field>
            </div>
            <div className="flex flex-wrap gap-2" aria-label="Quick topic">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  aria-pressed={topic === t}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    topic === t ? "bg-ink text-white" : "bg-white hover:bg-sky-soft",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
            <Field label="Message" required htmlFor="c-message">
              <Textarea id="c-message" name="message" required placeholder="How can we help?" className="min-h-[150px]" />
            </Field>
            {state === "error" && (
              <p role="alert" className="rounded-[10px] bg-white px-4 py-3 text-sm text-accent ring-1 ring-accent/40">
                Something went wrong: {error}
              </p>
            )}
            <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink-soft">Sent through Web3Forms to the AIC inbox.</p>
              <button
                type="submit"
                disabled={state === "sending"}
                className="inline-flex items-center justify-center gap-3 rounded-[10px] bg-ink py-3.5 pl-[22px] pr-[18px] font-medium text-white transition-colors hover:bg-navy disabled:opacity-70"
              >
                {state === "sending" ? (
                  <>
                    Sending <Loader2 className="size-5 animate-spin" />
                  </>
                ) : (
                  <>
                    Send message <ArrowRight className="size-5 animate-nudge" />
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
