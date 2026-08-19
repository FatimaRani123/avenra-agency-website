import type { Metadata } from "next";

import { PostForm } from "@/components/dashboard/PostForm";

export const metadata: Metadata = {
  title: "New article",
  robots: { index: false, follow: false },
};

export default function NewArticlePage() {
  return (
    <div className="dashboard-content content-editor-page">
      <header className="dashboard-header content-editor-header">
        <div>
          <p className="section-eyebrow">NEW ARTICLE</p>
          <h1>Give a useful idea its own stage.</h1>
          <p>Write the clearest version first. You can refine, draft, and publish from the same editor.</p>
        </div>
      </header>
      <section className="dashboard-panel content-form-panel"><PostForm /></section>
    </div>
  );
}
