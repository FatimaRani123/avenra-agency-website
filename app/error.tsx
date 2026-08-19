"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error: _error, reset }: ErrorPageProps) {
  return (
    <section className="site-error-page site-runtime-error" data-error-digest={_error.digest ? "available" : undefined}>
      <div className="site-error-copy">
        <p className="eyebrow"><span /> Temporary interruption</p>
        <h1>That signal got <em>crossed.</em></h1>
        <p>Nothing has been submitted or deleted. Please retry; if the issue continues, return home and try again shortly.</p>
        <button className="button button-dark" onClick={() => reset()} type="button"><RotateCcw aria-hidden="true" /> Try again</button>
      </div>
      <AlertTriangle aria-hidden="true" className="site-error-icon" />
    </section>
  );
}
