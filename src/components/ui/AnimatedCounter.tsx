"use client";

import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  label: string;
}

export default function AnimatedCounter({
  end,
  duration = 2000,
  suffix = "",
  label,
}: AnimatedCounterProps) {
  const { count, ref } = useAnimatedCounter(end, duration);

  return (
    <div ref={ref} className="text-center">
      <span className="block bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
        {count}
        {suffix}
      </span>
      <span className="mt-2 block text-sm text-slate-400">{label}</span>
    </div>
  );
}
