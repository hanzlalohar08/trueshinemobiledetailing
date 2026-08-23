"use client";

import { useScrollPosition } from "@/hooks/useScrollPosition";

export default function ScrollProgress() {
  const { scrollProgress } = useScrollPosition();
  const progress = Math.min(scrollProgress, 100);

  return (
    <div
      className="fixed top-0 left-0 z-[100] h-[2px] transition-all duration-300 ease-out"
      style={{
        width: `${progress}%`,
        background: "linear-gradient(90deg, #D4A843, #F5D68A, #D4A843)",
        boxShadow: "0 0 8px rgba(212, 168, 67, 0.6), 0 0 20px rgba(212, 168, 67, 0.2)",
      }}
    />
  );
}
