"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { CalendarCheck, MessageSquare, Phone, ChevronDown } from "lucide-react";

function useCounter(end: number, duration = 2000, trigger = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let startTime: number;
    let frame: number;

    const animate = (now: number) => {
      if (!startTime) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [trigger, end, duration]);

  return count;
}

function StatItem({
  value,
  suffix = "",
  label,
  delay,
}: {
  value: number;
  suffix?: string;
  label: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const count = useCounter(value, 2200, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" as const }}
      className="text-center"
    >
      <span className="block text-3xl font-bold text-white md:text-4xl">
        {count.toLocaleString()}
        {suffix}
      </span>
      <span className="mt-1 block text-sm text-gray-400">{label}</span>
    </motion.div>
  );
}

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.18 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const particles = [
  { id: 0, left: "5%", top: "12%", size: 2.1, duration: 8.3, delay: 1.2 },
  { id: 1, left: "18%", top: "74%", size: 1.4, duration: 11.7, delay: 4.6 },
  { id: 2, left: "27%", top: "33%", size: 3.2, duration: 7.1, delay: 0.9 },
  { id: 3, left: "42%", top: "88%", size: 1.8, duration: 9.5, delay: 3.3 },
  { id: 4, left: "55%", top: "8%", size: 2.6, duration: 10.2, delay: 5.1 },
  { id: 5, left: "63%", top: "45%", size: 1.1, duration: 11.9, delay: 2.7 },
  { id: 6, left: "78%", top: "22%", size: 2.9, duration: 8.7, delay: 0.4 },
  { id: 7, left: "89%", top: "67%", size: 1.6, duration: 10.8, delay: 5.8 },
  { id: 8, left: "12%", top: "55%", size: 3.5, duration: 7.4, delay: 1.8 },
  { id: 9, left: "34%", top: "16%", size: 1.3, duration: 9.9, delay: 4.1 },
  { id: 10, left: "48%", top: "72%", size: 2.4, duration: 11.3, delay: 0.6 },
  { id: 11, left: "71%", top: "39%", size: 1.9, duration: 8.1, delay: 3.9 },
  { id: 12, left: "83%", top: "81%", size: 2.7, duration: 10.6, delay: 2.2 },
  { id: 13, left: "9%", top: "91%", size: 1.5, duration: 9.2, delay: 5.4 },
  { id: 14, left: "38%", top: "5%", size: 3.1, duration: 7.8, delay: 1.5 },
  { id: 15, left: "56%", top: "58%", size: 2.2, duration: 11.1, delay: 4.8 },
  { id: 16, left: "67%", top: "14%", size: 1.7, duration: 8.9, delay: 0.2 },
  { id: 17, left: "92%", top: "48%", size: 2.8, duration: 10.4, delay: 3.6 },
  { id: 18, left: "22%", top: "84%", size: 1.2, duration: 9.7, delay: 5.9 },
  { id: 19, left: "75%", top: "62%", size: 3.4, duration: 7.6, delay: 2.4 },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-red-900/20"
    >
      {/* Radial glow overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(212,168,67,0.15),transparent)]" />

      {/* Grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Floating particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-[#D4A843]/30"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animation: `particle-float ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-24 pb-32 text-center sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="text-5xl font-extrabold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl"
          >
            Professional{" "}
            <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
              Mobile Car Detailing
            </span>{" "}
            at Your{" "}
            <span className="bg-gradient-to-r from-[#F5D68A] to-white bg-clip-text text-transparent">
              Doorstep
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-lg text-gray-300 md:text-xl"
          >
            We bring the showroom to you. Premium car detailing services at your
            home, office, or anywhere in the USA.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
          >
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D4A843] px-8 py-4 text-base font-semibold text-[#050816] shadow-lg shadow-[#D4A843]/25 transition-colors hover:bg-[#B8922A]"
              >
                <CalendarCheck className="h-5 w-5" />
                Book Now
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10"
              >
                <MessageSquare className="h-5 w-5" />
                Get Free Quote
              </Link>
            </motion.div>
          </motion.div>

          {/* Phone + Call Now */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col items-center gap-3"
          >
            <a
              href="tel:+18042089237"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#D4A843] to-[#B8922A] text-[#050816] px-10 py-5 rounded-full text-lg font-bold shadow-[0_0_30px_rgba(212,168,67,0.4)] hover:shadow-[0_0_50px_rgba(212,168,67,0.6)] transition-all duration-300"
            >
              <Phone className="h-5 w-5" />
              Call Now — (804) 208-9237
            </a>
          </motion.div>

          {/* Stats Row */}
          <div className="mt-20 grid w-full max-w-3xl grid-cols-2 gap-8 md:grid-cols-4">
            <StatItem value={5000} suffix="+" label="Cars Detailed" delay={1.0} />
            <StatItem value={100} suffix="%" label="Satisfaction" delay={1.15} />
            <StatItem value={5} suffix="-Star" label="Rated" delay={1.3} />
            <StatItem value={50} suffix="+" label="Cities Nationwide" delay={1.45} />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-gray-400"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>

    </section>
  );
}
