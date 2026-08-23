"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="relative bg-[#0B1120] py-24 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4A843]/5 rounded-full blur-3xl" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4A843]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4A843]/5 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(212, 168, 67, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 168, 67, 0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#D4A843] font-medium tracking-wide uppercase text-sm mb-6"
        >
          Get Started Today
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
        >
          Ready to Experience the{" "}
          <span className="text-[#D4A843]">TrueShine</span> Difference?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto"
        >
          Book your appointment today and discover why thousands trust
          TrueShine.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mb-10"
        >
          <a
            href="tel:+18042089237"
            className="inline-flex items-center gap-3 text-2xl font-bold text-[#D4A843] hover:text-[#F5D68A] transition-colors duration-300"
          >
            <Phone className="w-6 h-6" />
            📞 (804) 208-9237
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/booking"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[#D4A843] text-[#050816] font-semibold text-lg hover:bg-[#B8922A] transition-all duration-300 shadow-lg shadow-[#D4A843]/25 hover:shadow-[#D4A843]/40"
          >
            Book Now
          </Link>
          <a
            href="tel:+18042089237"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white/[0.05] backdrop-blur-xl border border-white/[0.1] text-white font-semibold text-lg hover:bg-white/[0.1] hover:border-[#D4A843]/30 transition-all duration-300"
          >
            Call Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
