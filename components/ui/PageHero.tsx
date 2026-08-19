import { ArrowDown } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  scrollLabel?: string;
};

export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  scrollLabel = "Explore below",
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <Reveal className="page-hero-copy">
        <p className="eyebrow">
          <span /> {eyebrow}
        </p>
        <h1>
          {title} <em>{accent}</em>
        </h1>
        <p>{description}</p>
        <a className="page-scroll" href="#content">
          {scrollLabel} <ArrowDown aria-hidden="true" />
        </a>
      </Reveal>
      <div className="page-hero-orbit" aria-hidden="true">
        <span />
        <i />
        <b>AV</b>
      </div>
    </section>
  );
}
