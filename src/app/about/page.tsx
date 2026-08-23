"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  CheckCircle,
  Shield,
  Leaf,
  Heart,
  Award,
  Star,
  ArrowRight,
  Car,
  Users,
  MapPin,
  Zap,
  Target,
  Eye,
  Sparkles,
} from "lucide-react";

const stats = [
  { label: "Cars Detailed", value: 5000, suffix: "+", icon: Car },
  { label: "Cities Covered", value: 50, suffix: "+", icon: MapPin },
  { label: "Team Members", value: 50, suffix: "+", icon: Users },
  { label: "Star Rating", value: 5.0, suffix: "", icon: Star },
];

const values = [
  {
    icon: Award,
    title: "Excellence",
    description:
      "Every detail matters. We use hospital-grade equipment and premium products to deliver showroom-quality results.",
  },
  {
    icon: Zap,
    title: "Convenience",
    description:
      "We come to you — home, office, or anywhere. No waiting rooms, no hassle. Your car gets detailed on your schedule.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description:
      "Transparent pricing, honest recommendations, and no hidden fees. We treat every vehicle as if it were our own.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description:
      "Eco-friendly, biodegradable products and waterless wash technology. Premium care without harming the environment.",
  },
];

const team = [
  {
    name: "Marcus Johnson",
    role: "Founder & CEO",
    bio: "Former auto dealership detailer with 12+ years of experience. Started TrueShine from a single van in Dallas.",
    gradient: "from-[#D4A843] to-[#F5D68A]",
  },
  {
    name: "Sarah Chen",
    role: "Head of Operations",
    bio: "Scaled our service network across 50+ cities while maintaining our quality standards and customer satisfaction.",
    gradient: "from-blue-400 to-indigo-400",
  },
  {
    name: "David Rodriguez",
    role: "Lead Detailer",
    bio: "Certified ceramic coating specialist and paint correction expert. Trains every new team member in our methods.",
    gradient: "from-[#D4A843] to-teal-300",
  },
  {
    name: "Emily Park",
    role: "Customer Experience",
    bio: "Ensures every client interaction exceeds expectations. Manages our 5-star reputation across all platforms.",
    gradient: "from-[#F5D68A] to-blue-400",
  },
];

const trustIndicators = [
  { icon: Shield, label: "Licensed & Insured" },
  { icon: Users, label: "Background-Checked" },
  { icon: Leaf, label: "Eco-Friendly Products" },
  { icon: CheckCircle, label: "Satisfaction Guarantee" },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-4xl font-bold bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent sm:text-5xl">
      {target >= 1000 ? `${Math.floor(count).toLocaleString()}` : count % 1 === 0 ? count : count.toFixed(1)}
      {suffix}
    </div>
  );
}

export default function AboutPage() {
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
              Our Story
            </p>
            <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              About{" "}
              <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
                TrueShine
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
              From a single van in Dallas to 50+ cities nationwide — we&apos;re
              on a mission to make professional car detailing accessible,
              convenient, and exceptional.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                From One Van to a{" "}
                <span className="text-[#D4A843]">Nationwide Movement</span>
              </h2>
              <div className="mt-8 space-y-6 text-slate-400">
                <p>
                  In 2019, Marcus Johnson loaded up a single van in Dallas, Texas
                  with a simple belief: professional car detailing should come to
                  you, not the other way around.
                </p>
                <p>
                  What started as a one-man operation quickly grew into something
                  bigger. Word spread about the quality, the convenience, and the
                  obsessive attention to detail. Customers weren&apos;t just getting
                  their cars cleaned — they were getting a premium experience
                  delivered to their driveway.
                </p>
                <p>
                  Today, TrueShine operates across 50+ cities with a team of
                  50+ trained professionals. We&apos;ve detailed over 5,000
                  vehicles and maintained a perfect 5-star rating. But we still
                  operate with the same philosophy: treat every car like it&apos;s
                  our own.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-8 backdrop-blur-xl"
            >
              <h3 className="text-lg font-semibold text-white">Our Journey</h3>
              <div className="mt-8 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4A843]/10">
                    <span className="text-lg font-bold text-[#D4A843]">2019</span>
                  </div>
                  <div>
                    <p className="font-medium text-white">Founded</p>
                    <p className="text-sm text-slate-400">1 van, 1 city — Dallas, TX</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4A843]/10">
                    <span className="text-lg font-bold text-[#D4A843]">2021</span>
                  </div>
                  <div>
                    <p className="font-medium text-white">10 Cities</p>
                    <p className="text-sm text-slate-400">Expanded across Texas & surrounding states</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4A843]/10">
                    <span className="text-lg font-bold text-[#D4A843]">2023</span>
                  </div>
                  <div>
                    <p className="font-medium text-white">50+ Cities</p>
                    <p className="text-sm text-slate-400">Nationwide coverage with 50+ team members</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4A843]/10">
                    <Sparkles className="h-5 w-5 text-[#D4A843]" />
                  </div>
                  <div>
                    <p className="font-medium text-white">5,000+ Cars</p>
                    <p className="text-sm text-slate-400">And counting — still 5-star rated</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative bg-gradient-to-b from-[#050816] via-[#0B1120] to-[#050816] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-8 backdrop-blur-xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4A843]/10">
                <Target className="h-7 w-7 text-[#D4A843]" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-white">Our Mission</h3>
              <p className="mt-4 text-slate-400">
                To provide the highest quality mobile car detailing experience
                that&apos;s convenient, eco-friendly, and accessible to every car
                owner. We believe your vehicle deserves premium care without the
                premium hassle.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-8 backdrop-blur-xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4A843]/10">
                <Eye className="h-7 w-7 text-[#D4A843]" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-white">Our Vision</h3>
              <p className="mt-4 text-slate-400">
                To become the most trusted and recognized mobile detailing brand
                in the nation — setting the standard for quality, sustainability,
                and customer experience in the automotive care industry.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 gap-8 lg:grid-cols-4"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                className="text-center"
              >
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                <p className="mt-2 text-sm font-medium text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="relative bg-gradient-to-b from-[#050816] via-[#0B1120] to-[#050816] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#D4A843]">
              What Drives Us
            </p>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Our Core Values</h2>
          </motion.div>

          <motion.div
            className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  variants={fadeInUp}
                  className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-8 backdrop-blur-xl transition-all duration-500 hover:border-[#D4A843]/20 hover:shadow-[0_0_40px_rgba(212,168,67,0.06)]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4A843]/10">
                    <Icon className="h-7 w-7 text-[#D4A843]" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">{value.title}</h3>
                  <p className="mt-3 text-slate-400">{value.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#D4A843]">
              The People Behind the Shine
            </p>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Meet Our Team</h2>
          </motion.div>

          <motion.div
            className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={fadeInUp}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-8 text-center backdrop-blur-xl transition-all duration-500 hover:border-[#D4A843]/20 hover:shadow-[0_0_40px_rgba(212,168,67,0.06)]"
              >
                <div
                  className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${member.gradient}`}
                >
                  <span className="text-2xl font-bold text-white">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-white">{member.name}</h3>
                <p className="text-sm font-medium text-[#D4A843]">{member.role}</p>
                <p className="mt-3 text-sm text-slate-400">{member.bio}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="relative bg-gradient-to-b from-[#050816] via-[#0B1120] to-[#050816] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#D4A843]">
              Why Trust Us
            </p>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Your Peace of Mind</h2>
          </motion.div>

          <motion.div
            className="mt-16 flex flex-wrap items-center justify-center gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {trustIndicators.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  variants={fadeInUp}
                  className="flex items-center gap-3 rounded-full border border-white/[0.06] bg-white/[0.03] px-6 py-3 backdrop-blur-xl transition-all duration-300 hover:border-[#D4A843]/20"
                >
                  <CheckCircle className="h-5 w-5 text-[#D4A843]" />
                  <span className="text-sm font-medium text-white">{item.label}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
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
              Join the TrueShine Family
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-400">
              Experience the convenience and quality that 5,000+ car owners
              already trust. Book your first detail today.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#D4A843] px-8 py-4 text-sm font-semibold text-white shadow-[0_0_20px_rgba(212,168,67,0.3)] transition-all hover:shadow-[0_0_30px_rgba(212,168,67,0.5)]"
            >
              Book Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
