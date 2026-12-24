"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

interface ShimmerButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  isPrimary?: boolean;
}

export default function ShimmerButton({ href, children, className = "", isPrimary = true }: ShimmerButtonProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const customCss = `
    @property --angle {
      syntax: '<angle>';
      initial-value: 0deg;
      inherits: false;
    }

    @keyframes shimmer-spin {
      to {
        --angle: 360deg;
      }
    }
  `;

  return (
    <div className={`flex items-center justify-center font-sans ${className}`}>
      <style>{customCss}</style>
      <motion.a
        href={href}
        className={`relative inline-flex items-center justify-center p-[1.5px] rounded-[4px] overflow-hidden group ${
          isPrimary ? "bg-red-950/40" : "bg-red-950/20"
        }`}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `conic-gradient(from var(--angle), transparent 25%, ${isPrimary ? '#ef4444' : '#dc2626'}, transparent 50%)`,
            animation: "shimmer-spin 2.5s linear infinite",
          }}
        />
        <span
          className={`relative z-10 inline-flex items-center justify-center w-full h-full px-8 py-3 rounded-[4px] transition-colors duration-300 font-bold ${
            isPrimary 
              ? isLight
                ? "bg-[#dc2626] group-hover:bg-[#b91c1c]"
                : "bg-[#7f1d1d] group-hover:bg-[#991b1b]"
              : isLight
              ? "bg-white group-hover:bg-red-50"
              : "bg-[#0a0a0c] group-hover:bg-[#160808]"
          }`}
          style={{
            color: isPrimary ? "#ffffff" : isLight ? "#b91c1c" : "#fca5a5",
            boxShadow: isPrimary ? "0 8px 24px rgba(220,38,38,0.35)" : "none"
          }}
        >
          {children}
        </span>
      </motion.a>
    </div>
  );
}
