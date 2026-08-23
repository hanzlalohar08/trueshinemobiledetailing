"use client";

import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-8 right-8 z-50 hidden flex-col gap-4 md:flex">
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: [
            "0 0 12px rgba(212, 168, 67, 0.2)",
            "0 0 24px rgba(212, 168, 67, 0.4)",
            "0 0 12px rgba(212, 168, 67, 0.2)",
          ],
        }}
        transition={{
          boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <a
          href="tel:+18042089237"
          className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4A843]/30 bg-white/5 text-white shadow-lg backdrop-blur-xl transition-all hover:border-[#D4A843]/40 hover:bg-[#D4A843]/10 hover:shadow-[0_0_20px_rgba(212,168,67,0.3)]"
          aria-label="Call us"
        >
          <Phone className="h-6 w-6 text-[#D4A843]" />
        </a>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: [
            "0 0 12px rgba(212, 168, 67, 0.2)",
            "0 0 24px rgba(212, 168, 67, 0.4)",
            "0 0 12px rgba(212, 168, 67, 0.2)",
          ],
        }}
        transition={{
          boxShadow: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          },
        }}
      >
        <Link
          href="/contact"
          className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4A843]/30 bg-white/5 text-white shadow-lg backdrop-blur-xl transition-all hover:border-[#D4A843]/40 hover:bg-[#D4A843]/10 hover:shadow-[0_0_20px_rgba(212,168,67,0.3)]"
          aria-label="Get a quote"
        >
          <MessageCircle className="h-6 w-6 text-[#D4A843]" />
        </Link>
      </motion.div>
    </div>
  );
}
