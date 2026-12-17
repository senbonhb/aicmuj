"use client";

import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { submitToWeb3Forms } from "@/lib/web3forms";
import { Honeypot } from "./fields";

/** "Never miss an event" email signup, sent to the AIC inbox via Web3Forms. */
export function SubscribeForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const res = await submitToWeb3Forms(e.currentTarget, { subject: "New events newsletter signup" });
    if (res.ok) setState("done");
    else {
      setError(res.message);
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="flex flex-col items-start gap-3 rounded-[18px] bg-white/6 p-6">
        <span className="grid size-11 place-items-center rounded-xl bg-sky text-ink">
          <Check className="size-6" />
        </span>
        <p className="text-xl font-semibold">You are on the list.</p>
        <p className="text-white/72">We will email you when new events are announced.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 rounded-[18px] bg-white/6 p-6">
      <Honeypot />
      <label htmlFor="sub-email" className="text-sm font-medium text-white/80">
        Email address
      </label>
      <input
        id="sub-email"
        name="email"
        type="email"
        required
        placeholder="you@example.com"
        className="rounded-[10px] bg-white p-4 text-base text-ink outline-none placeholder:text-ink/40 focus:ring-2 focus:ring-sky"
      />
      <button
        type="submit"
        disabled={state === "sending"}
        className="flex items-center justify-center gap-3 rounded-[10px] bg-white py-3.5 font-medium text-ink transition-colors hover:bg-sky-soft disabled:opacity-70"
      >
        {state === "sending" ? <Loader2 className="size-5 animate-spin" /> : <>Subscribe <ArrowRight className="size-5 animate-nudge" /></>}
      </button>
      {state === "error" && (
        <p role="alert" className="text-sm text-mustard">
          {error}
        </p>
      )}
    </form>
  );
}
