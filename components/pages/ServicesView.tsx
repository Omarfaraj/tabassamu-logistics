"use client";

import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CorridorMap from "@/components/CorridorMap";
import { useLanguage } from "@/components/LanguageProvider";

export default function ServicesView() {
  const { t } = useLanguage();

  return (
    <>
      <Nav />

      <main id="main-content">
        <section className="wrap" style={{ paddingTop: 76, paddingBottom: 48 }}>
          <span className="kicker">{t.servicesPage.kicker}</span>
          <h1 style={{ fontWeight: 400, fontSize: "clamp(36px, 4.6vw, 52px)", lineHeight: 1.1, maxWidth: "24ch", margin: 0 }}>
            {t.servicesPage.title}
          </h1>
        </section>

        <section className="wrap grid-3" style={{ paddingBottom: 64 }}>
          {t.servicesPage.items.map((service) => (
            <div className="card" key={service.title} style={{ padding: 26 }}>
              <span className="card-kicker">{service.kicker}</span>
              <h2 className="card-title" style={{ fontSize: 20 }}>{service.title}</h2>
              <p className="card-body">{service.body}</p>
            </div>
          ))}
        </section>

        <hr className="hr" />

        <section id="coverage" className="wrap grid-2-5-7" style={{ paddingTop: 64, paddingBottom: 64, alignItems: "start" }}>
          <div>
            <span className="kicker">{t.servicesPage.coverageKicker}</span>
            <h2 style={{ fontSize: 30, margin: 0 }}>{t.servicesPage.coverageTitle}</h2>
            <CorridorMap />
          </div>
          <div>
            {t.servicesPage.route.map((stop) => (
              <div className="route-row" key={stop.place}>
                <span className="route-num">{stop.num}</span>
                <div>
                  <strong style={{ fontSize: 16 }}>{stop.place}</strong>
                  <div className="text-muted" style={{ fontSize: 14, marginTop: 2 }}>{stop.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="band-surface">
          <section className="wrap" style={{ paddingTop: 60, paddingBottom: 60, textAlign: "center" }}>
            <h2 style={{ fontSize: 30, margin: "0 0 12px" }}>{t.finalCta.title}</h2>
            <p style={{ fontSize: 16, opacity: 0.82, margin: "0 auto 24px", maxWidth: "48ch" }}>
              {t.finalCta.body}
            </p>
            <Link href="/contact" className="btn btn-primary">
              {t.finalCta.button}
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
