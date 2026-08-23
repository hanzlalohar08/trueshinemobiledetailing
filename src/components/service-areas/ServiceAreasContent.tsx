"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Search,
  Truck,
  Clock,
  Sparkles,
  ArrowRight,
  Phone,
} from "lucide-react";
import Link from "next/link";

interface City {
  name: string;
  state: string;
  stateCode: string;
  population: string;
  zip: string;
}

const cities: City[] = [
  { name: "Houston", state: "Texas", stateCode: "TX", population: "2.3M", zip: "77001" },
  { name: "Dallas", state: "Texas", stateCode: "TX", population: "1.3M", zip: "75201" },
  { name: "San Antonio", state: "Texas", stateCode: "TX", population: "1.5M", zip: "78201" },
  { name: "Austin", state: "Texas", stateCode: "TX", population: "1.0M", zip: "78701" },
  { name: "Fort Worth", state: "Texas", stateCode: "TX", population: "960K", zip: "76101" },
  { name: "Miami", state: "Florida", stateCode: "FL", population: "470K", zip: "33101" },
  { name: "Tampa", state: "Florida", stateCode: "FL", population: "400K", zip: "33601" },
  { name: "Orlando", state: "Florida", stateCode: "FL", population: "310K", zip: "32801" },
  { name: "Jacksonville", state: "Florida", stateCode: "FL", population: "950K", zip: "32099" },
  { name: "Los Angeles", state: "California", stateCode: "CA", population: "3.9M", zip: "90001" },
  { name: "San Diego", state: "California", stateCode: "CA", population: "1.4M", zip: "92101" },
  { name: "San Francisco", state: "California", stateCode: "CA", population: "870K", zip: "94102" },
  { name: "Phoenix", state: "Arizona", stateCode: "AZ", population: "1.6M", zip: "85001" },
  { name: "Scottsdale", state: "Arizona", stateCode: "AZ", population: "240K", zip: "85251" },
  { name: "Denver", state: "Colorado", stateCode: "CO", population: "715K", zip: "80201" },
  { name: "Colorado Springs", state: "Colorado", stateCode: "CO", population: "480K", zip: "80901" },
  { name: "Charlotte", state: "North Carolina", stateCode: "NC", population: "880K", zip: "28201" },
  { name: "Raleigh", state: "North Carolina", stateCode: "NC", population: "475K", zip: "27601" },
  { name: "Nashville", state: "Tennessee", stateCode: "TN", population: "690K", zip: "37201" },
  { name: "Memphis", state: "Tennessee", stateCode: "TN", population: "630K", zip: "38101" },
  { name: "Chicago", state: "Illinois", stateCode: "IL", population: "2.7M", zip: "60601" },
  { name: "Atlanta", state: "Georgia", stateCode: "GA", population: "500K", zip: "30301" },
  { name: "Las Vegas", state: "Nevada", stateCode: "NV", population: "650K", zip: "89101" },
  { name: "Reno", state: "Nevada", stateCode: "NV", population: "260K", zip: "89501" },
  { name: "Seattle", state: "Washington", stateCode: "WA", population: "740K", zip: "98101" },
  { name: "Tacoma", state: "Washington", stateCode: "WA", population: "220K", zip: "98401" },
];

const stateFilters = [
  "All",
  "TX",
  "FL",
  "CA",
  "AZ",
  "CO",
  "NC",
  "TN",
  "IL",
  "GA",
  "NV",
  "WA",
];

const steps = [
  {
    icon: Truck,
    title: "Dispatch",
    description: "Book online or by phone. We dispatch a trained specialist to your location.",
  },
  {
    icon: Clock,
    title: "Arrive",
    description: "Our fully equipped mobile unit arrives at your home or office.",
  },
  {
    icon: Sparkles,
    title: "Detail",
    description: "Premium products and expert technique deliver a showroom finish.",
  },
];

export default function ServiceAreasContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeState, setActiveState] = useState("All");

  const filteredCities = useMemo(() => {
    let filtered = cities;
    if (activeState !== "All") {
      filtered = filtered.filter((c) => c.stateCode === activeState);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.state.toLowerCase().includes(q) ||
          c.zip.includes(q),
      );
    }
    return filtered;
  }, [activeState, searchQuery]);

  return (
    <div className="min-h-screen bg-[#050816]">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#D4A843]/5 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.08] backdrop-blur-xl mb-6">
              <MapPin className="w-4 h-4 text-[#D4A843]" />
              <span className="text-sm text-slate-400">Nationwide Coverage</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6">
              Serving{" "}
              <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
                50+ Cities
              </span>{" "}
              Nationwide
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto">
              Professional mobile detailing delivered to your doorstep. Find
              TrueShine near you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="mb-6">
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              placeholder="Search by city, state, or zip code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/[0.03] border border-[#D4A843]/20 text-white placeholder-slate-500 focus:outline-none focus:border-[#D4A843] transition-colors backdrop-blur-xl"
            />
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {stateFilters.map((state) => (
            <button
              key={state}
              onClick={() => setActiveState(state)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 backdrop-blur-xl border ${
                activeState === state
                  ? "bg-[#D4A843] text-white border-[#D4A843] shadow-lg shadow-[#D4A843]/25"
                  : "bg-white/[0.03] text-slate-400 border-white/[0.06] hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              {state}
            </button>
          ))}
        </div>
      </section>

      {/* City Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredCities.map((city) => (
              <motion.div
                key={city.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, layout: { duration: 0.3 } }}
              >
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl hover:bg-white/[0.05] transition-all duration-300 group">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-white font-semibold text-lg group-hover:text-[#D4A843] transition-colors">
                        {city.name}
                      </h3>
                      <p className="text-slate-500 text-sm">{city.state}</p>
                    </div>
                    <MapPin className="w-5 h-5 text-[#D4A843]/60 group-hover:text-[#D4A843] transition-colors" />
                  </div>
                  <div className="flex items-center gap-4 mb-4 text-sm text-slate-400">
                    <span>Pop. {city.population}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-600" />
                    <span>ZIP {city.zip}</span>
                  </div>
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-2 text-[#D4A843] text-sm font-medium hover:text-[#F5D68A] transition-colors"
                  >
                    Book Now
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredCities.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <MapPin className="w-12 h-12 text-slate-700 mx-auto mb-4" />
            <p className="text-slate-500 text-lg">
              No cities found matching your search.
            </p>
          </motion.div>
        )}
      </section>

      {/* Don't See Your City? */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl text-center"
        >
          <MapPin className="w-10 h-10 text-[#D4A843] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-3">
            Don&apos;t See Your City?
          </h2>
          <p className="text-slate-400 mb-6 max-w-lg mx-auto">
            We&apos;re expanding rapidly! Contact us and let us know where you&apos;re
            located. We&apos;ll do our best to serve your area.
          </p>
          <a
            href="tel:+18042089237"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/[0.05] border border-white/[0.08] text-white rounded-xl hover:bg-white/[0.08] transition-all"
          >
            <Phone className="w-4 h-4 text-[#D4A843]" />
            Call Us to Request Your Area
          </a>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          How It{" "}
          <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
            Works
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative p-8 rounded-3xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl text-center"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#D4A843] flex items-center justify-center text-white text-sm font-bold">
                {i + 1}
              </div>
              <step.icon className="w-10 h-10 text-[#D4A843] mx-auto mb-4 mt-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { label: "Cities Served", value: "50+" },
            { label: "Zip Codes Covered", value: "2,500+" },
            { label: "States Active", value: "11" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl text-center"
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <p className="text-slate-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-t from-[#D4A843]/5 via-transparent to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Get{" "}
              <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
                Started
              </span>
              ?
            </h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Book your appointment and let TrueShine come to you.
            </p>
            <a
              href="/book"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#D4A843] hover:bg-[#D4A843] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#D4A843]/25"
            >
              Book Now
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
