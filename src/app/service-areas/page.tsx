import type { Metadata } from "next";
import ServiceAreasContent from "@/components/service-areas/ServiceAreasContent";

export const metadata: Metadata = {
  title: "Service Areas | TrueShine Mobile Detailing",
  description:
    "TrueShine Mobile Detailing serves 50+ cities nationwide. Find professional mobile car detailing near you.",
};

export default function ServiceAreas() {
  return <ServiceAreasContent />;
}
