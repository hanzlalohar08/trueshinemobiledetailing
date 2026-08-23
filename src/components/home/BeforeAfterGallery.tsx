"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

interface PortfolioItem {
  type: "image" | "video";
  src: string;
  alt: string;
}

const topRow: PortfolioItem[] = [
  { type: "image", src: "/images/portfolio/portfolio-1.jpg.jpg", alt: "Premium car detailing result" },
  { type: "image", src: "/images/portfolio/portfolio-2.jpg.jpg", alt: "Luxury vehicle detail" },
  { type: "image", src: "/images/portfolio/portfolio-3.jpg.jpg", alt: "Showroom finish" },
];

const middleRow: PortfolioItem[] = [
  { type: "video", src: "/videos/detailing-1.mp4.mp4", alt: "Detailing process" },
  { type: "video", src: "/videos/detailing-2.mp4.mp4", alt: "Polishing in progress" },
  { type: "video", src: "/videos/detailing-3.mp4.mp4", alt: "Final touches" },
];

const bottomRow: PortfolioItem[] = [
  { type: "image", src: "/images/portfolio/portfolio-4.jpg.jpg", alt: "Paint correction" },
  { type: "image", src: "/images/portfolio/portfolio-5.jpg.jpg", alt: "Interior restoration" },
  { type: "image", src: "/images/portfolio/portfolio-6.jpg.jpg", alt: "Ceramic coating finish" },
];

function VideoCard({ item, index }: { item: PortfolioItem; index: number }) {
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const playPromise = v.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => setAutoplayBlocked(true));
    }
  }, []);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.5, ease: "easeOut" as const, delay: index * 0.08 },
        },
      }}
      className="group relative rounded-[20px] overflow-hidden border border-[#D4A843]/20 shadow-[0_0_25px_rgba(212,168,67,0.08)] hover:shadow-[0_0_40px_rgba(212,168,67,0.18)] hover:border-[#D4A843]/40 transition-all duration-500"
    >
      <div className="relative aspect-video overflow-hidden">
        <video
          ref={videoRef}
          src={item.src}
          muted
          loop
          playsInline
          preload="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {autoplayBlocked && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              videoRef.current?.play();
              setAutoplayBlocked(false);
            }}
            className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[2px] transition-opacity hover:bg-black/20"
            aria-label="Play video"
          >
            <div className="w-16 h-16 rounded-full bg-[#D4A843]/90 flex items-center justify-center shadow-2xl">
              <svg className="w-7 h-7 text-[#050816] ml-1" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
        )}
      </div>
    </motion.div>
  );
}

function ImageCard({ item, index }: { item: PortfolioItem; index: number }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.5, ease: "easeOut" as const, delay: index * 0.08 },
        },
      }}
      className="group relative rounded-[20px] overflow-hidden border border-[#D4A843]/20 shadow-[0_0_25px_rgba(212,168,67,0.08)] hover:shadow-[0_0_40px_rgba(212,168,67,0.18)] hover:border-[#D4A843]/40 transition-all duration-500"
    >
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
          quality={85}
          onLoad={() => setLoaded(true)}
        />
        {!loaded && (
          <div className="absolute inset-0 bg-[#0B1120] flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-[#D4A843]/20 border-t-[#D4A843] rounded-full animate-spin" />
          </div>
        )}
      </div>
    </motion.div>
  );
}

const rowVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function BeforeAfterGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative bg-[#0B1120] py-24 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute inset-0 radial-glow" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#D4A843] font-medium tracking-wide uppercase text-sm mb-4"
          >
            Portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
          >
            Our <span className="text-[#D4A843]">Work</span>
          </motion.h2>
        </div>

        <div ref={ref} className="space-y-4">
          {/* Top Row - Images */}
          <motion.div
            variants={rowVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {topRow.map((item, i) => (
              <ImageCard key={`top-${i}`} item={item} index={i} />
            ))}
          </motion.div>

          {/* Middle Row - Videos */}
          <motion.div
            variants={rowVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {middleRow.map((item, i) => (
              <VideoCard key={`mid-${i}`} item={item} index={i + 3} />
            ))}
          </motion.div>

          {/* Bottom Row - Images */}
          <motion.div
            variants={rowVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {bottomRow.map((item, i) => (
              <ImageCard key={`bot-${i}`} item={item} index={i + 6} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
