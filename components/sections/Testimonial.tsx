import { Reveal } from "@/components/motion/Reveal";

export function Testimonial() {
  return (
    <section className="quote-section" aria-label="Client testimonial">
      <div className="quote-mark" aria-hidden="true">
        “
      </div>
      <Reveal>
        <blockquote>
          They didn&apos;t just give us a new website. They gave the whole
          company a clearer way to talk about where we&apos;re going.
        </blockquote>
        <div className="quote-by">
          <span className="quote-avatar">TS</span>
          <p>
            <strong>Talia Shah</strong>
            <br />
            Co-founder, Verde
          </p>
        </div>
      </Reveal>
      <div className="quote-shape" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
    </section>
  );
}
