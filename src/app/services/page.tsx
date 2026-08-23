import type { Metadata } from "next";
import ServicesPageClient from "./ServicesPageClient";

export const metadata: Metadata = {
  title: "Our Services | TrueShine Mobile Detailing",
  description:
    "Explore all professional mobile detailing services from TrueShine. Interior detailing, exterior wash, ceramic coating, paint correction, and more — delivered to your doorstep.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
