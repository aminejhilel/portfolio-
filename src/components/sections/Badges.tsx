"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  ShieldCheck,
  Code2,
  CheckCircle2,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const CREDLY_URL =
  "https://www.credly.com/users/amine-jhilel/edit/badges/credly";

type IssuerFilter = "all" | "ibm" | "cisco";

interface BadgeItem {
  id: string;
  title: string;
  issuer: "IBM SkillsBuild" | "Cisco Networking Academy";
  issuerKey: "ibm" | "cisco";
  category: string;
  imageUrl: string;
  featured?: boolean;
}

const BADGES: BadgeItem[] = [
  {
    id: "ibm-cybersecurity-certificate",
    title: "IBM SkillsBuild Cybersecurity Certificate",
    issuer: "IBM SkillsBuild",
    issuerKey: "ibm",
    category: "Certification Complète",
    imageUrl: "/badges/ibm-cybersecurity-certificate.png",
    featured: true,
  },
  {
    id: "cisco-js-essentials-1",
    title: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy",
    issuerKey: "cisco",
    category: "Développement",
    imageUrl: "/badges/cisco-javascript-essentials-1.png",
    featured: true,
  },
  {
    id: "ibm-cloud-security",
    title: "Cloud Security",
    issuer: "IBM SkillsBuild",
    issuerKey: "ibm",
    category: "Sécurité Cloud",
    imageUrl: "/badges/ibm-cloud-security.png",
  },
  {
    id: "ibm-secops",
    title: "Security Operations and Management",
    issuer: "IBM SkillsBuild",
    issuerKey: "ibm",
    category: "SecOps",
    imageUrl: "/badges/ibm-security-operations.png",
  },
  {
    id: "ibm-sys-net-security",
    title: "System and Network Security",
    issuer: "IBM SkillsBuild",
    issuerKey: "ibm",
    category: "Réseaux & Systèmes",
    imageUrl: "/badges/ibm-system-network-security.png",
  },
  {
    id: "ibm-grc-privacy",
    title: "Governance, Risk, Compliance, and Data Privacy",
    issuer: "IBM SkillsBuild",
    issuerKey: "ibm",
    category: "GRC & Conformité",
    imageUrl: "/badges/ibm-grc-data-privacy.png",
  },
  {
    id: "ibm-vuln-mgmt",
    title: "Vulnerability Management",
    issuer: "IBM SkillsBuild",
    issuerKey: "ibm",
    category: "Gestion des Vulnérabilités",
    imageUrl: "/badges/ibm-vulnerability-management.png",
  },
  {
    id: "ibm-incident-response",
    title: "Incident Response and Systems Forensics",
    issuer: "IBM SkillsBuild",
    issuerKey: "ibm",
    category: "Forensics & Réponse",
    imageUrl: "/badges/ibm-incident-response-forensics.png",
  },
];

const FILTERS: { key: IssuerFilter; label: string; count: number }[] = [
  { key: "all", label: "Tous", count: BADGES.length },
  {
    key: "ibm",
    label: "IBM SkillsBuild",
    count: BADGES.filter((b) => b.issuerKey === "ibm").length,
  },
  {
    key: "cisco",
    label: "Cisco",
    count: BADGES.filter((b) => b.issuerKey === "cisco").length,
  },
];

export default function Badges() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [filter, setFilter] = useState<IssuerFilter>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(4);
  const [isPaused, setIsPaused] = useState(false);

  const visibleBadges =
    filter === "all"
      ? BADGES
      : BADGES.filter((badge) => badge.issuerKey === filter);

  // Responsive cards per view
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(4);
      }
    };
    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  const maxIndex = Math.max(0, visibleBadges.length - cardsPerView);

  // Clamp index when filter or viewport changes
  const safeIndex = Math.min(currentIndex, maxIndex);

  const handleNext = useCallback(() => {
    if (maxIndex === 0) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    if (maxIndex === 0) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const handleFilterChange = (nextFilter: IssuerFilter) => {
    setFilter(nextFilter);
    setCurrentIndex(0);
  };

  // Auto-play slider
  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    const timer = setInterval(handleNext, 3500);
    return () => clearInterval(timer);
  }, [isPaused, maxIndex, handleNext]);

  const stepPercent = 100 / cardsPerView;

  return (
    <section
      id="badges"
      className="py-16 sm:py-24 relative overflow-hidden transition-colors duration-300"
      style={{
        background: isLight ? "#f8fafc" : "#000000",
        color: isLight ? "#0f172a" : "#ffffff",
      }}
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[15%] left-[-5%] w-[420px] h-[420px] bg-red-950/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[360px] h-[360px] bg-rose-950/20 rounded-full blur-[110px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10 w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 sm:mb-12"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm font-bold tracking-widest text-red-500">
              05.
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              Certifications &amp; Badges
            </h2>
          </div>
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(to right, rgba(220,38,38,0.6), transparent)",
            }}
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
            <p className="text-slate-400 text-sm md:text-base max-w-2xl">
              Certifications vérifiées en cybersécurité, opérations réseau et
              développement JavaScript délivrées par IBM SkillsBuild et Cisco
              Networking Academy.
            </p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {FILTERS.map((f) => {
                const active = filter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => handleFilterChange(f.key)}
                    className="px-3.5 py-1.5 rounded-[4px] text-xs font-mono font-semibold transition-all duration-200 cursor-pointer"
                    style={{
                      background: active
                        ? "#7f1d1d"
                        : isLight
                        ? "#ffffff"
                        : "#0b0b0e",
                      border: active
                        ? "1px solid rgba(239,68,68,0.65)"
                        : isLight
                        ? "1px solid rgba(15,23,42,0.12)"
                        : "1px solid rgba(255,255,255,0.1)",
                      color: active ? "#ffffff" : isLight ? "#475569" : "#9ca3af",
                      boxShadow: active
                        ? "0 4px 14px rgba(220,38,38,0.25)"
                        : "none",
                    }}
                  >
                    {f.label}{" "}
                    <span
                      className="ml-1 opacity-75"
                      style={{ color: active ? "#fecaca" : "#ef4444" }}
                    >
                      ({f.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Animated Slider */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Slider Viewport */}
          <div className="overflow-hidden -mx-2.5 px-0.5 py-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={filter}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <motion.div
                  className="flex"
                  animate={{ x: `-${safeIndex * stepPercent}%` }}
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 28,
                    mass: 0.9,
                  }}
                >
                  {visibleBadges.map((badge, index) => {
                    const Icon =
                      badge.issuerKey === "cisco" ? Code2 : ShieldCheck;
                    return (
                      <div
                        key={badge.id}
                        className="shrink-0 px-2.5"
                        style={{ width: `${stepPercent}%` }}
                      >
                        <motion.a
                          href={CREDLY_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          initial={{ opacity: 0, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.35, delay: index * 0.04 }}
                          whileHover={{ y: -6 }}
                          className="group relative h-full text-left rounded-[4px] p-4 transition-colors duration-300 flex flex-col justify-between cursor-pointer"
                          style={{
                            background: isLight
                              ? "#ffffff"
                              : "linear-gradient(145deg, rgba(16, 6, 8, 0.92) 0%, rgba(7, 7, 9, 0.98) 100%)",
                            border: badge.featured
                              ? "1px solid rgba(220,38,38,0.45)"
                              : isLight
                              ? "1px solid rgba(15,23,42,0.1)"
                              : "1px solid rgba(255,255,255,0.08)",
                            boxShadow: isLight
                              ? "0 8px 24px rgba(15,23,42,0.06)"
                              : "0 8px 28px rgba(0,0,0,0.45)",
                          }}
                        >
                          {/* Hover glow border */}
                          <div
                            className="pointer-events-none absolute inset-0 rounded-[4px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            style={{
                              border: "1px solid rgba(239,68,68,0.65)",
                              boxShadow: "0 0 26px rgba(220,38,38,0.22)",
                            }}
                          />

                          <div>
                            {/* Badge Image Frame */}
                            <div
                              className="relative w-full aspect-square rounded-[4px] overflow-hidden mb-4 flex items-center justify-center p-2"
                              style={{
                                background: isLight ? "#f1f5f9" : "#050507",
                                border: isLight
                                  ? "1px solid rgba(15,23,42,0.08)"
                                  : "1px solid rgba(255,255,255,0.06)",
                              }}
                            >
                              <Image
                                src={badge.imageUrl}
                                alt={badge.title}
                                width={400}
                                height={400}
                                className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                              />
                            </div>

                            {/* Issuer Tag */}
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span
                                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[11px] font-mono font-semibold"
                                style={{
                                  background: isLight
                                    ? "rgba(220,38,38,0.08)"
                                    : "rgba(220,38,38,0.12)",
                                  border: "1px solid rgba(220,38,38,0.3)",
                                  color: isLight ? "#b91c1c" : "#fca5a5",
                                }}
                              >
                                <Icon className="w-3 h-3 text-red-500" />
                                {badge.issuer}
                              </span>
                            </div>

                            {/* Title */}
                            <h3
                              className="text-sm sm:text-base font-bold leading-snug transition-colors"
                              style={{
                                color: isLight ? "#0f172a" : "#ffffff",
                              }}
                            >
                              {badge.title}
                            </h3>
                          </div>

                          {/* Footer metadata */}
                          <div
                            className="mt-4 pt-3 flex items-center justify-between text-xs"
                            style={{
                              borderTop: isLight
                                ? "1px solid rgba(15,23,42,0.08)"
                                : "1px solid rgba(255,255,255,0.06)",
                              color: isLight ? "#475569" : "#94a3b8",
                            }}
                          >
                            <span>{badge.category}</span>
                            <span className="inline-flex items-center gap-1 text-red-600 dark:text-red-400 font-medium group-hover:text-red-500 transition-colors">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Credly
                              <ExternalLink className="w-3 h-3 opacity-80" />
                            </span>
                          </div>
                        </motion.a>
                      </div>
                    );
                  })}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Controls & Pagination */}
          {maxIndex > 0 && (
            <div className="mt-6 flex items-center justify-between gap-4">
              {/* Pagination Dots */}
              <div className="flex items-center gap-2">
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Slide ${idx + 1}`}
                      onClick={() => setCurrentIndex(idx)}
                      className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                      style={{
                        width: isActive ? "28px" : "8px",
                        background: isActive
                          ? "linear-gradient(90deg, #dc2626, #ef4444)"
                          : "rgba(255,255,255,0.2)",
                        boxShadow: isActive
                          ? "0 0 10px rgba(220,38,38,0.6)"
                          : "none",
                      }}
                    />
                  );
                })}
              </div>

              {/* Prev / Next Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Badge précédent"
                  onClick={handlePrev}
                  className="p-2 rounded-[4px] transition-all duration-200 hover:bg-[#14080a] cursor-pointer"
                  style={{
                    background: isLight ? "#ffffff" : "#0b0b0e",
                    border: isLight
                      ? "1px solid rgba(220,38,38,0.3)"
                      : "1px solid rgba(239,68,68,0.35)",
                    color: isLight ? "#dc2626" : "#fca5a5",
                  }}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Badge suivant"
                  onClick={handleNext}
                  className="p-2 rounded-[4px] transition-all duration-200 hover:bg-[#991b1b] cursor-pointer"
                  style={{
                    background: "#7f1d1d",
                    border: "1px solid rgba(239,68,68,0.6)",
                    color: "#ffffff",
                  }}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
