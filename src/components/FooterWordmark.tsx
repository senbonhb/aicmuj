"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/** The giant "AIC MUJ" wordmark rises and spreads out as the footer scrolls in. */
export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);
  const letterSpacing = useTransform(scrollYProgress, [0, 1], ["-0.1em", "-0.06em"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 0.08]);

  return (
    <div ref={ref} aria-hidden className="select-none overflow-hidden">
      <motion.p
        style={reduce ? { opacity: 0.08 } : { y, letterSpacing, opacity }}
        className="whitespace-nowrap text-center text-[23vw] font-semibold leading-[0.85] tracking-[-0.06em] lg:text-[300px]"
      >
        AIC MUJ
      </motion.p>
    </div>
  );
}
