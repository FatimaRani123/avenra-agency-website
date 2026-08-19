import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { getPublishedPosts } from "@/lib/posts";

const dateFormatter = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" });

export async function HomeInsights() {
  const posts = (await getPublishedPosts()).slice(0, 3);

  return (
    <section className="insights-section section-grid" id="insights" aria-labelledby="insights-heading">
      <p className="section-label">From the studio <span>04</span></p>
      <div className="insights-content">
        <Reveal className="intro-heading"><h2 id="insights-heading">A few useful <em>points of view.</em></h2></Reveal>
        {posts.length > 0 ? (
          <div className="insight-list">
            {posts.map((post) => (
              <Link href={`/blog/${post.slug}`} key={post.id}>
                <span>{post.category}</span><h3>{post.title}</h3><b>{post.publishedAt ? dateFormatter.format(post.publishedAt) : "New"}</b><i aria-hidden="true"><ArrowUpRight /></i>
              </Link>
            ))}
          </div>
        ) : (
          <div className="home-insights-empty">
            <p>New notes on brand and digital experience are being shaped now.</p>
            <Link href="/blog">Visit the studio journal <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        )}
      </div>
    </section>
  );
}
