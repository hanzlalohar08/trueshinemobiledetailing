"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  Search,
  ChevronDown,
  Phone,
  Mail,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";

interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQ[] = [
  {
    id: 1,
    question: "What is mobile detailing?",
    answer:
      "Mobile detailing is a professional car cleaning and restoration service that comes to your location. Our fully equipped mobile units carry everything needed to provide a showroom-quality finish at your home, office, or any convenient location.",
    category: "General",
  },
  {
    id: 2,
    question: "How far in advance should I book?",
    answer:
      "We recommend booking at least 3-5 days in advance for standard services and 1-2 weeks for ceramic coating or paint correction. Peak seasons and weekends fill up quickly, so earlier booking is better.",
    category: "Booking",
  },
  {
    id: 3,
    question: "What products do you use?",
    answer:
      "We use only professional-grade, eco-friendly products from brands like Gyeon, Ceramic Pro, and Meguiar's. All our products are safe for your vehicle's finish and the environment.",
    category: "Products",
  },
  {
    id: 4,
    question: "How long does a full detail take?",
    answer:
      "A standard full detail typically takes 3-5 hours depending on the vehicle size and condition. Ceramic coating applications can take 6-8 hours as they require precise application and curing time.",
    category: "Services",
  },
  {
    id: 5,
    question: "Do you offer a satisfaction guarantee?",
    answer:
      "Absolutely! We stand behind our work with a 100% satisfaction guarantee. If you're not completely happy with our service, we'll come back and make it right at no additional charge.",
    category: "Guarantee",
  },
  {
    id: 6,
    question: "What's included in a full detail?",
    answer:
      "Our full detail package includes exterior hand wash, clay bar treatment, paint correction, wax or sealant application, interior vacuuming, steam cleaning, leather conditioning, and engine bay cleaning.",
    category: "Services",
  },
  {
    id: 7,
    question: "How long does ceramic coating last?",
    answer:
      "Our professional ceramic coatings last 2-5 years depending on the package you choose. With proper maintenance, premium coatings can last even longer while providing superior protection and gloss.",
    category: "Services",
  },
  {
    id: 8,
    question: "Can I book online?",
    answer:
      "Yes! You can book online through our website 24/7. Simply select your service, choose a date and time, and confirm your booking. You'll receive an instant confirmation via email and text.",
    category: "Booking",
  },
  {
    id: 9,
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, debit cards, Apple Pay, Google Pay, and cash. Payment is collected upon completion of service unless you've prepaid online.",
    category: "General",
  },
  {
    id: 10,
    question: "Is ceramic coating worth it?",
    answer:
      "Ceramic coating provides long-lasting protection against UV rays, chemicals, and environmental contaminants. It makes cleaning easier and maintains your vehicle's resale value. Most customers find it well worth the investment.",
    category: "Products",
  },
  {
    id: 11,
    question: "What's your cancellation policy?",
    answer:
      "You can cancel or reschedule up to 24 hours before your appointment at no charge. Cancellations within 24 hours may incur a small fee. Contact us as early as possible if plans change.",
    category: "Booking",
  },
  {
    id: 12,
    question: "Do you work in bad weather?",
    answer:
      "We monitor weather conditions closely. Light rain or overcast conditions are fine for most services. In cases of severe weather, we'll contact you to reschedule at no additional cost.",
    category: "General",
  },
  {
    id: 13,
    question: "What areas do you serve?",
    answer:
      "We currently serve 50+ cities across 11 states including Texas, Florida, California, Arizona, Colorado, North Carolina, Tennessee, Illinois, Georgia, Nevada, and Washington. Check our service areas page for details.",
    category: "General",
  },
  {
    id: 14,
    question: "How do I maintain my ceramic coating?",
    answer:
      "We recommend using pH-neutral soap for regular washes, avoiding automatic car washes, and scheduling maintenance details every 3-4 months. We'll provide a detailed care guide after your coating application.",
    category: "Products",
  },
  {
    id: 15,
    question: "Do you offer fleet or corporate pricing?",
    answer:
      "Yes! We offer special pricing for fleet vehicles, dealerships, and corporate accounts. Contact us directly for a custom quote tailored to your business needs.",
    category: "Booking",
  },
];

const faqCategories = [
  "All",
  "General",
  "Products",
  "Booking",
  "Services",
  "Guarantee",
];

function FAQAccordionItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: FAQ;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-white/[0.06] last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-white font-medium pr-4 group-hover:text-[#D4A843] transition-colors">
          {faq.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180 text-[#D4A843]" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-slate-400 text-sm leading-relaxed pb-5">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqPageContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openId, setOpenId] = useState<number | null>(null);

  const filteredFaqs = useMemo(() => {
    let filtered = faqs;
    if (activeCategory !== "All") {
      filtered = filtered.filter((faq) => faq.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (faq) =>
          faq.question.toLowerCase().includes(q) ||
          faq.answer.toLowerCase().includes(q),
      );
    }
    return filtered;
  }, [activeCategory, searchQuery]);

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
              <HelpCircle className="w-4 h-4 text-[#D4A843]" />
              <span className="text-sm text-slate-400">FAQ</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
                Questions
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto">
              Everything you need to know about TrueShine mobile detailing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/[0.03] border border-[#D4A843]/20 text-white placeholder-slate-500 focus:outline-none focus:border-[#D4A843] transition-colors backdrop-blur-xl"
          />
        </div>
      </section>

      {/* Category Tabs */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-wrap justify-center gap-3">
          {faqCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 backdrop-blur-xl border ${
                activeCategory === cat
                  ? "bg-[#D4A843] text-white border-[#D4A843] shadow-lg shadow-[#D4A843]/25"
                  : "bg-white/[0.03] text-slate-400 border-white/[0.06] hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* FAQ List */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <p className="text-slate-500 text-sm mb-6">
          Showing {filteredFaqs.length} of {faqs.length} questions
        </p>

        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl divide-y divide-white/[0.06]">
          {filteredFaqs.map((faq) => (
            <FAQAccordionItem
              key={faq.id}
              faq={faq}
              isOpen={openId === faq.id}
              onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
            />
          ))}
        </div>

        {filteredFaqs.length === 0 && (
          <div className="text-center py-16">
            <HelpCircle className="w-12 h-12 text-slate-700 mx-auto mb-4" />
            <p className="text-slate-500 text-lg">
              No questions found matching your search.
            </p>
          </div>
        )}
      </section>

      {/* Still Have Questions? */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Still Have{" "}
          <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
            Questions
          </span>
          ?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Phone,
              title: "Call Us",
              detail: "📞 (804) 208-9237",
              description: "Mon-Sat 7AM-7PM",
              href: "tel:+18042089237",
            },
            {
              icon: Mail,
              title: "Email Us",
              detail: "hello@trueshine.com",
              description: "We respond within 2 hours",
              href: "mailto:hello@trueshine.com",
            },
            {
              icon: MessageCircle,
              title: "Contact Page",
              detail: "Send a Message",
              description: "Detailed inquiries welcome",
              href: "/contact",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                href={item.href}
                className="block p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl hover:bg-white/[0.05] transition-all duration-300 text-center group"
              >
                <item.icon className="w-8 h-8 text-[#D4A843] mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                <p className="text-[#D4A843] text-sm mb-1">{item.detail}</p>
                <p className="text-slate-500 text-xs">{item.description}</p>
              </Link>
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
              Ready for{" "}
              <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
                Premium Detailing
              </span>
              ?
            </h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Book your appointment today and experience the TrueShine
              difference.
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
