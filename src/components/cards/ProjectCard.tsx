"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

interface ProjectProps {
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  liveLink?: string;
  githubLink?: string;
}

export default function ProjectCard({
  title,
  description,
  techStack,
  imageUrl,
  liveLink,
  githubLink,
}: ProjectProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group relative overflow-hidden rounded-[4px] p-5 flex flex-col h-full"
      style={{
        background: isLight
          ? "#ffffff"
          : "linear-gradient(180deg, #0d0d10 0%, #070709 100%)",
        border: isLight
          ? "1px solid rgba(15,23,42,0.1)"
          : "1px solid rgba(255,255,255,0.1)",
        boxShadow: isLight
          ? "0 10px 28px rgba(15,23,42,0.06)"
          : "0 12px 32px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.06)",
        transition: "box-shadow 0.3s ease, border-color 0.3s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = isLight
          ? "0 16px 36px rgba(220,38,38,0.14), 0 8px 20px rgba(15,23,42,0.08)"
          : "0 16px 40px rgba(220,38,38,0.2), 0 12px 32px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.08)";
        (e.currentTarget as HTMLElement).style.borderColor =
          "rgba(220,38,38,0.5)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = isLight
          ? "0 10px 28px rgba(15,23,42,0.06)"
          : "0 12px 32px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.06)";
        (e.currentTarget as HTMLElement).style.borderColor = isLight
          ? "rgba(15,23,42,0.1)"
          : "rgba(255,255,255,0.1)";
      }}
    >
      {/* Subtle top-edge crimson accent */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent, #dc2626, transparent)',
        }}
      />

      {/* Image */}
      <div
        className="relative h-48 w-full overflow-hidden rounded-[4px] mb-5 shrink-0"
        style={{
          background: isLight ? "#f1f5f9" : "#121216",
          border: isLight
            ? "1px solid rgba(15,23,42,0.08)"
            : "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div
          className="absolute inset-0"
          style={{
            background: isLight
              ? "linear-gradient(to top, rgba(15,23,42,0.18), transparent)"
              : "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
          }}
        />
      </div>

      {/* Text */}
      <h3
        className="text-xl font-bold mb-2 tracking-tight"
        style={{ color: isLight ? "#0f172a" : "#ffffff" }}
      >
        {title}
      </h3>
      <p
        className="text-sm mb-5 line-clamp-3 leading-relaxed flex-1"
        style={{ color: isLight ? "#475569" : "#94a3b8" }}
      >
        {description}
      </p>

      {/* Tech pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {techStack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 text-xs font-mono font-medium rounded-[4px]"
            style={{
              color: isLight ? "#b91c1c" : "#fca5a5",
              background: isLight ? "#fef2f2" : "#16090b",
              border: "1px solid rgba(220,38,38,0.35)",
            }}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Footer links */}
      <div
        className="flex justify-between items-center pt-4 mt-auto"
        style={{
          borderTop: isLight
            ? "1px solid rgba(15,23,42,0.08)"
            : "1px solid rgba(255,255,255,0.07)",
        }}
      >
        {githubLink ? (
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-sm font-medium text-slate-400 hover:text-red-400 transition-colors duration-200"
          >
            <Code className="w-4 h-4 mr-1.5" />
            Code
          </a>
        ) : (
          <span />
        )}

        {liveLink && (
          <a
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-sm font-medium transition-colors duration-200"
            style={{ color: '#ef4444' }}
          >
            Live Preview
            <ExternalLink className="w-4 h-4 ml-1.5" />
          </a>
        )}
      </div>
    </motion.div>
  );
}

