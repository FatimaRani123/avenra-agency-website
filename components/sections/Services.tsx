"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { services } from "@/data/agency";

export function Services() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="services-section"
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="services-header section-grid">
        <p className="section-label">
          What we shape <span>02</span>
        </p>
        <Reveal className="intro-heading">
          <h2 id="services-heading">
            One partner.
            <br />
            <em>Every critical signal.</em>
          </h2>
        </Reveal>
      </div>
      <div className="service-list">
        {services.map((service, index) => (
          <motion.article
            className="service-item"
            key={service.number}
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            whileInView={
              prefersReducedMotion ? undefined : { opacity: 1, x: 0 }
            }
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.42,
              delay: index * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="service-number">{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.copy}</p>
            <span className="service-label">{service.label}</span>
            <span className="service-arrow" aria-hidden="true">
              <ArrowUpRight />
            </span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
