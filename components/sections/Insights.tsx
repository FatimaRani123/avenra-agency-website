"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { insights } from "@/data/agency";

export function Insights() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="insights-section section-grid"
      id="insights"
      aria-labelledby="insights-heading"
    >
      <p className="section-label">
        From the studio <span>04</span>
      </p>
      <div className="insights-content">
        <Reveal className="intro-heading">
          <h2 id="insights-heading">
            A few useful <em>points of view.</em>
          </h2>
        </Reveal>
        <div className="insight-list">
          {insights.map((insight, index) => (
            <motion.a
              href="#contact"
              key={insight.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.38, delay: index * 0.07 }}
            >
              <span>{insight.type}</span>
              <h3>{insight.title}</h3>
              <b>{insight.date}</b>
              <i aria-hidden="true">
                <ArrowUpRight />
              </i>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
