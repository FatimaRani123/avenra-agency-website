import { Reveal } from "@/components/motion/Reveal";
import { processSteps } from "@/data/site";

export function HomeMethod() {
  return (
    <section className="method-section section-grid" id="method" aria-labelledby="method-heading">
      <p className="section-label">How it works <span>03</span></p>
      <div className="method-content">
        <Reveal className="method-top">
          <h2 id="method-heading">Built for <em>real momentum.</em></h2>
          <p>Senior thinking, close collaboration, and a rhythm that keeps decisions moving.</p>
        </Reveal>
        <ol className="method-list">
          {processSteps.map((step) => (
            <li key={step.number}>
              <span>{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.copy}</p></div>
              <b>{step.timing}</b>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
