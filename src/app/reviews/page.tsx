"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Star,
  TrendingUp,
  ChevronDown,
  ThumbsUp,
  Quote,
  ExternalLink,
} from "lucide-react";

interface Review {
  id: number;
  name: string;
  date: string;
  rating: number;
  vehicle: string;
  service: string;
  text: string;
  helpful: number;
  featured?: boolean;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Sarah Mitchell",
    date: "2026-07-10",
    rating: 5,
    vehicle: "Tesla Model S",
    service: "Ceramic Coating",
    text: "Absolutely incredible work! The ceramic coating on my Tesla looks better than the day I bought it. The team arrived on time, was extremely professional, and the results exceeded my expectations. The water beading is mesmerizing.",
    helpful: 47,
    featured: true,
  },
  {
    id: 2,
    name: "James Rodriguez",
    date: "2026-07-05",
    rating: 5,
    vehicle: "BMW M4",
    service: "Paint Correction",
    text: "These guys are true artists. The paint correction on my M4 removed every swirl mark and scratch. The depth of color is unreal.",
    helpful: 32,
  },
  {
    id: 3,
    name: "Emily Chen",
    date: "2026-06-28",
    rating: 5,
    vehicle: "Mercedes GLE",
    service: "Full Detail Package",
    text: "Best detailing service I've ever used. They came to my office and transformed my GLE inside and out. My leather seats look brand new.",
    helpful: 28,
  },
  {
    id: 4,
    name: "Michael Thompson",
    date: "2026-06-20",
    rating: 5,
    vehicle: "Ford F-150",
    service: "Exterior Wash & Wax",
    text: "Even on my truck that sees a lot of work, they made it look showroom fresh. Great attention to detail and very fair pricing.",
    helpful: 19,
  },
  {
    id: 5,
    name: "Jessica Park",
    date: "2026-06-15",
    rating: 4,
    vehicle: "Audi Q7",
    service: "Interior Detail",
    text: "Fantastic interior detail. They removed stains I thought were permanent. Only reason for 4 stars is I wish the process was a bit faster.",
    helpful: 15,
  },
  {
    id: 6,
    name: "David Kim",
    date: "2026-06-10",
    rating: 5,
    vehicle: "Porsche 911",
    service: "Ceramic Coating",
    text: "My 911 deserves the best and that's exactly what TrueShine delivered. The ceramic coating application was flawless. Worth every penny.",
    helpful: 41,
  },
  {
    id: 7,
    name: "Rachel Adams",
    date: "2026-06-01",
    rating: 5,
    vehicle: "Toyota Camry",
    service: "Full Detail Package",
    text: "I was amazed at the transformation. My 5-year-old Camry looks like it just rolled off the lot. The team was friendly and thorough.",
    helpful: 22,
  },
  {
    id: 8,
    name: "Brandon Lee",
    date: "2026-05-25",
    rating: 5,
    vehicle: "Lexus RX",
    service: "Paint Correction",
    text: "The paint correction on my RX was phenomenal. Removed years of swirl marks and the finish is absolutely mirror-like. Highly recommend!",
    helpful: 35,
  },
  {
    id: 9,
    name: "Amanda Foster",
    date: "2026-05-18",
    rating: 5,
    vehicle: "Range Rover Sport",
    service: "Ceramic Coating",
    text: "From start to finish, the experience was premium. The ceramic coating on my Range Rover is perfect. Water slides right off. Amazing service!",
    helpful: 29,
  },
  {
    id: 10,
    name: "Chris Martinez",
    date: "2026-05-10",
    rating: 4,
    vehicle: "Honda Civic",
    service: "Exterior Wash & Wax",
    text: "Great value for the price. My Civic looks fantastic. The wax job has lasted longer than any I've had before. Will definitely be back.",
    helpful: 11,
  },
  {
    id: 11,
    name: "Lauren Wilson",
    date: "2026-05-02",
    rating: 5,
    vehicle: "Corvette Stingray",
    service: "Full Detail Package",
    text: "They treated my Corvette like a work of art. Every surface was perfect when they were done. The attention to detail is unmatched.",
    helpful: 38,
  },
  {
    id: 12,
    name: "Kevin Patel",
    date: "2026-04-25",
    rating: 5,
    vehicle: "Subaru Outback",
    service: "Interior Detail",
    text: "With two kids and a dog, my Outback was a mess. TrueShine made it look incredible again. They even got the pet hair out of every crevice!",
    helpful: 26,
  },
];

const ratingBreakdown = [
  { stars: 5, percentage: 95 },
  { stars: 4, percentage: 3 },
  { stars: 3, percentage: 1.5 },
  { stars: 2, percentage: 0.3 },
  { stars: 1, percentage: 0.2 },
];

function ReviewCard({ review }: { review: Review }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl hover:bg-white/[0.05] transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-1 mb-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < review.rating ? "fill-[#F5B942] text-[#F5B942]" : "text-slate-700"}`}
              />
            ))}
          </div>
          <h3 className="text-white font-semibold">{review.name}</h3>
          <p className="text-slate-500 text-sm">
            {review.vehicle} &middot; {review.service}
          </p>
        </div>
        <span className="text-slate-600 text-sm">{review.date}</span>
      </div>
      <p className="text-slate-400 text-sm leading-relaxed mb-4">
        &ldquo;{review.text}&rdquo;
      </p>
      <div className="flex items-center gap-2 text-slate-500 text-sm">
        <ThumbsUp className="w-3.5 h-3.5" />
        <span>{review.helpful} found this helpful</span>
      </div>
    </motion.div>
  );
}

export default function ReviewsPage() {
  const [sortBy, setSortBy] = useState<"newest" | "highest">("newest");
  const [sortOpen, setSortOpen] = useState(false);

  const sortedReviews = useMemo(() => {
    const sorted = [...reviews];
    if (sortBy === "newest") {
      sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else {
      sorted.sort((a, b) => b.rating - a.rating || b.helpful - a.helpful);
    }
    return sorted;
  }, [sortBy]);

  const featuredReview = reviews.find((r) => r.featured);

  return (
    <div className="min-h-screen bg-[#050816]">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#F5B942]/5 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.08] backdrop-blur-xl mb-6">
              <Star className="w-4 h-4 text-[#F5B942] fill-[#F5B942]" />
              <span className="text-sm text-slate-400">5.0 Average Rating</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6">
              Customer{" "}
              <span className="bg-gradient-to-r from-[#F5B942] to-amber-300 bg-clip-text text-transparent">
                Reviews
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto">
              Don&apos;t just take our word for it. Hear from hundreds of satisfied
              customers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Big Rating */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 p-8 rounded-3xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl text-center flex flex-col items-center justify-center"
          >
            <div className="text-7xl font-bold text-white mb-2">5.0</div>
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-6 h-6 fill-[#F5B942] text-[#F5B942]"
                />
              ))}
            </div>
            <p className="text-slate-400 text-lg">Based on 500+ reviews</p>
            <div className="flex items-center gap-2 mt-4 text-emerald-400 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>99% satisfaction rate</span>
            </div>
          </motion.div>

          {/* Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 p-8 rounded-3xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl"
          >
            <h2 className="text-xl font-semibold text-white mb-6">
              Rating Breakdown
            </h2>
            <div className="space-y-4">
              {ratingBreakdown.map((item) => (
                <div key={item.stars} className="flex items-center gap-4">
                  <div className="flex items-center gap-1 w-16 shrink-0">
                    <span className="text-white text-sm font-medium">
                      {item.stars}
                    </span>
                    <Star className="w-3.5 h-3.5 fill-[#F5B942] text-[#F5B942]" />
                  </div>
                  <div className="flex-1 h-3 rounded-full bg-white/[0.05] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" as const }}
                      className="h-full rounded-full bg-gradient-to-r from-[#F5B942] to-amber-400"
                    />
                  </div>
                  <span className="text-slate-500 text-sm w-12 text-right">
                    {item.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Review */}
      {featuredReview && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#D4A843]/[0.08] to-[#D4A843]/[0.05] border border-[#D4A843]/20 backdrop-blur-xl relative overflow-hidden"
          >
            <Quote className="absolute top-6 right-6 w-16 h-16 text-[#D4A843]/10" />
            <div className="relative">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#F5B942] text-[#F5B942]"
                  />
                ))}
              </div>
              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-6 max-w-3xl">
                &ldquo;{featuredReview.text}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4A843] to-[#F5D68A] flex items-center justify-center text-white font-bold text-lg">
                  {featuredReview.name[0]}
                </div>
                <div>
                  <h4 className="text-white font-semibold">
                    {featuredReview.name}
                  </h4>
                  <p className="text-slate-400 text-sm">
                    {featuredReview.vehicle} &middot;{" "}
                    {featuredReview.service}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* All Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">All Reviews</h2>
          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-slate-400 text-sm hover:bg-white/[0.06] transition-all"
            >
              {sortBy === "newest" ? "Newest" : "Highest"}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${sortOpen ? "rotate-180" : ""}`}
              />
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-12 w-40 py-2 rounded-xl bg-[#0B1120] border border-white/[0.08] backdrop-blur-xl z-10">
                {(["newest", "highest"] as const).map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setSortBy(option);
                      setSortOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                      sortBy === option
                        ? "text-[#D4A843] bg-[#D4A843]/10"
                        : "text-slate-400 hover:text-white hover:bg-white/[0.03]"
                    }`}
                  >
                    {option === "newest" ? "Newest First" : "Highest Rated"}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>

      {/* Leave a Review CTA */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-t from-[#F5B942]/5 via-transparent to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-3xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-xl"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Loved Your Experience?
            </h2>
            <p className="text-slate-400 mb-8 max-w-lg mx-auto">
              Share your experience on Google and help others discover
              premium mobile detailing.
            </p>
            <a
              href="https://google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#F5B942] hover:bg-[#E5A832] text-black font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#F5B942]/25"
            >
              Leave a Review on Google
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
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
              Ready for a{" "}
              <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
                5-Star Experience
              </span>
              ?
            </h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Join hundreds of satisfied customers who trust TrueShine.
            </p>
            <a
              href="/book"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#D4A843] hover:bg-[#D4A843] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#D4A843]/25"
            >
              Book Your Detail
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
