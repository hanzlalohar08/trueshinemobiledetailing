"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  gradient: string;
  span: string;
  image?: string;
}

const categories = [
  "All",
  "Interior",
  "Exterior",
  "Before & After",
  "Ceramic",
  "Engine",
];

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Tesla Model S Interior",
    category: "Interior",
    gradient: "from-violet-900/80 via-purple-800/60 to-indigo-900/40",
    span: "row-span-2",
  },
  {
    id: 2,
    title: "BMW M4 Polish",
    category: "Exterior",
    gradient: "from-sky-900/80 via-blue-800/60 to-cyan-900/40",
    span: "row-span-1",
  },
  {
    id: 3,
    title: "Mercedes GLE Ceramic",
    category: "Ceramic",
    gradient: "from-emerald-900/80 via-teal-800/60 to-green-900/40",
    span: "row-span-1",
  },
  {
    id: 4,
    title: "Ford F-150 Complete",
    category: "Exterior",
    gradient: "from-amber-900/80 via-orange-800/60 to-yellow-900/40",
    span: "row-span-2",
  },
  {
    id: 5,
    title: "Audi Q7 Interior",
    category: "Interior",
    gradient: "from-rose-900/80 via-pink-800/60 to-red-900/40",
    span: "row-span-1",
  },
  {
    id: 6,
    title: "Porsche 911 Exterior",
    category: "Exterior",
    gradient: "from-slate-800/80 via-zinc-700/60 to-gray-900/40",
    span: "row-span-1",
  },
  {
    id: 7,
    title: "Honda Civic Engine",
    category: "Engine",
    gradient: "from-red-900/80 via-orange-800/60 to-amber-900/40",
    span: "row-span-1",
  },
  {
    id: 8,
    title: "Range Rover Package",
    category: "Ceramic",
    gradient: "from-teal-900/80 via-cyan-800/60 to-blue-900/40",
    span: "row-span-2",
  },
  {
    id: 9,
    title: "Toyota Camry Before/After",
    category: "Before & After",
    gradient: "from-indigo-900/80 via-purple-800/60 to-violet-900/40",
    span: "row-span-1",
    image: "/images/before-after/sedan-after.jpg",
  },
  {
    id: 10,
    title: "Lexus RX Ceramic",
    category: "Ceramic",
    gradient: "from-cyan-900/80 via-sky-800/60 to-blue-900/40",
    span: "row-span-1",
  },
  {
    id: 11,
    title: "Corvette Full Detail",
    category: "Before & After",
    gradient: "from-rose-900/80 via-red-800/60 to-orange-900/40",
    span: "row-span-2",
    image: "/images/before-after/sports-after.jpg",
  },
  {
    id: 12,
    title: "Subaru Outback Interior",
    category: "Interior",
    gradient: "from-emerald-900/80 via-green-800/60 to-lime-900/40",
    span: "row-span-1",
  },
  {
    id: 13,
    title: "Mercedes C-Class Before/After",
    category: "Before & After",
    gradient: "from-blue-900/80 via-indigo-800/60 to-purple-900/40",
    span: "row-span-1",
    image: "/images/before-after/luxury-after.jpg",
  },
  {
    id: 14,
    title: "BMW X5 Engine Bay",
    category: "Engine",
    gradient: "from-orange-900/80 via-amber-800/60 to-yellow-900/40",
    span: "row-span-1",
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const openLightbox = useCallback(
    (item: GalleryItem) => {
      setSelectedItem(item);
      setSelectedIndex(filteredItems.findIndex((i) => i.id === item.id));
    },
    [filteredItems],
  );

  const closeLightbox = useCallback(() => {
    setSelectedItem(null);
  }, []);

  const navigate = useCallback(
    (direction: "prev" | "next") => {
      const newIndex =
        direction === "prev"
          ? (selectedIndex - 1 + filteredItems.length) % filteredItems.length
          : (selectedIndex + 1) % filteredItems.length;
      setSelectedIndex(newIndex);
      setSelectedItem(filteredItems[newIndex]);
    },
    [selectedIndex, filteredItems],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedItem) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") navigate("prev");
      if (e.key === "ArrowRight") navigate("next");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem, closeLightbox, navigate]);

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
              <ImageIcon className="w-4 h-4 text-[#D4A843]" />
              <span className="text-sm text-slate-400">Portfolio</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6">
              Our{" "}
              <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
                Work
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto">
              Every vehicle tells a story. Explore our collection of premium
              detailing transformations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 backdrop-blur-xl border ${
                activeCategory === cat
                  ? "bg-[#D4A843] text-[#050816] border-[#D4A843] shadow-lg shadow-[#D4A843]/25"
                  : "bg-white/[0.03] text-slate-400 border-white/[0.06] hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, layout: { duration: 0.4 } }}
                className={`break-inside-avoid ${item.span === "row-span-2" ? "" : ""}`}
              >
                <div
                  className={`relative group cursor-pointer rounded-2xl overflow-hidden border border-white/[0.06] bg-gradient-to-br ${item.gradient} transition-all duration-500 hover:shadow-2xl hover:shadow-[#D4A843]/10 hover:border-white/[0.12] ${
                    item.span === "row-span-2" ? "h-96" : "h-64"
                  }`}
                  onClick={() => openLightbox(item)}
                >
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ImageIcon className="w-12 h-12 text-white/10" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-6">
                    <div className="flex items-center justify-between w-full">
                      <div>
                        <h3 className="text-white font-semibold text-lg">
                          {item.title}
                        </h3>
                        <p className="text-[#D4A843] text-sm">{item.category}</p>
                      </div>
                      <Maximize2 className="w-5 h-5 text-white/60 group-hover:text-[#D4A843] transition-colors" />
                    </div>
                  </div>

                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-xl text-xs text-white/80 border border-white/10">
                      {item.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/[0.05] border border-white/[0.08] text-white/60 hover:text-white hover:bg-white/[0.1] transition-all z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate("prev");
              }}
              className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/[0.05] border border-white/[0.08] text-white/60 hover:text-white hover:bg-white/[0.1] transition-all z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate("next");
              }}
              className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/[0.05] border border-white/[0.08] text-white/60 hover:text-white hover:bg-white/[0.1] transition-all z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <motion.div
              key={selectedItem.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`w-full rounded-3xl overflow-hidden bg-gradient-to-br ${selectedItem.gradient} border border-white/[0.06] ${
                  selectedItem.span === "row-span-2" ? "aspect-[3/4]" : "aspect-video"
                } relative`}
              >
                {selectedItem.image ? (
                  <Image
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    fill
                    sizes="80vw"
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ImageIcon className="w-24 h-24 text-white/10" />
                  </div>
                )}
              </div>

              <div className="mt-6 text-center">
                <h2 className="text-2xl font-bold text-white mb-2">
                  {selectedItem.title}
                </h2>
                <div className="flex items-center justify-center gap-3">
                  <span className="px-4 py-1.5 rounded-full bg-[#D4A843]/10 border border-[#D4A843]/20 text-[#D4A843] text-sm">
                    {selectedItem.category}
                  </span>
                  <span className="text-slate-500 text-sm">
                    {selectedIndex + 1} / {filteredItems.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom CTA */}
      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-t from-[#D4A843]/5 via-transparent to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready for Your{" "}
              <span className="bg-gradient-to-r from-[#D4A843] to-[#F5D68A] bg-clip-text text-transparent">
                Transformation
              </span>
              ?
            </h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Book your appointment today and see why hundreds of customers
              trust TrueShine.
            </p>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#D4A843] hover:bg-[#F5D68A] text-[#050816] font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#D4A843]/25 hover:shadow-[#D4A843]/30"
            >
              Book Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
