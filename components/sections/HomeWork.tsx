import Link from "next/link";

import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { Reveal } from "@/components/motion/Reveal";
import { caseStudies } from "@/data/site";

export function HomeWork() {
  return (
    <section id="work" aria-labelledby="work-heading">
      <div className="intro-section section-grid">
        <p className="section-label">Selected impact <span>01</span></p>
        <Reveal className="intro-heading">
          <h2 id="work-heading">Ambition deserves more than a <em>beautiful website.</em></h2>
          <p>We connect positioning, story, design, and performance so your next step makes a noticeable difference.</p>
        </Reveal>
      </div>
      <div className="case-grid case-grid-home">
        {caseStudies.map((caseStudy) => <CaseStudyCard caseStudy={caseStudy} key={caseStudy.slug} />)}
      </div>
      <div className="view-work-row">
        <Link className="text-button" href="/work">See all selected work <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
