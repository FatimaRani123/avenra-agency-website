import { Plus } from "lucide-react";

import { faqs } from "@/data/agency";

export function Faq() {
  return (
    <section className="faq-section section-grid" aria-labelledby="faq-heading">
      <p className="section-label">
        Good to know <span>05</span>
      </p>
      <div className="faq-content">
        <h2 id="faq-heading">
          Questions, <em>answered.</em>
        </h2>
        {faqs.map((faq) => (
          <details key={faq.question}>
            <summary>
              {faq.question}
              <span aria-hidden="true">
                <Plus />
              </span>
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
