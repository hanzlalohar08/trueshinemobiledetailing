"use client";

import { useRef } from "react";
import Link from "next/link";
import { useInView } from "framer-motion";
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
} from "lucide-react";
import { services } from "@/lib/data/services";
import { formatPrice } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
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
};

export default function ServicesOverview() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const topServices = services.slice(0, 6);

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="Our Premium Services"
        subtitle="Professional mobile detailing tailored to your vehicle's needs"
      />

      <div
        ref={ref}
        className="mx-auto max-w-7xl mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        {topServices.map((service, index) => {
          const Icon = iconMap[service.icon] || Car;

          return (
            <Link
              key={service.id}
              href="/services"
              style={{
                opacity: isInView ? 1 : 0,
                transform: isInView
                  ? "translateY(0)"
                  : "translateY(30px)",
                transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`,
              }}
              className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#D4A843]/40 hover:bg-white/10 hover:shadow-[0_0_40px_rgba(212,168,67,0.1)]"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#D4A843]/0 to-[#D4A843]/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative z-10">
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4A843]/10 text-[#D4A843] transition-colors duration-300 group-hover:bg-[#D4A843]/20">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mb-2 text-xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mb-4 text-sm leading-relaxed text-gray-400">
                  {service.shortDescription}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-[#D4A843]">
                    Starting at {formatPrice(service.startingPrice)}
                  </span>

                  <span className="text-sm font-medium text-gray-400 transition-colors duration-300 group-hover:text-[#D4A843]">
                    Learn More →
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
