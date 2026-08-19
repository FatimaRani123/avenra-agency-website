import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { services } from "@/data/site";

export function HomeServices() {
  return (
    <section className="services-section" id="services" aria-labelledby="services-heading">
      <div className="services-header section-grid">
        <p className="section-label">What we shape <span>02</span></p>
        <Reveal className="intro-heading">
          <h2 id="services-heading">One partner.<br /><em>Every critical signal.</em></h2>
        </Reveal>
      </div>
      <div className="service-list">
        {services.map((service) => (
          <Link className="service-item" href="/services" key={service.number}>
            <span className="service-number">{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.copy}</p>
            <span className="service-label">{service.deliverables.join(" · ")}</span>
            <span className="service-arrow" aria-hidden="true"><ArrowUpRight /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
