import type { Metadata } from "next";
import AboutView from "@/components/pages/AboutView";

export const metadata: Metadata = {
  title: "About",
  description:
    "Tabassamu Logistics Ltd is a Kenya-based freight and cargo transport company connecting Nairobi to Tanzania across multiple border crossings, since 2016.",
};

export default function AboutPage() {
  return <AboutView />;
}
