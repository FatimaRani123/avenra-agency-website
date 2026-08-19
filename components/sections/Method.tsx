"use client";

import { motion, useReducedMotion } from "framer-motion";

import { Reveal } from "@/components/motion/Reveal";
import { processSteps } from "@/data/agency";

export function Method() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="method-section section-grid"
      id="method"
      aria-labelledby="method-heading"
    >
      <p className="section-label">
        How it works <span>03</span>
      </p>
      <div className="method-content">
        <Reveal className="method-top">
          <h2 id="method-heading">
            Built for <em>real momentum.</em>
          </h2>
          <p>
            Senior thinking, close collaboration, and a rhythm that keeps
            decisions moving.
          </p>
        </Reveal>
        <ol className="method-list">
          {processSteps.map((step, index) => (
            <motion.li
              key={step.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 13 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.45 }}
              transition={{
                duration: 0.38,
                delay: index * 0.08,
                ease: "easeOut",
              }}
            >
              <span>{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
              <b>{step.timing}</b>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
