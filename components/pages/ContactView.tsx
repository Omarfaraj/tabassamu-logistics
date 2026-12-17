"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { useLanguage } from "@/components/LanguageProvider";

export default function ContactView() {
  const { t } = useLanguage();

  return (
    <>
      <Nav />

      <main id="main-content">
        <section className="wrap" style={{ paddingTop: 76, paddingBottom: 48 }}>
          <span className="kicker">{t.contactPage.kicker}</span>
          <h1 style={{ fontWeight: 400, fontSize: "clamp(36px, 4.6vw, 52px)", lineHeight: 1.1, maxWidth: "20ch", margin: 0 }}>
            {t.contactPage.title}
          </h1>
          <p style={{ fontSize: 16, opacity: 0.82, marginTop: 16, maxWidth: "48ch" }}>
            {t.contactPage.subtitle}
          </p>
        </section>

        <section className="wrap grid-2-5-7" style={{ paddingTop: 8, paddingBottom: 72, alignItems: "start" }}>
          <div>
            <div style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: 14, textTransform: "uppercase", letterSpacing: "0.06em", opacity: 0.6, margin: "0 0 8px" }}>
                {t.contactPage.phone}
              </h2>
              <a href="tel:+254713916340" style={{ fontSize: 18, fontFamily: "var(--font-heading)" }}>
                +254 713 916 340
              </a>
            </div>
            <div style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: 14, textTransform: "uppercase", letterSpacing: "0.06em", opacity: 0.6, margin: "0 0 8px" }}>
                {t.contactPage.whatsapp}
              </h2>
              <a
                href="https://wa.me/254713916340"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 18, fontFamily: "var(--font-heading)" }}
              >
                +254 713 916 340
              </a>
            </div>
            <div style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: 14, textTransform: "uppercase", letterSpacing: "0.06em", opacity: 0.6, margin: "0 0 8px" }}>
                {t.contactPage.email}
              </h2>
              <a href="mailto:tabasamulogisticltd25@gmail.com" style={{ fontSize: 18, fontFamily: "var(--font-heading)" }}>
                tabasamulogisticltd25@gmail.com
              </a>
            </div>
            <div>
              <h2 style={{ fontSize: 14, textTransform: "uppercase", letterSpacing: "0.06em", opacity: 0.6, margin: "0 0 8px" }}>
                {t.contactPage.offices}
              </h2>
              <p style={{ fontSize: 15, margin: 0, lineHeight: 1.7 }}>
                {t.contactPage.nairobiOffice}
                <br />
                {t.contactPage.mombasaOffice}
              </p>
            </div>
          </div>

          <ContactForm />
        </section>
      </main>

      <Footer />
    </>
  );
}
