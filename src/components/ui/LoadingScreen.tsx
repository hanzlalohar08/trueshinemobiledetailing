"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(true);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("trueshine-loaded");
    if (alreadySeen) {
      setHasLoaded(false);
      return;
    }
    setIsVisible(true);

    const timer = setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem("trueshine-loaded", "true");
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  if (!hasLoaded) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#050816]"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-center"
          >
            <div className="relative h-[100px] w-[110px] mb-6">
              <Image
                src="/logo-cropped.png"
                alt="TrueShine Logo"
                fill
                sizes="110px"
                quality={100}
                className="object-contain"
                priority
              />
            </div>

            <h1 className="mb-2 bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-4xl font-bold tracking-wider text-transparent">
              TrueShine
            </h1>

            <p className="mb-10 text-xs tracking-[0.3em] text-slate-400">
              MOBILE DETAILING
            </p>

            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/5">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.8, ease: "easeInOut", delay: 0.2 }}
                className="h-full rounded-full bg-gradient-to-r from-[#D4A843] to-[#F5D68A]"
                style={{
                  boxShadow: "0 0 12px rgba(212, 168, 67, 0.5)",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
