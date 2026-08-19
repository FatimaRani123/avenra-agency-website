"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";

export function Work() {
  const prefersReducedMotion = useReducedMotion();
  const hoverMotion = prefersReducedMotion ? undefined : { y: -4 };

  return (
    <section id="work" aria-labelledby="work-heading">
      <div className="intro-section section-grid">
        <p className="section-label">
          Selected impact <span>01</span>
        </p>
        <Reveal className="intro-heading">
          <h2 id="work-heading">
            Ambition deserves more than a <em>beautiful website.</em>
          </h2>
          <p>
            We connect positioning, story, design, and performance so your next
            step makes a noticeable difference.
          </p>
        </Reveal>
      </div>

      <div className="case-grid" aria-label="Selected work">
        <motion.article
          className="case-card case-featured motion-case-card"
          whileHover={hoverMotion}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
        >
          <div
            className="case-visual visual-verde"
            aria-label="Verde project artwork"
          >
            <div className="verde-sun" />
            <div className="verde-arch arch-a" />
            <div className="verde-arch arch-b" />
            <span className="visual-word">VERDE</span>
            <span className="visual-sub">NATURE, REIMAGINED</span>
            <div className="visual-chip">B Corp Certified</div>
          </div>
          <div className="case-meta">
            <span>Climate technology</span>
            <span>Brand · Website</span>
          </div>
          <div className="case-title">
            <h3>Verde makes clean infrastructure feel inevitable.</h3>
            <a href="#contact" aria-label="Discuss a project like Verde">
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <p className="case-result">
            <strong>+67%</strong> qualified partner enquiries in 90 days
          </p>
        </motion.article>

        <motion.article
          className="case-card case-small motion-case-card"
          whileHover={hoverMotion}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
        >
          <div
            className="case-visual visual-pulse"
            aria-label="Pulse project artwork"
          >
            <div className="pulse-head">
              <span>PULSE/ONE</span>
              <b>LIVE</b>
            </div>
            <div className="pulse-lines" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="pulse-number">
              01<span>:</span>52
            </div>
            <div className="pulse-card">
              COMMUNITY
              <br />
              IS A GROWTH ENGINE
            </div>
          </div>
          <div className="case-meta">
            <span>Creator platform</span>
            <span>Identity · Campaign</span>
          </div>
          <div className="case-title">
            <h3>Pulse turned a network into a movement.</h3>
            <a href="#contact" aria-label="Discuss a project like Pulse">
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </motion.article>

        <motion.article
          className="case-card case-small motion-case-card"
          whileHover={hoverMotion}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
        >
          <div
            className="case-visual visual-arc"
            aria-label="Arc project artwork"
          >
            <div className="arc-top">
              <span>ARC</span>
              <b>FIELD NOTES / 24</b>
            </div>
            <div className="arc-globe" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
            <p>
              Systems
              <br />
              <em>for what&apos;s next.</em>
            </p>
          </div>
          <div className="case-meta">
            <span>Enterprise software</span>
            <span>Positioning · Digital</span>
          </div>
          <div className="case-title">
            <h3>Arc made a complex platform instantly legible.</h3>
            <a href="#contact" aria-label="Discuss a project like Arc">
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </motion.article>
      </div>

      <div className="view-work-row">
        <a className="text-button" href="#contact">
          Want results like these? <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
