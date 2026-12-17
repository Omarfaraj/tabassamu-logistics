"use client";

import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PhotoSlider from "@/components/PhotoSlider";
import { useLanguage } from "@/components/LanguageProvider";

const TRACKING_URL = process.env.NEXT_PUBLIC_TRACKING_URL || "";

export default function HomeView() {
  const { t, lang } = useLanguage();
  const whatsappTrackHref =
    lang === "sw"
      ? "https://wa.me/254713916340?text=Habari%20Tabassamu%20Logistics%2C%20ningependa%20kufuatilia%20mzigo%20wangu."
      : "https://wa.me/254713916340?text=Hello%20Tabassamu%20Logistics%2C%20I%27d%20like%20to%20track%20my%20shipment.";

  return (
    <>
      <Nav />

      <main id="main-content">
        <section className="wrap grid-2-7-5" style={{ paddingTop: 76, paddingBottom: 64, alignItems: "center" }}>
          <div>
            <span className="kicker" style={{ fontFeatureSettings: "'tnum' 1" }}>
              {t.hero.kicker}
            </span>
            <h1 style={{ fontWeight: 400, fontSize: "clamp(40px, 5.4vw, 60px)", lineHeight: 1.08 }}>
              {t.hero.title}
            </h1>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.65,
                maxWidth: "52ch",
                color: "color-mix(in srgb, var(--color-text) 82%, transparent)",
                marginTop: 24,
              }}
            >
              {t.hero.lead}
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 32 }}>
              <Link href="/contact" className="btn btn-primary">
                {t.hero.ctaPrimary}
              </Link>
              <Link href="/#track" className="btn btn-secondary">
                {t.hero.ctaSecondary}
              </Link>
            </div>
          </div>
          <PhotoSlider photos={[...t.hero.photos]} />
        </section>

        <div className="band-surface">
          <section className="wrap" style={{ paddingTop: 52, paddingBottom: 52 }}>
            <div className="grid-4">
              {t.stats.map((stat) => (
                <div key={stat.label}>
                  <p
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 400,
                      fontSize: "clamp(30px, 3vw, 42px)",
                      lineHeight: 1.2,
                      margin: 0,
                      fontFeatureSettings: "'tnum' 1",
                      color: "var(--color-accent-700)",
                    }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-muted" style={{ fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", marginTop: 8 }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="wrap grid-2-5-7" style={{ paddingTop: 64, paddingBottom: 64, alignItems: "start" }}>
          <div>
            <span className="kicker">{t.homeAbout.kicker}</span>
            <h2 style={{ fontSize: 30, margin: 0 }}>{t.homeAbout.title}</h2>
          </div>
          <div>
            <p className="prose-justify" style={{ fontSize: "15.5px", lineHeight: 1.8, color: "color-mix(in srgb, var(--color-text) 82%, transparent)" }}>
              {t.homeAbout.p1}
            </p>
            <p className="prose-justify" style={{ fontSize: "15.5px", lineHeight: 1.8, color: "color-mix(in srgb, var(--color-text) 82%, transparent)" }}>
              {t.homeAbout.p2}
            </p>
            <Link href="/about" className="btn btn-ghost">
              {t.homeAbout.cta}
            </Link>
          </div>
        </section>

        <hr className="hr" />

        <section className="wrap" style={{ paddingTop: 64, paddingBottom: 64 }}>
          <span className="kicker">{t.homeServices.kicker}</span>
          <h2 style={{ fontSize: 30, margin: "0 0 32px" }}>{t.homeServices.title}</h2>
          <div className="grid-3">
            {t.homeServices.items.map((service) => (
              <div className="card" key={service.title} style={{ padding: 24 }}>
                <span className="card-kicker">{service.kicker}</span>
                <h3 className="card-title" style={{ fontSize: 19 }}>{service.title}</h3>
                <p className="card-body" style={{ fontSize: 14 }}>{service.body}</p>
              </div>
            ))}
          </div>
          <Link href="/services" className="btn btn-ghost" style={{ marginTop: 28 }}>
            {t.homeServices.cta}
          </Link>
        </section>

        <hr className="hr" />

        <section className="wrap" style={{ paddingTop: 64, paddingBottom: 64 }}>
          <span className="kicker">{t.whyUs.kicker}</span>
          <div className="grid-2" style={{ marginTop: 20 }}>
            {t.whyUs.items.map((item) => (
              <div key={item.title}>
                <h3 style={{ fontSize: 18, margin: "0 0 6px" }}>{item.title}</h3>
                <p style={{ fontSize: "14.5px", lineHeight: 1.65, opacity: 0.82, margin: 0 }}>{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className="hr" />

        <section className="wrap" style={{ paddingTop: 64, paddingBottom: 64 }}>
          <span className="kicker" style={{ marginBottom: 24 }}>{t.testimonials.kicker}</span>
          <div className="testimonials-grid">
            {t.testimonials.items.map((item) => (
              <figure key={item.name}>
                <blockquote
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: 18,
                    lineHeight: 1.5,
                    margin: 0,
                    fontWeight: 400,
                  }}
                >
                  “{item.quote}”
                </blockquote>
                <figcaption style={{ fontSize: 13, opacity: 0.65, marginTop: 14 }}>— {item.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className="band-surface">
          <section id="track" className="wrap track-banner" style={{ paddingTop: 56, paddingBottom: 56 }}>
            <div>
              <h2 style={{ fontSize: 28, margin: "0 0 8px" }}>{t.track.title}</h2>
              <p style={{ fontSize: "15.5px", opacity: 0.82, margin: 0, maxWidth: "52ch" }}>
                {TRACKING_URL ? t.track.bodyWithUrl : t.track.bodyWhatsApp}
              </p>
            </div>
            <a
              href={TRACKING_URL || whatsappTrackHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ whiteSpace: "nowrap" }}
            >
              {TRACKING_URL ? t.track.ctaWithUrl : t.track.ctaWhatsApp}
            </a>
          </section>
        </div>

        <section className="wrap" style={{ paddingTop: 64, paddingBottom: 64, textAlign: "center" }}>
          <h2 style={{ fontSize: 32, margin: "0 0 12px" }}>{t.finalCta.title}</h2>
          <p style={{ fontSize: 16, opacity: 0.82, margin: "0 auto 28px", maxWidth: "48ch" }}>
            {t.finalCta.body}
          </p>
          <Link href="/contact" className="btn btn-primary">
            {t.finalCta.button}
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}
