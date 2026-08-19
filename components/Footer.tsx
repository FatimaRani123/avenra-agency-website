import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="footer">
      <a
        className="brand footer-brand"
        href="#home"
        aria-label="Back to the top"
      >
        <BrandMark />
        <span>AVENRA</span>
      </a>
      <p>Clarity, designed to move.</p>
      <div>
        <a href="#contact">LinkedIn</a>
        <a href="#contact">Instagram</a>
        <a href="mailto:hello@avenra.studio">Email</a>
        <a href="#home">© 2026</a>
      </div>
    </footer>
  );
}
