import type { Metadata } from "next";

import { ServiceCard } from "@/components/cards/ServiceCard";
import { Reveal } from "@/components/motion/Reveal";
import { AgencyButton } from "@/components/ui/AgencyButton";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps, services } from "@/data/site";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we shape"
        title="One partner."
        accent="Every critical signal."
        description="We bring strategy, design, and digital execution into one senior team so every part of your presence pulls in the same direction."
      />

      <section className="page-section" id="content">
        <SectionHeading
          number="01"
          label="Capabilities"
          title={<>Designed to make the <em>next move clearer.</em></>}
          description="Choose one focused engagement or connect the work around a single commercial goal."
        />
        <div className="service-card-grid">
          {services.map((service) => <ServiceCard service={service} key={service.number} />)}
        </div>
      </section>

      <section className="page-section page-section-tint">
        <SectionHeading
          number="02"
          label="Engagement model"
          title={<>A rhythm built for <em>real decisions.</em></>}
          description="No black-box handoffs. You see the work early, make choices with context, and keep momentum from start to launch."
        />
        <div className="process-grid">
          {processSteps.map((step) => (
            <Reveal className="process-card" key={step.number}>
              <span>{step.number}</span>
              <p>{step.timing}</p>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="compact-cta">
        <p>Not sure which engagement fits?</p>
        <h2>Start with the outcome you <em>need to move.</em></h2>
        <AgencyButton className="button button-lime" href="/contact">Start a project <span aria-hidden="true">↗</span></AgencyButton>
      </section>
    </>
  );
}
