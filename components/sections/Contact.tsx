import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { AgencyButton } from "@/components/ui/AgencyButton";

export function Contact() {
  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="contact-glow" aria-hidden="true" />
      <Reveal>
        <p className="eyebrow light">
          <span /> A good first conversation
        </p>
        <h2 id="contact-heading">
          Ready to make a
          <br />
          <em>clearer move?</em>
        </h2>
        <p className="contact-copy">
          Tell us what needs to move. The project brief form and backend
          connection will be added in our next development phases.
        </p>
        <div className="contact-actions">
          <AgencyButton
            className="button button-lime"
            href="mailto:hello@avenra.studio?subject=New%20project%20enquiry"
          >
            Start a conversation <ArrowUpRight aria-hidden="true" />
          </AgencyButton>
          <a className="contact-email" href="mailto:hello@avenra.studio">
            hello@avenra.studio
          </a>
        </div>
        <p className="contact-note">
          Typical reply time: within two working days.
        </p>
      </Reveal>
    </section>
  );
}
