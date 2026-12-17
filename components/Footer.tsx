"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="wrap row" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <div>
          <div className="nav-brand" style={{ marginBottom: 6 }}>
            <Image src="/brand/logo-mark.png" alt="" width={26} height={26} style={{ height: 26, width: "auto" }} />
            Tabassamu Logistics
          </div>
          <div className="text-muted" style={{ fontSize: 13 }}>
            {t.footer.tagline}
          </div>
        </div>
        <div className="links">
          <Link href="/">{t.nav.home}</Link>
          <Link href="/about">{t.nav.about}</Link>
          <Link href="/services">{t.nav.services}</Link>
          <Link href="/services#coverage">{t.nav.coverage}</Link>
          <Link href="/#track">{t.nav.track}</Link>
          <Link href="/contact">{t.nav.contact}</Link>
        </div>
      </div>
      <hr className="hr" style={{ margin: "24px auto" }} />
      <div
        className="wrap fine-print"
        style={{ paddingLeft: 0, paddingRight: 0, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}
      >
        <span>© Tabassamu Logistics Ltd — {new Date().getFullYear()}</span>
        <a href="/downloads/Tabassamu-Logistics-Company-Profile.pptx" download>
          {t.footer.profile}
        </a>
      </div>
    </footer>
  );
}
