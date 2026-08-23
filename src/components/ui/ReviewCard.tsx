"use client";

import { Star, CheckCircle, Quote } from "lucide-react";
import { motion } from "framer-motion";
import type { Review } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" as const }}
      className={cn(
        "group relative rounded-2xl border border-[#D4A843]/10 bg-white/[0.03] p-6 shadow-lg backdrop-blur-xl transition-all duration-300",
        "hover:border-[#D4A843]/25 hover:shadow-[0_0_30px_rgba(212,168,67,0.06)]"
      )}
    >
      <Quote className="mb-4 h-8 w-8 text-[#D4A843]/20" />

      <div className="mb-4 flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-4 w-4",
              i < review.rating
                ? "fill-[#F5B942] text-[#F5B942]"
                : "text-slate-600"
            )}
          />
        ))}
      </div>

      <p className="mb-5 text-sm leading-relaxed italic text-slate-300">
        &ldquo;{review.text}&rdquo;
      </p>

      <div className="flex items-center gap-3 border-t border-white/5 pt-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#D4A843] to-[#B8922A] text-xs font-bold text-[#050816]">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-semibold text-white">
              {review.name}
            </p>
            {review.verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                <CheckCircle className="h-3 w-3" />
                Verified
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-slate-500">{review.date}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
