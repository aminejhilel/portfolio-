"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import ShimmerButton from "../ui/ShimmerButton";
import { ArrowRight, GraduationCap } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const ParticleRays = dynamic(() => import("../ParticleRays"), { ssr: false });
const WarpText = dynamic(() => import("../WarpText"), { ssr: false });
const StrokeText = dynamic(() => import("../StrokeText"), { ssr: false });

const TECH_HIGHLIGHTS = ["Next.js", "React", "TypeScript", "UI / UX"];

export default function Hero() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 pt-24 pb-20 sm:pt-28 sm:pb-20 transition-colors duration-300"
      style={{
        background: isLight ? "#f8fafc" : "#030102",
        color: isLight ? "#0f172a" : "#ffffff",
      }}
    >
      {/* Light Mode: Crisp architectural dot grid + subtle crimson aura */}
      {isLight && (
        <>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(rgba(15, 23, 42, 0.09) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage:
                "radial-gradient(ellipse 80% 70% at 50% 42%, #000 35%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 80% 70% at 50% 42%, #000 35%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 65% 50% at 50% 34%, rgba(220, 38, 38, 0.09) 0%, rgba(244, 63, 94, 0.03) 48%, transparent 78%)",
            }}
          />
        </>
      )}

      {/* ParticleRays WebGL2 volumetric light & dust background */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
          isLight ? "opacity-25" : "opacity-100"
        }`}
      >
        <ParticleRays
          color="#dc2626"
          particleColor={isLight ? "#dc2626" : "#ff9270"}
          intensity={isLight ? 0.38 : 1.12}
          spread={1.15}
          length={1.08}
          originX={0.5}
          rayCount={12}
          particleCount={isLight ? 4500 : 16500}
          particleSize={1}
          speed={0.9}
          sparkle={isLight ? 0.6 : 1.15}
          hoverRadius={0.18}
          rippleStrength={1}
          intro={true}
          introDuration={1.6}
        />
      </div>

      {/* Atmospheric vignette & seamless bottom transition */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isLight
            ? "radial-gradient(ellipse 75% 60% at 50% 42%, transparent 30%, rgba(248,250,252,0.75) 100%)"
            : "radial-gradient(ellipse 75% 60% at 50% 42%, transparent 25%, rgba(0,0,0,0.78) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
        style={{
          background: isLight
            ? "linear-gradient(to bottom, transparent 0%, #f8fafc 100%)"
            : "linear-gradient(to bottom, transparent 0%, #000000 100%)",
        }}
      />

      <motion.div
        className="relative z-10 w-full flex flex-col items-center justify-center text-center max-w-4xl mx-auto gap-4 sm:gap-6"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Status / Education Badge */}
        <motion.div
          className="hidden md:block"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div
            className="relative inline-flex items-center rounded-[4px] overflow-hidden text-xs font-mono tracking-wide"
            style={{
              background: isLight
                ? "#ffffff"
                : "linear-gradient(180deg, #131115 0%, #09080a 100%)",
              border: isLight
                ? "1px solid rgba(220, 38, 38, 0.25)"
                : "1px solid rgba(255, 255, 255, 0.12)",
              boxShadow: isLight
                ? "0 8px 24px rgba(15, 23, 42, 0.08)"
                : "0 10px 28px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
            }}
          >
            {/* Top crimson specular edge */}
            <div
              className="absolute top-0 left-0 right-0 h-[1.5px] pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, #ef4444 0%, rgba(220,38,38,0.4) 55%, transparent 100%)",
              }}
            />

            {/* Left icon + live indicator segment */}
            <span
              className="inline-flex items-center gap-2 px-2.5 py-1.5"
              style={{
                background: isLight ? "#fef2f2" : "#190a0d",
                borderRight: isLight
                  ? "1px solid rgba(220, 38, 38, 0.18)"
                  : "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
              </span>
              <GraduationCap className="w-3.5 h-3.5 text-red-500" />
            </span>

            {/* Right label segment */}
            <span
              className="px-3.5 py-1.5"
              style={{ color: isLight ? "#475569" : "#d4d4d8" }}
            >
              Étudiant en Licence à{" "}
              <span
                className="font-semibold"
                style={{ color: isLight ? "#0f172a" : "#ffffff" }}
              >
                SupMTI
              </span>
            </span>
          </div>
        </motion.div>

        {/* Main 3D Display Name */}
        <motion.div
          className="relative w-full max-w-4xl flex items-center justify-center my-1 select-none"
          style={{ fontFamily: "var(--font-anton), sans-serif" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Subtle ambient glow behind the title */}
          <div
            className="absolute inset-x-12 top-1/2 -translate-y-1/2 h-28 rounded-full blur-3xl pointer-events-none opacity-45"
            style={{
              background:
                "radial-gradient(circle, rgba(220,38,38,0.45) 0%, transparent 70%)",
            }}
          />
          <WarpText
            text="AMINE JHILEL"
            color={isLight ? "#dc2626" : "#ffffff"}
            fontSize="clamp(2.5rem, 10vw, 6.8rem)"
            fontWeight={400}
            fontFamily="var(--font-anton), sans-serif"
            letterSpacing="0.04em"
            chromatic={0.35}
            lens="bulge"
            className="w-full h-24 sm:h-32 md:h-40"
          />
        </motion.div>

        {/* Role Subtitle */}
        <motion.div
          className="w-full max-w-3xl h-10 sm:h-12 md:h-14 flex items-center justify-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          <StrokeText
            text="FULL-STACK DEVELOPER  •  UI & UX DESIGNER"
            strokeColor={isLight ? "#000000" : "#ef4444"}
            fillColor={isLight ? "#000000" : "#ef4444"}
            strokeWidth={1.1}
            drawDuration={1.8}
            fillDelay={0.15}
            stagger={0.03}
            trigger="loop"
            fillMode="wipe"
            wipeFrom="left"
            fontSize={28}
            fontWeight={700}
            letterSpacing={3}
            className="w-full h-full"
          />
        </motion.div>

        {/* Hairline Gradient Divider */}
        <motion.div
          className="w-24 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(239,68,68,0.75), transparent)",
          }}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.48 }}
        />

        {/* Description */}
        <motion.p
          className="text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl font-normal"
          style={{ color: isLight ? "#475569" : "rgba(212,212,216,0.9)" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
        >
          <span
            className="font-semibold"
            style={{ color: isLight ? "#0f172a" : "#ffffff" }}
          >
            Développement web &amp; Design d&apos;interfaces.
          </span>{" "}
          Je conçois des expériences numériques modernes, rapides et soignées — de
          l&apos;architecture back-end aux micro-interactions front-end.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2 w-full sm:w-auto max-w-xs sm:max-w-none"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.68 }}
        >
          <ShimmerButton href="#projects" isPrimary={true} className="w-full sm:w-auto">
            <span className="inline-flex items-center gap-2">
              Découvrir mes projets
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </ShimmerButton>
          <a
            href="#about"
            className="w-full sm:w-auto px-7 py-3 rounded-[4px] text-sm font-semibold transition-all duration-300 hover:border-red-500/60 text-center"
            style={{
              background: isLight ? "#ffffff" : "#0c0c0f",
              color: isLight ? "#0f172a" : "#e4e4e7",
              border: isLight
                ? "1px solid rgba(15, 23, 42, 0.14)"
                : "1px solid rgba(255, 255, 255, 0.14)",
              boxShadow: isLight
                ? "0 4px 14px rgba(15, 23, 42, 0.06)"
                : "0 4px 16px rgba(0, 0, 0, 0.5)",
            }}
          >
            En savoir plus →
          </a>
        </motion.div>

        {/* Tech Stack Pills */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 pt-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85 }}
        >
          {TECH_HIGHLIGHTS.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-[4px] text-[11px] font-mono tracking-wider"
              style={{
                background: isLight ? "#ffffff" : "#0b0b0e",
                color: isLight ? "#334155" : "#d4d4d8",
                border: isLight
                  ? "1px solid rgba(15, 23, 42, 0.1)"
                  : "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Défiler vers la section À propos"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 group"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.15 }}
      >
        <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-zinc-500 group-hover:text-red-400 transition-colors">
          Scroll
        </span>
        <motion.div
          className="w-px h-7"
          style={{
            background:
              "linear-gradient(to bottom, rgba(239,68,68,0.7), transparent)",
          }}
          animate={{ scaleY: [1, 0.45, 1], opacity: [0.85, 0.4, 0.85] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.a>
    </section>
  );
}
