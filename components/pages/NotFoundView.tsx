"use client";

import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";

export default function NotFoundView() {
  const { t } = useLanguage();

  return (
    <>
      <Nav />
      <main id="main-content" className="wrap" style={{ paddingTop: 96, paddingBottom: 96, textAlign: "center" }}>
        <span className="kicker">404</span>
        <h1 style={{ fontWeight: 400, fontSize: "clamp(36px, 4.6vw, 52px)", margin: "0 0 16px" }}>
          {t.notFound.title}
        </h1>
        <p className="text-muted" style={{ maxWidth: "44ch", margin: "0 auto 28px" }}>
          {t.notFound.body}
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-primary">
            {t.notFound.home}
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            {t.notFound.quote}
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
