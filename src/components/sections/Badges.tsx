"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Award, ShieldCheck, Code2, X, CheckCircle2 } from "lucide-react";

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
  const [filter, setFilter] = useState<IssuerFilter>("all");
  const [selectedBadge, setSelectedBadge] = useState<BadgeItem | null>(null);

  const visibleBadges =
    filter === "all"
      ? BADGES
      : BADGES.filter((badge) => badge.issuerKey === filter);

  return (
    <section
      id="badges"
      className="py-16 sm:py-24 text-white relative overflow-hidden"
      style={{ background: "#000000" }}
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
                    onClick={() => setFilter(f.key)}
                    className="px-3.5 py-1.5 rounded-[4px] text-xs font-mono font-semibold transition-all duration-200 cursor-pointer"
                    style={{
                      background: active ? "#7f1d1d" : "#0b0b0e",
                      border: active
                        ? "1px solid rgba(239,68,68,0.65)"
                        : "1px solid rgba(255,255,255,0.1)",
                      color: active ? "#ffffff" : "#9ca3af",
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

        {/* Badges Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleBadges.map((badge, index) => {
              const Icon =
                badge.issuerKey === "cisco" ? Code2 : ShieldCheck;
              return (
                <motion.button
                  key={badge.id}
                  layout
                  type="button"
                  onClick={() => setSelectedBadge(badge)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className="group relative text-left rounded-[4px] p-4 transition-all duration-300 flex flex-col justify-between cursor-pointer hover:-translate-y-1"
                  style={{
                    background:
                      "linear-gradient(145deg, rgba(16, 6, 8, 0.92) 0%, rgba(7, 7, 9, 0.98) 100%)",
                    border: badge.featured
                      ? "1px solid rgba(220,38,38,0.45)"
                      : "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 8px 28px rgba(0,0,0,0.45)",
                  }}
                >
                  {/* Hover glow border */}
                  <div
                    className="pointer-events-none absolute inset-0 rounded-[4px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      border: "1px solid rgba(239,68,68,0.6)",
                      boxShadow: "0 0 24px rgba(220,38,38,0.18)",
                    }}
                  />

                  <div>
                    {/* Badge Image Frame */}
                    <div
                      className="relative w-full aspect-square rounded-[4px] overflow-hidden mb-4 flex items-center justify-center p-2"
                      style={{
                        background: "#050507",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <Image
                        src={badge.imageUrl}
                        alt={badge.title}
                        width={400}
                        height={400}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    {/* Issuer & Category */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[11px] font-mono font-semibold"
                        style={{
                          background: "rgba(220,38,38,0.12)",
                          border: "1px solid rgba(220,38,38,0.3)",
                          color: "#fca5a5",
                        }}
                      >
                        <Icon className="w-3 h-3 text-red-400" />
                        {badge.issuer}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-sm sm:text-base font-bold text-white leading-snug group-hover:text-red-100 transition-colors">
                      {badge.title}
                    </h3>
                  </div>

                  {/* Footer metadata */}
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                    <span>{badge.category}</span>
                    <span className="inline-flex items-center gap-1 text-red-400 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Vérifié
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedBadge && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBadge(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full rounded-[4px] p-5 sm:p-6"
              style={{
                background: "#09090c",
                border: "1px solid rgba(220,38,38,0.45)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.85)",
              }}
            >
              <button
                type="button"
                aria-label="Fermer"
                onClick={() => setSelectedBadge(null)}
                className="absolute top-3 right-3 p-1.5 rounded-[4px] text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full aspect-square rounded-[4px] overflow-hidden mb-4 bg-[#050507] border border-white/10 p-3 flex items-center justify-center">
                <Image
                  src={selectedBadge.imageUrl}
                  alt={selectedBadge.title}
                  width={600}
                  height={600}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex items-center gap-2 mb-2">
                <Award className="w-4 h-4 text-red-500" />
                <span className="text-xs font-mono text-red-400 uppercase tracking-wider">
                  {selectedBadge.issuer}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-1">
                {selectedBadge.title}
              </h3>
              <p className="text-xs text-slate-400">
                Catégorie : {selectedBadge.category}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
