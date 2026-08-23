"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  MapPin,
  Sparkles,
  Award,
  ShieldCheck,
  Leaf,
  Clock,
} from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Mobile Convenience",
    description: "We come to your home, office, or anywhere",
  },
  {
    icon: Sparkles,
    title: "Premium Products",
    description: "Only the finest eco-friendly detailing products",
  },
  {
    icon: Award,
    title: "Certified Experts",
    description: "Professionally trained and certified team",
  },
  {
    icon: ShieldCheck,
    title: "Satisfaction Guaranteed",
    description: "100% happiness promise on every job",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Biodegradable, safe products for your car and planet",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Book any day that works for your schedule",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative bg-[#050816] py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#D4A843] font-medium tracking-wide uppercase text-sm mb-4"
          >
            Why Choose Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
          >
            Why Choose <span className="text-[#D4A843]">TrueShine</span>
          </motion.h2>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                whileHover={{ y: -5 }}
                className="group relative rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] p-8 transition-all duration-300 hover:bg-white/[0.06] hover:border-[#D4A843]/20"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#D4A843]/0 to-[#D4A843]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#D4A843]/10">
                    <Icon className="w-7 h-7 text-[#D4A843]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
