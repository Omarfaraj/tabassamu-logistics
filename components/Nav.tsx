"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageToggle, useLanguage } from "@/components/LanguageProvider";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/services#coverage", label: t.nav.coverage },
    { href: "/#track", label: t.nav.track },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>
      <nav className="nav" aria-label="Primary">
        <Link href="/" className="nav-brand">
          <Image
            src="/brand/logo-mark.png"
            alt=""
            width={30}
            height={30}
            style={{ height: 30, width: "auto" }}
          />
          Tabassamu Logistics
        </Link>

        <div className="nav-links">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <LanguageToggle />
          <Link href="/contact" className="btn btn-primary">
            {t.nav.cta}
          </Link>
        </div>

        <div className="nav-mobile">
          <div className="nav-mobile-actions">
            <LanguageToggle />
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav-panel"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setOpen((prev) => !prev)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>

          {open && (
            <div id="mobile-nav-panel" className="nav-drawer">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="btn btn-primary btn-block"
                style={{ marginTop: 8 }}
                onClick={() => setOpen(false)}
              >
                {t.nav.cta}
              </Link>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
