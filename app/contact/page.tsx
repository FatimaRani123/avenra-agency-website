import type { Metadata } from "next";

import { ArrowUpRight, Clock3, Mail, MapPin } from "lucide-react";

import { ProjectBriefForm } from "@/components/forms/ProjectBriefForm";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = { title: "Start a Project" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="A good first conversation"
        title="Ready to make a"
        accent="clearer move?"
        description="Tell us what needs to change, what is getting in the way, and where you want to go next."
        scrollLabel="Share your brief"
      />
      <section className="contact-page" id="content">
        <aside className="contact-sidebar">
          <p className="section-label">Project brief <span>01</span></p>
          <h2>Bring us the <em>useful details.</em></h2>
          <p>A focused note is enough. We&apos;ll return with the right next questions, not a generic sales reply.</p>
          <ul>
            <li><Mail aria-hidden="true" /><a href="mailto:hello@avenra.studio">hello@avenra.studio</a></li>
            <li><Clock3 aria-hidden="true" />Reply within two working days</li>
            <li><MapPin aria-hidden="true" />Working globally, independently</li>
          </ul>
          <a className="quiet-link" href="mailto:hello@avenra.studio">Prefer email? Send a note <ArrowUpRight aria-hidden="true" /></a>
        </aside>
        <div className="form-panel"><ProjectBriefForm /></div>
      </section>
    </>
  );
}
