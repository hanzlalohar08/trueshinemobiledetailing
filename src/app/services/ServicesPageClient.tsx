"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Car,
  Sparkles,
  CarFront,
  Shield,
  Wand2,
  Cog,
  Lightbulb,
  PawPrint,
  Wind,
  Building2,
  Clock,
  Check,
  ArrowRight,
  ChevronDown,
  Phone,
} from "lucide-react";
import { services } from "@/lib/data/services";
import SectionHeading from "@/components/ui/SectionHeading";
import { formatPrice } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  car: Car,
  sparkles: Sparkles,
  "car-front": CarFront,
  shield: Shield,
  wand: Wand2,
  cog: Cog,
  lightbulb: Lightbulb,
  paw: PawPrint,
  wind: Wind,
  building: Building2,
};

const packages = [
  {
    name: "Essential",
    price: 159,
    description: "Interior Detailing",
    popular: false,
    features: [
      "Full Interior Clean",
      "Vacuum & Steam Clean",
      "Dashboard & Console Detail",
      "Window Cleaning (Interior)",
      "Air Freshener",
    ],
  },
  {
    name: "Complete",
    price: 199,
    description: "Full Interior & Exterior",
    popular: true,
    features: [
      "Everything in Essential",
      "Full Exterior Wash & Dry",
      "Clay Bar Treatment",
      "Wax & Sealant Application",
      "Tire & Wheel Detailing",
      "Engine Bay Cleaning",
      "Interior Protection Coating",
    ],
  },
  {
    name: "Premium",
    price: 499,
    description: "Full Detail + Ceramic",
    popular: false,
    features: [
      "Everything in Complete",
      "Paint Correction (1-Step)",
      "Ceramic Coating Application",
      "Headlight Restoration",
      "Leather Conditioning",
      "Fabric Protection Treatment",
      "Trim Restoration",
      "Door Jambs & Panel Detail",
    ],
  },
];

export default function ServicesPageClient() {
  const [expandedCards, setExpandedCards] = useState<Record<number, boolean>>({});
  const [expandedPackages, setExpandedPackages] = useState(false);

  const toggleCard = (index: number) => {
    setExpandedCards((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  return (
    <main className="min-h-screen bg-[#050816]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0B1120] py-32">
        <div className="absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4A843]/5 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#D4A843]">
              What We Offer
            </p>
            <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              Our{" "}
              <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
                Premium Services
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
              From quick washes to full ceramic coating packages, every service is
              performed by trained professionals at your location with
              hospital-grade equipment and eco-safe products.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="All Services"
            subtitle="Choose from our comprehensive menu of professional detailing services"
          />
          <motion.div
            className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] || Sparkles;
              const isExpanded = expandedCards[index] || false;
              const displayFeatures = isExpanded
                ? service.features
                : service.features.slice(0, 3);

              return (
                <motion.div
                  key={service.id}
                  variants={fadeInUp}
                  className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.03] p-8 backdrop-blur-xl transition-all duration-500 hover:border-[#D4A843]/20 hover:shadow-[0_0_40px_rgba(212,168,67,0.06)]"
                >
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4A843]/10">
                      <Icon className="h-7 w-7 text-[#D4A843]" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  <p className="mt-3 text-slate-400">{service.description}</p>

                  <div className="mt-6 space-y-3">
                    {displayFeatures.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <Check className="h-4 w-4 shrink-0 text-[#D4A843]" />
                        <span className="text-sm text-slate-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {service.features.length > 3 && (
                    <button
                      onClick={() => toggleCard(index)}
                      className="mt-4 flex items-center gap-1 text-sm text-[#D4A843] transition-colors hover:text-[#F5D68A]"
                    >
                      {isExpanded ? "Show less" : `+${service.features.length - 3} more`}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </button>
                  )}

                  <div className="mt-8 flex items-end justify-between border-t border-white/[0.06] pt-6">
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <Clock className="h-4 w-4" />
                      {service.estimatedTime}
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
                        {formatPrice(service.startingPrice)}
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4A843]/10 px-6 py-3 text-sm font-semibold text-[#D4A843] transition-all duration-300 hover:bg-[#D4A843]/20 hover:shadow-[0_0_20px_rgba(212,168,67,0.15)]"
                  >
                    Book This Service
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#050816] via-[#0B1120] to-[#050816] py-24">
        <div className="absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#D4A843]/5 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Detailing Packages"
            subtitle="Bundle and save with our curated packages designed for every budget"
          />

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative rounded-2xl border p-8 backdrop-blur-xl transition-all duration-500 ${
                  pkg.popular
                    ? "border-[#D4A843]/30 bg-white/[0.05] shadow-[0_0_40px_rgba(212,168,67,0.1)]"
                    : "border-white/[0.06] bg-white/[0.03] hover:border-white/[0.12]"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#D4A843] px-4 py-1 text-xs font-bold text-white shadow-[0_0_20px_rgba(212,168,67,0.4)]">
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-bold text-white">{pkg.name}</h3>
                <p className="mt-2 text-slate-400">{pkg.description}</p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-sm text-slate-400">Starting at</span>
                </div>
                <p className="text-5xl font-bold bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
                  ${pkg.price}
                </p>

                <div className="mt-8 space-y-4">
                  {pkg.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A843]" />
                      <span className="text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold transition-all duration-300 ${
                    pkg.popular
                      ? "bg-[#D4A843] text-white shadow-[0_0_20px_rgba(212,168,67,0.3)] hover:shadow-[0_0_30px_rgba(212,168,67,0.5)]"
                      : "bg-white/[0.06] text-white hover:bg-white/[0.1]"
                  }`}
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/[0.06] bg-white/[0.03] p-12 backdrop-blur-xl sm:p-16"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Not Sure What You Need?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-400">
              Our detailing experts will assess your vehicle and recommend the
              perfect service package. Call us for a free consultation.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="tel:+18042089237"
                className="flex items-center gap-2 rounded-xl bg-[#D4A843] px-8 py-4 text-sm font-semibold text-white shadow-[0_0_20px_rgba(212,168,67,0.3)] transition-all hover:shadow-[0_0_30px_rgba(212,168,67,0.5)]"
              >
                <Phone className="h-4 w-4" />
                📞 (804) 208-9237
              </Link>
              <Link
                href="/contact"
                className="flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.05] px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/[0.1]"
              >
                Send a Message
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
