import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

type CaseStudy = {
  client: string;
  category: string;
  scope: string;
  title: string;
  result: string;
  metric: string;
  visual: "verde" | "pulse" | "arc";
};

export function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <article className={`case-card case-${caseStudy.visual}`}>
      <div className={`case-visual visual-${caseStudy.visual}`} aria-label={`${caseStudy.client} project visual`}>
        {caseStudy.visual === "verde" ? (
          <>
            <div className="verde-sun" />
            <div className="verde-arch arch-a" />
            <div className="verde-arch arch-b" />
            <span className="visual-word">VERDE</span>
            <span className="visual-sub">NATURE, REIMAGINED</span>
            <div className="visual-chip">B Corp Certified</div>
          </>
        ) : null}

        {caseStudy.visual === "pulse" ? (
          <>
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
          </>
        ) : null}

        {caseStudy.visual === "arc" ? (
          <>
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
          </>
        ) : null}
      </div>
      <div className="case-meta">
        <span>{caseStudy.category}</span>
        <span>{caseStudy.scope}</span>
      </div>
      <div className="case-title">
        <h3>{caseStudy.title}</h3>
        <Link href="/contact" aria-label={`Discuss a project like ${caseStudy.client}`}>
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <p className="case-result">
        <strong>{caseStudy.metric}</strong> {caseStudy.result.replace(`${caseStudy.metric} `, "")}
      </p>
    </article>
  );
}
