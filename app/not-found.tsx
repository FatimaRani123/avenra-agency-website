import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="site-error-page">
      <div className="site-error-orb" aria-hidden="true">
        <span />
        <i />
      </div>
      <div className="site-error-copy">
        <p className="eyebrow"><span /> 404 · Wrong turn</p>
        <h1>This page left <em>the room.</em></h1>
        <p>It may have moved, been unpublished, or never existed. The useful parts of Avenra are still close by.</p>
        <div className="site-error-actions">
          <Link className="button button-dark" href="/"><ArrowLeft aria-hidden="true" /> Back home</Link>
          <Link className="text-button" href="/contact">Start a project <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
