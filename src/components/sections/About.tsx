"use client";

import { motion } from "framer-motion";
import { User, Zap, Code2, Sparkles } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import dynamic from "next/dynamic";

const Lanyard = dynamic(() => import("@/components/Lanyard"), { ssr: false });

export default function About() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="about"
      className="py-16 sm:py-24 relative overflow-hidden transition-colors duration-300"
      style={{
        background: isLight ? "#f8fafc" : "#000000",
        color: isLight ? "#0f172a" : "#ffffff",
      }}
    >
      {/* Decorative blobs in Dark Red */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className={`absolute top-[20%] left-[-8%] w-[480px] h-[480px] rounded-full blur-[130px] ${
            isLight ? "bg-red-500/10" : "bg-red-950/20"
          }`}
        />
        <div
          className={`absolute bottom-[10%] right-[-5%] w-[350px] h-[350px] rounded-full blur-[110px] ${
            isLight ? "bg-rose-500/10" : "bg-rose-950/20"
          }`}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 sm:mb-14 w-full"
        >
          <div className="flex items-center gap-3 mb-2">
            <span
              className="text-sm font-bold tracking-widest font-mono"
              style={{ color: "#ef4444" }}
            >
              01.
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight"
              style={{ color: isLight ? "#0f172a" : "#ffffff" }}
            >
              À propos de Moi
            </h2>
          </div>
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(to right, rgba(220,38,38,0.65), transparent)",
            }}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Sharp Editorial Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <div
              className="relative overflow-hidden rounded-none p-6 sm:p-8 transition-all duration-300"
              style={{
                background: isLight
                  ? "#ffffff"
                  : "linear-gradient(145deg, rgba(16, 6, 8, 0.92) 0%, rgba(7, 7, 9, 0.98) 100%)",
                borderTop: isLight
                  ? "1px solid rgba(15, 23, 42, 0.08)"
                  : "1px solid rgba(255, 255, 255, 0.08)",
                borderRight: isLight
                  ? "1px solid rgba(15, 23, 42, 0.08)"
                  : "1px solid rgba(255, 255, 255, 0.08)",
                borderBottom: isLight
                  ? "1px solid rgba(15, 23, 42, 0.08)"
                  : "1px solid rgba(255, 255, 255, 0.08)",
                borderLeft: "3px solid #dc2626",
                boxShadow: isLight
                  ? "0 14px 36px rgba(15, 23, 42, 0.06)"
                  : "0 16px 40px rgba(0, 0, 0, 0.55)",
              }}
            >
              {/* Top Specular Line */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
                style={{
                  background:
                    "linear-gradient(90deg, #dc2626, transparent 70%)",
                }}
              />

              {/* Eyebrow Tag */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none text-[11px] font-mono font-semibold tracking-widest uppercase mb-5"
                style={{
                  background: isLight ? "#fef2f2" : "rgba(220,38,38,0.14)",
                  border: "1px solid rgba(220,38,38,0.35)",
                  color: isLight ? "#b91c1c" : "#fca5a5",
                }}
              >
                <Code2 className="w-3.5 h-3.5 text-red-500" />
                <span>Profil &amp; Approche</span>
              </div>

              <h3
                className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-5 tracking-tight leading-snug"
                style={{ color: isLight ? "#0f172a" : "#ffffff" }}
              >
                Développeur{" "}
                <span className="text-red-600 dark:text-red-500">Full-Stack</span>{" "}
                &amp; Designer UI/UX
              </h3>

              <div className="space-y-4 mb-7">
                <p
                  className="text-sm sm:text-base md:text-[17px] leading-relaxed"
                  style={{ color: isLight ? "#334155" : "#cbd5e1" }}
                >
                  Je suis{" "}
                  <span
                    className="font-semibold"
                    style={{ color: isLight ? "#0f172a" : "#ffffff" }}
                  >
                    Amine Jhilel
                  </span>
                  , passionné par la création d&apos;expériences numériques
                  immersives. Mon approche combine une expertise technique solide
                  avec une sensibilité aiguë pour le design.
                </p>
                <p
                  className="text-sm sm:text-base md:text-[17px] leading-relaxed"
                  style={{ color: isLight ? "#475569" : "#94a3b8" }}
                >
                  Que ce soit pour concevoir une architecture backend complexe ou
                  pour peaufiner les micro-interactions d&apos;une interface
                  utilisateur, je m&apos;efforce toujours de livrer des produits
                  de haute qualité.
                </p>
              </div>

              {/* Stats Grid */}
              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-5"
                style={{
                  borderTop: isLight
                    ? "1px solid rgba(15, 23, 42, 0.08)"
                    : "1px solid rgba(255, 255, 255, 0.07)",
                }}
              >
                {/* Expérience card */}
                <motion.div
                  whileHover={{ y: -2 }}
                  className="flex items-center gap-3.5 px-4 py-3.5 rounded-none transition-all duration-200"
                  style={{
                    background: isLight ? "#f8fafc" : "#0b0b0e",
                    borderTop: isLight
                      ? "1px solid rgba(15, 23, 42, 0.08)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    borderRight: isLight
                      ? "1px solid rgba(15, 23, 42, 0.08)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    borderBottom: isLight
                      ? "1px solid rgba(15, 23, 42, 0.08)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    borderLeft: "2px solid #dc2626",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-none flex items-center justify-center shrink-0"
                    style={{
                      background: isLight ? "#fef2f2" : "#160a0c",
                      border: "1px solid rgba(220,38,38,0.35)",
                    }}
                  >
                    <User className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <div
                      className="text-[11px] font-mono uppercase tracking-wider"
                      style={{ color: isLight ? "#64748b" : "#94a3b8" }}
                    >
                      Expérience
                    </div>
                    <div
                      className="text-base font-bold"
                      style={{ color: isLight ? "#0f172a" : "#ffffff" }}
                    >
                      1+ An
                    </div>
                  </div>
                </motion.div>

                {/* Projets card */}
                <motion.div
                  whileHover={{ y: -2 }}
                  className="flex items-center gap-3.5 px-4 py-3.5 rounded-none transition-all duration-200"
                  style={{
                    background: isLight ? "#f8fafc" : "#0b0b0e",
                    borderTop: isLight
                      ? "1px solid rgba(15, 23, 42, 0.08)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    borderRight: isLight
                      ? "1px solid rgba(15, 23, 42, 0.08)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    borderBottom: isLight
                      ? "1px solid rgba(15, 23, 42, 0.08)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    borderLeft: "2px solid #dc2626",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-none flex items-center justify-center shrink-0"
                    style={{
                      background: isLight ? "#fef2f2" : "#160a0c",
                      border: "1px solid rgba(220,38,38,0.35)",
                    }}
                  >
                    <Zap className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <div
                      className="text-[11px] font-mono uppercase tracking-wider"
                      style={{ color: isLight ? "#64748b" : "#94a3b8" }}
                    >
                      Projets
                    </div>
                    <div
                      className="text-base font-bold"
                      style={{ color: isLight ? "#0f172a" : "#ffffff" }}
                    >
                      10+ Complétés
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Profile Photo with Interactive Lanyard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div
              className="relative h-[380px] sm:h-[440px] lg:h-[500px] w-full max-w-[340px] sm:max-w-[380px] mx-auto rounded-none overflow-hidden"
              style={{
                background: isLight
                  ? "radial-gradient(circle at 50% 45%, rgba(220,38,38,0.06) 0%, rgba(255,255,255,0.7) 75%)"
                  : "radial-gradient(circle at 50% 45%, rgba(220,38,38,0.12) 0%, rgba(7,7,9,0.5) 75%)",
                border: isLight
                  ? "1px solid rgba(15, 23, 42, 0.08)"
                  : "1px solid rgba(255, 255, 255, 0.07)",
              }}
            >
              {/* Subtle Corner Markers */}
              <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-red-600/70" />
              <span className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-red-600/70" />
              <span className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-red-600/70" />
              <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-red-600/70" />

              {/* Interactive Badge Label */}
              <div
                className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono tracking-widest uppercase"
                style={{
                  background: isLight
                    ? "rgba(255,255,255,0.9)"
                    : "rgba(10,10,12,0.85)",
                  border: "1px solid rgba(220,38,38,0.3)",
                  color: isLight ? "#b91c1c" : "#fca5a5",
                }}
              >
                <Sparkles className="w-3 h-3 text-red-500" />
                <span>Interactive ID</span>
              </div>

              <Lanyard
                frontImage="/amine-profile.jpg"
                imageFit="cover"
                cardColor="#140404"
                finish="glossy"
                orientation="portrait"
                size={0.62}
                anchor="center"
                strapLength={0.45}
                strapColor="#dc2626"
                metal="silver"
                gravity={1}
                damping={0.55}
                elasticity={0.45}
                breeze={0.3}
                interactive={true}
                intro={true}
                style={{ width: "100%", height: "100%" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
