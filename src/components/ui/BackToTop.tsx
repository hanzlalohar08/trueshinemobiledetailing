"use client";

import { ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollPosition } from "@/hooks/useScrollPosition";

export default function BackToTop() {
  const { scrollY: scrollPosition } = useScrollPosition();
  const isVisible = scrollPosition > 500;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          transition={{ duration: 0.25, ease: "easeOut" as const }}
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4A843]/20 bg-white/5 text-white shadow-lg backdrop-blur-xl transition-all hover:border-[#D4A843]/40 hover:bg-[#D4A843]/10 hover:shadow-[0_0_20px_rgba(212,168,67,0.25)]"
          aria-label="Back to top"
        >
          <ChevronUp className="h-5 w-5 text-[#D4A843]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
