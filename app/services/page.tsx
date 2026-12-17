import type { Metadata } from "next";
import ServicesView from "@/components/pages/ServicesView";

export const metadata: Metadata = {
  title: "Services & Coverage",
  description:
    "Cross-border freight from Nairobi to Tanzania across multiple border crossings, Mombasa port support, and real-time shipment tracking, covering Tanzania nationwide.",
};

export default function ServicesPage() {
  return <ServicesView />;
}
