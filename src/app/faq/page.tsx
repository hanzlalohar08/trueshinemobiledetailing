import type { Metadata } from "next";
import FaqPageContent from "./FaqPageContent";

export const metadata: Metadata = {
  title: "FAQ | TrueShine Mobile Detailing",
  description:
    "Find answers to frequently asked questions about TrueShine mobile car detailing services, pricing, booking, and more.",
};

export default function FaqPage() {
  return <FaqPageContent />;
}
