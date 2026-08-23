"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CalendarCheck, MapPin, Wrench, Car } from "lucide-react";

const steps = [
  {
    icon: CalendarCheck,
    title: "Book Online",
    description: "Choose your service and pick a date that works",
  },
  {
    icon: MapPin,
    title: "We Come to You",
    description: "Our team arrives fully equipped at your location",
  },
  {
    icon: Wrench,
    title: "Expert Detailing",
    description: "Professionals transform your vehicle to perfection",
  },
  {
    icon: Car,
    title: "Enjoy Your Ride",
    description: "Drive away in showroom condition",
  },
];

const stepVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative bg-[#0B1120] py-24 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#D4A843] font-medium tracking-wide uppercase text-sm mb-4"
          >
            Our Process
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
          >
            How It <span className="text-[#D4A843]">Works</span>
          </motion.h2>
        </div>

        <div ref={ref} className="relative">
          <div className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-[#D4A843]/20 via-[#D4A843]/10 to-transparent" />

          <div className="space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  variants={stepVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  transition={{ delay: index * 0.15 }}
                  className="relative flex items-start gap-8 pl-0"
                >
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-14 h-14 rounded-full bg-[#D4A843]/10 border border-[#D4A843]/20 flex items-center justify-center">
                      <span className="text-[#D4A843] font-bold text-lg">
                        {index + 1}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] p-8 pt-6">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-12 h-12 rounded-xl bg-[#D4A843]/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-[#D4A843]" />
                      </div>
                      <h3 className="text-xl font-bold text-white">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-slate-400 leading-relaxed ml-16">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
