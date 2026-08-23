import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ThemeProvider from "@/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import FloatingButtons from "@/components/ui/FloatingButtons";
import BackToTop from "@/components/ui/BackToTop";
import LoadingScreen from "@/components/ui/LoadingScreen";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TrueShine Mobile Detailing | Premium Mobile Car Detailing Services",
  description:
    "Experience luxury mobile car detailing at your doorstep. Interior & exterior detailing, ceramic coating, paint correction & more. Serving 50+ cities nationwide with showroom-quality results.",
  keywords: [
    "mobile car detailing",
    "car detailing near me",
    "ceramic coating",
    "paint correction",
    "interior detailing",
    "exterior detailing",
    "mobile auto detailing",
    "premium car detailing",
    "luxury car detailing",
  ],
  metadataBase: new URL("https://www.trueshinemobiledetailing.com"),
  openGraph: {
    title: "TrueShine Mobile Detailing | Premium Mobile Car Detailing Services",
    description:
      "Experience luxury mobile car detailing at your doorstep. Interior & exterior detailing, ceramic coating, paint correction & more.",
    url: "https://www.trueshinemobiledetailing.com",
    siteName: "TrueShine Mobile Detailing",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TrueShine Mobile Detailing | Premium Mobile Car Detailing",
    description:
      "Experience luxury mobile car detailing at your doorstep. Interior & exterior detailing, ceramic coating, paint correction & more.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body suppressHydrationWarning className={`${inter.variable} font-sans min-h-screen bg-[#050816] text-slate-200 antialiased`}>
        <ThemeProvider>
          <LoadingScreen />
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingButtons />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
