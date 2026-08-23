import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ServicesOverview from "@/components/home/ServicesOverview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import BeforeAfterGallery from "@/components/home/BeforeAfterGallery";
import ProcessTimeline from "@/components/home/ProcessTimeline";
import CustomerReviews from "@/components/home/CustomerReviews";
import FAQSection from "@/components/home/FAQSection";
import ContactCTA from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "TrueShine Mobile Detailing | Premium Mobile Car Detailing Services",
  description:
    "Experience luxury mobile car detailing at your doorstep. Interior & exterior detailing, ceramic coating, paint correction & more. Serving 50+ cities nationwide with showroom-quality results.",
};

export default function HomePage() {
  return (
    <>
      <div id="home"><Hero /></div>
      <div id="services"><ServicesOverview /></div>
      <div id="why-us"><WhyChooseUs /></div>
      <div id="gallery-preview"><BeforeAfterGallery /></div>
      <div id="process"><ProcessTimeline /></div>
      <div id="reviews"><CustomerReviews /></div>
      <div id="faq"><FAQSection /></div>
      <ContactCTA />
    </>
  );
}
