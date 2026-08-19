import Link from "next/link";

import { BrandMark } from "@/components/BrandMark";

export function Footer() {
  return (
    <footer className="footer">
      <Link className="brand footer-brand" href="/" aria-label="Avenra home">
        <BrandMark />
        <span>AVENRA</span>
      </Link>
      <p>Clarity, designed to move.</p>
      <div>
        <a href="https://www.linkedin.com" rel="noreferrer" target="_blank">
          LinkedIn
        </a>
        <a href="https://www.instagram.com" rel="noreferrer" target="_blank">
          Instagram
        </a>
        <Link href="/contact">Email</Link>
        <span>© 2026</span>
      </div>
    </footer>
  );
}
