"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = ["hero", "about", "skills", "journey", "projects", "badges", "contact"];
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.4 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const navLinks = [
    { name: "About", href: "#about", id: "about" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Parcours", href: "#journey", id: "journey" },
    { name: "Portfolio", href: "#projects", id: "projects" },
    { name: "Badges", href: "#badges", id: "badges" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "py-3" : "bg-transparent py-6"
      }`}
      style={isScrolled ? {
        background: isLight ? "rgba(255,255,255,0.92)" : "#070709",
        backdropFilter: isLight ? "blur(12px)" : undefined,
        borderBottom: isLight ? "1px solid rgba(220,38,38,0.2)" : "1px solid rgba(220,38,38,0.35)",
        boxShadow: isLight ? "0 8px 24px rgba(15,23,42,0.08)" : "0 8px 30px rgba(0,0,0,0.85)",
      } : {}}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="group flex items-center">
          <span
            className="font-bold tracking-tight transition-colors text-[1.65rem] sm:text-[2rem]"
            style={{
              color: "#dc2626",
              fontFamily: "var(--font-dancing), cursive",
              lineHeight: 1,
              textShadow: "0 0 20px rgba(220,38,38,0.4)",
            }}
          >
            Amine.J
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-sm font-medium transition-colors group"
            >
              <span
                className="transition-colors duration-300"
                style={{
                  color: activeSection === link.id ? "#ef4444" : isLight ? "#475569" : "#9ca3af",
                }}
                onMouseEnter={(e) => { if (activeSection !== link.id) (e.target as HTMLElement).style.color = "#ef4444"; }}
                onMouseLeave={(e) => { if (activeSection !== link.id) (e.target as HTMLElement).style.color = isLight ? "#475569" : "#9ca3af"; }}
              >
                {link.name}
              </span>
              {activeSection === link.id && (
                <motion.span
                  layoutId="navbar-underline"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full"
                  style={{ background: "linear-gradient(90deg, #dc2626, #ef4444)" }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
          <div className="flex items-center gap-3 ml-2">
            <motion.button
              type="button"
              onClick={(e) => toggleTheme(e)}
              aria-label={isLight ? "Activer le mode sombre" : "Activer le mode clair"}
              title={isLight ? "Mode sombre" : "Mode clair"}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.88, rotate: 20 }}
              className="p-2 cursor-pointer bg-transparent border-0 flex items-center justify-center"
              style={{
                color: isLight ? "#dc2626" : "#fca5a5",
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isLight ? "moon" : "sun"}
                  initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex"
                >
                  {isLight ? <Moon size={18} /> : <Sun size={18} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
            <a
              href="/cv_amine_jhilel.pdf"
              download="cv_amine_jhilel.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-[4px] text-sm font-bold transition-all duration-300 hover:opacity-90"
              style={{
                color: isLight ? "#dc2626" : "#fca5a5",
                background: isLight ? "#ffffff" : "#0b0b0e",
                border: isLight ? "1px solid rgba(220,38,38,0.3)" : "1px solid rgba(239,68,68,0.35)",
              }}
            >
              Télécharger CV
            </a>
            <a
              href="#contact"
              className="px-5 py-2 rounded-[4px] text-sm font-bold transition-all duration-300 hover:bg-[#991b1b]"
              style={{
                background: "#7f1d1d",
                border: "1px solid rgba(239,68,68,0.6)",
                color: "#ffffff",
                boxShadow: "0 4px 16px rgba(220,38,38,0.28)",
              }}
            >
              Hire Me
            </a>
          </div>
        </nav>

        {/* Mobile Menu & Theme Controls */}
        <div className="md:hidden flex items-center gap-2">
          <motion.button
            type="button"
            onClick={(e) => toggleTheme(e)}
            aria-label={isLight ? "Activer le mode sombre" : "Activer le mode clair"}
            whileTap={{ scale: 0.88, rotate: 20 }}
            className="p-2 cursor-pointer bg-transparent border-0 flex items-center justify-center"
            style={{
              color: isLight ? "#dc2626" : "#fca5a5",
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isLight ? "moon-m" : "sun-m"}
                initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex"
              >
                {isLight ? <Moon size={19} /> : <Sun size={19} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="p-2 -mr-2 rounded-[4px] hover:text-white transition-colors"
            style={{ color: "#ef4444" }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 shadow-2xl p-5 sm:p-6 flex flex-col gap-3"
          style={{
            background: isLight ? "#ffffff" : "#070709",
            borderBottom: isLight ? "1px solid rgba(220,38,38,0.2)" : "1px solid rgba(220,38,38,0.35)",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-medium py-2.5 border-b transition-colors text-sm"
              style={{
                borderColor: "rgba(220,38,38,0.15)",
                color: activeSection === link.id ? "#ef4444" : isLight ? "#475569" : "#9ca3af",
              }}
            >
              {link.name}
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href="/cv_amine_jhilel.pdf"
              download="cv_amine_jhilel.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-[4px] text-xs font-bold text-center transition-colors"
              style={{
                color: "#fca5a5",
                background: "#0b0b0e",
                border: "1px solid rgba(239,68,68,0.35)",
              }}
            >
              Télécharger CV
            </a>
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-[4px] text-xs font-bold text-center text-white transition-colors"
              style={{
                background: "#7f1d1d",
                border: "1px solid rgba(239,68,68,0.6)",
              }}
            >
              Hire Me
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
