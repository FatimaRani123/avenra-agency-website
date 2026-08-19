import type { Metadata } from "next";

import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { AgencyButton } from "@/components/ui/AgencyButton";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { caseStudies } from "@/data/site";

export const metadata: Metadata = { title: "Selected Work" };

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title="The proof is in"
        accent="what moves next."
        description="A selection of brand, digital, and growth systems built to make good companies easier to choose."
      />
      <section className="page-section" id="content">
        <SectionHeading
          number="01"
          label="Featured impact"
          title={<>Work with a <em>commercial point of view.</em></>}
          description="Every project starts with a business question and ends with a clearer way forward."
        />
        <div className="work-grid">
          {caseStudies.map((caseStudy) => <CaseStudyCard caseStudy={caseStudy} key={caseStudy.slug} />)}
        </div>
      </section>
      <section className="impact-band" aria-label="Avenra outcomes">
        <div><strong>42</strong><span>brands and launches shaped</span></div>
        <div><strong>2.8×</strong><span>average pipeline lift</span></div>
        <div><strong>90</strong><span>days to a clearer demand signal</span></div>
      </section>
      <section className="compact-cta">
        <p>Your next case study starts with a conversation.</p>
        <h2>Bring us the harder <em>question.</em></h2>
        <AgencyButton className="button button-lime" href="/contact">Discuss your project <span aria-hidden="true">↗</span></AgencyButton>
      </section>
    </>
  );
}
