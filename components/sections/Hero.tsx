import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { AgencyButton } from "@/components/ui/AgencyButton";

export function Hero() {
  return (
    <>
      <section className="hero section-grid" id="home">
        <Reveal className="hero-copy" delay={0.03}>
          <p className="eyebrow">
            <span /> Independent growth partners
          </p>
          <h1>
            Make your company <em>the obvious choice.</em>
          </h1>
          <p className="hero-lede">
            We build magnetic brands and digital experiences for teams with
            something meaningful to move forward.
          </p>
          <div className="hero-actions">
            <AgencyButton className="button button-dark" href="#contact">
              Let&apos;s build momentum <ArrowUpRight aria-hidden="true" />
            </AgencyButton>
            <a className="text-button" href="#work">
              Explore selected work <ArrowDown aria-hidden="true" />
            </a>
          </div>
          <div
            className="hero-proof"
            aria-label="Agency performance statistics"
          >
            <div>
              <strong>42</strong>
              <span>brands launched</span>
            </div>
            <div>
              <strong>2.8×</strong>
              <span>average pipeline lift</span>
            </div>
            <div className="avatar-stack" aria-label="Trusted by bold teams">
              <span>F</span>
              <span>M</span>
              <span>S</span>
              <span>+</span>
              <small>Trusted by bold teams</small>
            </div>
          </div>
        </Reveal>

        <Reveal className="hero-art-reveal" delay={0.14} y={28}>
          <div className="hero-art">
            <div className="art-grid" aria-hidden="true" />
            <div className="orb orb-lime" aria-hidden="true" />
            <div className="orb orb-blue" aria-hidden="true" />
            <div className="hero-dashboard">
              <div className="dashboard-head">
                <span className="tiny-brand" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>Momentum report</span>
                <b aria-hidden="true">•••</b>
              </div>
              <div className="dashboard-main">
                <p>Qualified demand</p>
                <div className="dashboard-value">
                  +184<span>%</span>
                </div>
                <div className="chart" aria-label="Illustrative growth chart">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <em aria-hidden="true">↗</em>
                </div>
              </div>
              <div className="dashboard-footer">
                <div>
                  <span className="status-dot" /> Strategy aligned
                </div>
                <div className="mini-avatars" aria-hidden="true">
                  <i>A</i>
                  <i>V</i>
                  <i>R</i>
                </div>
              </div>
            </div>
            <div className="floating-note note-one">
              <span aria-hidden="true">↗</span>Clarity creates velocity
            </div>
            <div className="floating-note note-two">
              <b>98</b>
              <small>
                design details
                <br />
                considered
              </small>
            </div>
            <div className="art-caption">
              <span>01 / 03</span>
              <b>Signal over noise</b>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="ticker" aria-label="Core capabilities">
        <div className="ticker-track">
          <span>Strategy</span>
          <i>✳</i>
          <span>Identity</span>
          <i>✳</i>
          <span>Digital</span>
          <i>✳</i>
          <span>Growth</span>
          <i>✳</i>
          <span>Strategy</span>
          <i>✳</i>
          <span>Identity</span>
          <i>✳</i>
          <span>Digital</span>
          <i>✳</i>
          <span>Growth</span>
          <i>✳</i>
        </div>
      </section>
    </>
  );
}
