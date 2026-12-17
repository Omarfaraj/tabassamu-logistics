import type { Metadata } from "next";
import ContactView from "@/components/pages/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Tabassamu Logistics Ltd for a freight quote, or reach us directly on WhatsApp. Offices in Nairobi (HQ) and Mombasa.",
};

export default function ContactPage() {
  return <ContactView />;
}
