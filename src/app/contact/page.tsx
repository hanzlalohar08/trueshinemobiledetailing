"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Phone,
  Mail,
  Clock,
  MapPin,
  CheckCircle,
  MessageSquare,
} from "lucide-react";

const serviceOptions = [
  "Exterior Wash & Wax",
  "Full Detail Package",
  "Interior Detail",
  "Ceramic Coating",
  "Paint Correction",
  "Engine Bay Cleaning",
  "Headlight Restoration",
  "Scratch & Swirl Removal",
  "Fleet Detailing",
  "Custom Package",
];

const vehicleOptions = ["Sedan", "SUV", "Truck", "Van", "Motorcycle", "Other"];

const businessHours = [
  { day: "Monday", hours: "7:00 AM - 7:00 PM" },
  { day: "Tuesday", hours: "7:00 AM - 7:00 PM" },
  { day: "Wednesday", hours: "7:00 AM - 7:00 PM" },
  { day: "Thursday", hours: "7:00 AM - 7:00 PM" },
  { day: "Friday", hours: "7:00 AM - 7:00 PM" },
  { day: "Saturday", hours: "8:00 AM - 5:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    vehicle: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.service) newErrors.service = "Select a service";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const inputClass =
    "w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-slate-500 focus:border-[#D4A843] focus:outline-none transition-colors";

  const selectClass =
    "w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white focus:border-[#D4A843] focus:outline-none transition-colors appearance-none";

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
              <MessageSquare className="w-4 h-4 text-[#D4A843]" />
              <span className="text-sm text-slate-400">Get In Touch</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6">
              Get In{" "}
              <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
                Touch
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto">
              Have a question or ready to book? We&apos;d love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Form */}
          <div className="lg:col-span-3">
            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 text-center"
                >
                  <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
                  <h2 className="text-2xl font-bold text-white mb-3">
                    Message Sent!
                  </h2>
                  <p className="text-slate-400 max-w-md mx-auto mb-6">
                    Thank you for reaching out. We&apos;ll get back to you within 2
                    hours during business hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        service: "",
                        vehicle: "",
                        message: "",
                      });
                    }}
                    className="px-6 py-3 bg-white/[0.05] border border-white/[0.08] text-white rounded-xl hover:bg-white/[0.08] transition-all"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-slate-400 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className={inputClass}
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm text-slate-400 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={inputClass}
                      />
                      {errors.email && (
                        <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-slate-400 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(555) 123-4567"
                        className={inputClass}
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm text-slate-400 mb-2">
                        Service *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={selectClass}
                      >
                        <option value="" className="bg-[#0B1120]">
                          Select a service
                        </option>
                        {serviceOptions.map((s) => (
                          <option key={s} value={s} className="bg-[#0B1120]">
                            {s}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-slate-400 mb-2">
                      Vehicle Type
                    </label>
                    <select
                      name="vehicle"
                      value={formData.vehicle}
                      onChange={handleChange}
                      className={selectClass}
                    >
                      <option value="" className="bg-[#0B1120]">
                        Select vehicle type
                      </option>
                      {vehicleOptions.map((v) => (
                        <option key={v} value={v} className="bg-[#0B1120]">
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-slate-400 mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your vehicle and any specific needs..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-[#D4A843] hover:bg-[#D4A843] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#D4A843]/25"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Info */}
          <div className="lg:col-span-2 space-y-6">
            {[
              {
                icon: Phone,
                label: "Phone",
                value: "📞 (804) 208-9237",
                href: "tel:+18042089237",
              },
              {
                icon: Mail,
                label: "Email",
                value: "hello@trueshine.com",
                href: "mailto:hello@trueshine.com",
              },
              {
                icon: Clock,
                label: "Hours",
                value: "Mon-Sat 7AM-7PM",
                href: null,
              },
              {
                icon: MapPin,
                label: "Location",
                value: "Serving Nationwide",
                href: null,
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#D4A843]/10 border border-[#D4A843]/20 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-[#D4A843]" />
                    </div>
                    <div>
                      <p className="text-slate-500 text-sm">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-white font-medium hover:text-[#D4A843] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="h-48 rounded-2xl bg-gradient-to-br from-[#D4A843]/10 to-[#D4A843]/5 border border-white/[0.06] flex flex-col items-center justify-center"
            >
              <MapPin className="w-8 h-8 text-[#D4A843]/60 mb-2" />
              <p className="text-slate-500 text-sm">
                Interactive Map Coming Soon
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Prefer to Call? */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#D4A843]/[0.08] to-[#D4A843]/[0.05] border border-[#D4A843]/20 text-center"
        >
          <Phone className="w-10 h-10 text-[#D4A843] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-3">
            Prefer to Call?
          </h2>
          <a
            href="tel:+18042089237"
            className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent hover:from-[#F5D68A] hover:to-[#F5D68A] transition-all"
          >
            📞 (804) 208-9237
          </a>
          <p className="text-slate-400 mt-3">
            Available Mon-Sat, 7AM-7PM
          </p>
        </motion.div>
      </section>

      {/* Business Hours */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Business{" "}
          <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
            Hours
          </span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {businessHours.map((item, i) => (
            <motion.div
              key={item.day}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]"
            >
              <span className="text-white font-medium">{item.day}</span>
              <span
                className={`text-sm ${item.hours === "Closed" ? "text-red-400" : "text-slate-400"}`}
              >
                {item.hours}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-t from-[#D4A843]/5 via-transparent to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready for{" "}
              <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
                Premium Detailing
              </span>
              ?
            </h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Book your appointment and experience the TrueShine difference.
            </p>
            <a
              href="/book"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#D4A843] hover:bg-[#D4A843] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#D4A843]/25"
            >
              Book Now
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
