"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { BrandMark } from "@/components/BrandMark";
import { AgencyButton } from "@/components/ui/AgencyButton";
import { navItems } from "@/data/site";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const closeMenu = () => setIsMenuOpen(false);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("hashchange", closeMenu);
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("hashchange", closeMenu);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <>
      <header className="topbar">
        <Link className="brand" href="/" aria-label="Avenra home">
          <BrandMark />
          <span>AVENRA</span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              className={pathname === item.href ? "is-active" : ""}
              key={item.href}
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <AgencyButton className="nav-cta desktop-cta" href="/contact">
          Start a project <ArrowUpRight aria-hidden="true" />
        </AgencyButton>

        <button
          className="menu-button"
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </header>

      <div
        className={`mobile-nav ${isMenuOpen ? "is-open" : ""}`}
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
      >
        <nav aria-label="Mobile navigation">
          {navItems.map((item, index) => (
            <Link key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)}>
              <span>0{index + 1}</span>
              {item.label}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
          <Link className="mobile-project" href="/contact" onClick={() => setIsMenuOpen(false)}>
            Start a project <ArrowUpRight aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </>
  );
}
