"use client";

import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";

const bodyText = "color-mix(in srgb, var(--color-text) 85%, transparent)";

export default function AboutView() {
  const { t } = useLanguage();

  return (
    <>
      <Nav />

      <main id="main-content">
        <section className="wrap" style={{ paddingTop: 76, paddingBottom: 48 }}>
          <span className="kicker">{t.aboutPage.kicker}</span>
          <h1 style={{ fontWeight: 400, fontSize: "clamp(36px, 4.6vw, 52px)", lineHeight: 1.1, maxWidth: "22ch", margin: 0 }}>
            {t.aboutPage.title}
          </h1>
        </section>

        <section className="wrap grid-2-7-5" style={{ paddingTop: 8, paddingBottom: 64, alignItems: "start" }}>
          <div>
            <p className="prose-justify" style={{ fontSize: 16, lineHeight: 1.8, color: bodyText }}>
              {t.aboutPage.p1}
            </p>
            <p className="prose-justify" style={{ fontSize: 16, lineHeight: 1.8, color: bodyText }}>
              {t.aboutPage.p2}
            </p>
            <p className="prose-justify" style={{ fontSize: 16, lineHeight: 1.8, color: bodyText }}>
              {t.aboutPage.p3}
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: bodyText, marginBottom: 0 }}>
              {t.aboutPage.p4}
            </p>
          </div>
          <figure
            className="plate"
            style={{ width: "100%", position: "relative", aspectRatio: "4 / 5", overflow: "hidden" }}
          >
            <Image
              src="/photos/amin-yarban-cN_dT5LRHEM-unsplash.jpg"
              alt={t.aboutPage.photoAlt}
              fill
              sizes="(max-width: 860px) 100vw, 480px"
              style={{ objectFit: "cover" }}
            />
          </figure>
        </section>

        <hr className="hr" />

        <section className="wrap" style={{ paddingTop: 64, paddingBottom: 64 }}>
          <span className="kicker">{t.whyUs.aboutKicker}</span>
          <h2 style={{ fontSize: 30, margin: "0 0 32px" }}>{t.whyUs.aboutTitle}</h2>
          <div className="grid-2">
            {t.whyUs.items.map((item) => (
              <div key={item.title}>
                <h3 style={{ fontSize: 18, margin: "0 0 6px" }}>{item.title}</h3>
                <p style={{ fontSize: "14.5px", lineHeight: 1.65, opacity: 0.82, margin: 0 }}>{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="band-surface">
          <section className="wrap" style={{ paddingTop: 60, paddingBottom: 60, textAlign: "center" }}>
            <h2 style={{ fontSize: 30, margin: "0 0 12px" }}>{t.aboutPage.ctaTitle}</h2>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 20 }}>
              <Link href="/services" className="btn btn-secondary">
                {t.aboutPage.ctaServices}
              </Link>
              <Link href="/contact" className="btn btn-primary">
                {t.aboutPage.ctaQuote}
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
