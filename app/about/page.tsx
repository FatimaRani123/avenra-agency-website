import type { Metadata } from "next";

import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { AgencyButton } from "@/components/ui/AgencyButton";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { values } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The studio"
        title="A small team for"
        accent="meaningful moves."
        description="Avenra is an independent growth studio for teams that need a clearer story, a stronger digital presence, and a partner who gets close to the work."
      />
      <section className="page-section" id="content">
        <SectionHeading
          number="01"
          label="Our point of view"
          title={<>Clarity is a <em>growth advantage.</em></>}
          description="When the market understands why you matter, every sales conversation, campaign, and product launch becomes easier to move forward."
        />
        <div className="manifesto-grid">
          <Reveal className="manifesto-lede">
            <p>We are built for ambitious teams who have outgrown a generic story, a piecemeal website, or an agency model with too much distance between the brief and the work.</p>
            <p>Our job is to reduce friction between what your company knows and what the market sees.</p>
          </Reveal>
          <div className="value-list">
            {values.map((value) => (
              <Reveal className="value-item" key={value.number}>
                <span>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="team-band">
        <div className="team-orb" aria-hidden="true"><i /><i /><i /></div>
        <div>
          <p className="eyebrow light"><span /> Independent by design</p>
          <h2>Senior people, close to <em>the real work.</em></h2>
          <p>Strategy, design, and development are connected from the first workshop to launch day.</p>
          <a href="/contact">Meet us through the work <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </section>
      <section className="compact-cta">
        <p>Good work begins with a useful first conversation.</p>
        <h2>Tell us where you&apos;re <em>trying to go.</em></h2>
        <AgencyButton className="button button-lime" href="/contact">Start a project <span aria-hidden="true">↗</span></AgencyButton>
      </section>
    </>
  );
}
