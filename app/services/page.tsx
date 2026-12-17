import Link from "next/link";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CorridorMap from "@/components/CorridorMap";

export const metadata: Metadata = {
  title: "Services & Coverage",
  description:
    "Cross-border freight from Nairobi to Tanzania across multiple border crossings, Mombasa port support, and real-time shipment tracking, covering Tanzania nationwide.",
};

const SERVICES = [
  {
    kicker: "Core route",
    title: "Cross-Border Freight — Nairobi to Tanzania",
    body: "We move cargo across the Kenya–Tanzania border through multiple crossing points — among them Taveta–Holili, Namanga, Horohoro/Lunga Lunga, and Isebania/Sirari — so your shipment isn't tied to a single route. If one crossing is congested or slow, we route around it.",
  },
  {
    kicker: "Coastal support",
    title: "Mombasa Support",
    body: "With a presence in Mombasa, we're positioned to support cargo connected to the port — whether that's import/export goods moving inland or onward to Tanzania.",
  },
  {
    kicker: "Visibility",
    title: "Real-Time Shipment Tracking",
    body: "Every shipment can be tracked from pickup to delivery, so you always know where your cargo is.",
  },
];

const ROUTE = [
  { num: "01", place: "Nairobi", detail: "Head Office / Origin Point" },
  {
    num: "02",
    place: "Kenya–Tanzania Border",
    detail: "Multiple crossing points, including Taveta–Holili, Namanga, Horohoro/Lunga Lunga, and Isebania/Sirari",
  },
  { num: "03", place: "Tanzania", detail: "Nationwide, wherever your cargo needs to go" },
  { num: "—", place: "Mombasa", detail: "Connected office" },
];

export default function ServicesPage() {
  return (
    <>
      <Nav />

      <main id="main-content">
      <section className="wrap" style={{ paddingTop: 76, paddingBottom: 48 }}>
        <span className="kicker">What we do</span>
        <h1 style={{ fontWeight: 400, fontSize: "clamp(36px, 4.6vw, 52px)", lineHeight: 1.1, maxWidth: "24ch", margin: 0 }}>
          Freight, handled end to end
        </h1>
      </section>

      <section className="wrap grid-3" style={{ paddingBottom: 64 }}>
        {SERVICES.map((service) => (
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
          <span className="kicker">Our coverage</span>
          <h2 style={{ fontSize: 30, margin: 0 }}>Nairobi to Tanzania, across multiple crossings</h2>
          <CorridorMap />
        </div>
        <div>
          {ROUTE.map((stop) => (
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
        <h2 style={{ fontSize: 30, margin: "0 0 12px" }}>Ready to Move Your Cargo?</h2>
        <p style={{ fontSize: 16, opacity: 0.82, margin: "0 auto 24px", maxWidth: "48ch" }}>
          Get in touch for a quote, or reach us directly on WhatsApp.
        </p>
        <Link href="/contact" className="btn btn-primary">
          Get a Quote
        </Link>
      </section>
      </div>
      </main>

      <Footer />
    </>
  );
}
