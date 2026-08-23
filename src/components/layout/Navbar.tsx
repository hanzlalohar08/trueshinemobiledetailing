"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Phone } from "lucide-react";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { useTheme } from "@/providers/ThemeProvider";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Service Areas", href: "#service-areas" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollY } = useScrollPosition();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();

  const isScrolled = scrollY >= 50;

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((link) => link.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-500 ease-out",
          isScrolled
            ? "backdrop-blur-2xl bg-[#050816]/80 border-b border-[#D4A843]/10 shadow-[0_4px_30px_rgba(212,168,67,0.03)]"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl h-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <Link
              href="/"
              className="relative flex items-center shrink-0 group"
            >
              <div className="relative h-[50px] w-[55px] md:h-[60px] md:w-[66px] lg:h-[70px] lg:w-[77px]">
                <Image
                  src="/logo-cropped.png"
                  alt="TrueShine Mobile Detailing"
                  fill
                  priority
                  sizes="(max-width: 768px) 55px, (max-width: 1024px) 66px, 77px"
                  className="object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() =>
                      setActiveSection(link.href.replace("#", ""))
                    }
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-lg",
                      isActive
                        ? "text-[#D4A843]"
                        : "text-slate-300 hover:text-[#D4A843]"
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-[#D4A843] via-[#F5D68A] to-[#D4A843]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-[#D4A843] hover:border-[#D4A843]/30 hover:bg-[#D4A843]/5 transition-all duration-300 backdrop-blur-sm"
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={theme}
                    initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {theme === "dark" ? (
                      <Sun className="w-4 h-4" />
                    ) : (
                      <Moon className="w-4 h-4" />
                    )}
                  </motion.div>
                </AnimatePresence>
              </button>

              {/* Call Now Button - Desktop */}
              <a
                href="tel:+18042089237"
                className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full border border-[#D4A843]/30 text-[#D4A843] hover:bg-[#D4A843]/10 hover:border-[#D4A843]/50 hover:shadow-[0_0_15px_rgba(212,168,67,0.2)] hover:scale-105 transition-all duration-300 active:scale-95"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>

              {/* Book Now Button - Desktop */}
              <Link
                href="/contact"
                className="hidden lg:inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-full bg-gradient-to-r from-[#D4A843] to-[#B8922A] text-[#050816] shadow-[0_0_20px_rgba(212,168,67,0.3)] hover:shadow-[0_0_30px_rgba(212,168,67,0.5)] hover:scale-105 transition-all duration-300 active:scale-95"
              >
                Book Now
              </Link>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-[#D4A843] hover:bg-white/5 transition-all duration-300"
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={mobileOpen ? "close" : "open"}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {mobileOpen ? (
                      <X className="w-5 h-5" />
                    ) : (
                      <Menu className="w-5 h-5" />
                    )}
                  </motion.div>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute top-0 left-0 right-0 bg-[#050816]/95 backdrop-blur-2xl border-b border-[#D4A843]/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
            >
              <div className="pt-24 pb-8 px-6">
                {/* Nav Links */}
                <nav className="flex flex-col gap-1">
                  {navLinks.map((link, index) => {
                    const isActive =
                      activeSection === link.href.replace("#", "");
                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: index * 0.05,
                          duration: 0.3,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => {
                            setActiveSection(link.href.replace("#", ""));
                            setMobileOpen(false);
                          }}
                          className={cn(
                            "flex items-center px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-300",
                            isActive
                              ? "text-[#D4A843] bg-[#D4A843]/5 border border-[#D4A843]/20"
                              : "text-slate-300 hover:text-[#D4A843] hover:bg-white/5"
                          )}
                        >
                          {link.label}
                          {isActive && (
                            <motion.div
                              layoutId="mobileActiveNav"
                              className="ml-auto w-1.5 h-1.5 rounded-full bg-[#D4A843]"
                              transition={{
                                type: "spring",
                                stiffness: 380,
                                damping: 30,
                              }}
                            />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                {/* Book Now Button - Mobile */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: navLinks.length * 0.05 + 0.1,
                    duration: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-6"
                >
                  <a
                    href="tel:+18042089237"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center w-full gap-2 px-6 py-3.5 text-base font-semibold rounded-full border border-[#D4A843]/30 text-[#D4A843] hover:bg-[#D4A843]/10 hover:border-[#D4A843]/50 transition-all duration-300 active:scale-95"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>

                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="mt-3 flex items-center justify-center w-full gap-2 px-6 py-3.5 text-base font-semibold rounded-full bg-gradient-to-r from-[#D4A843] to-[#B8922A] text-[#050816] shadow-[0_0_20px_rgba(212,168,67,0.3)] hover:shadow-[0_0_30px_rgba(212,168,67,0.5)] transition-all duration-300 active:scale-95"
                  >
                    Book Now
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
