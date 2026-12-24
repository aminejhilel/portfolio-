"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const GithubIcon = ({ className = "w-7 h-7" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ className = "w-7 h-7" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const contactInfo = [
  {
    icon: Mail,
    label: "EMAIL",
    value: "aminejhilel558@gmail.com",
    href: "mailto:aminejhilel558@gmail.com",
  },
  {
    icon: Phone,
    label: "TÉLÉPHONE",
    value: "06 50 47 59 39",
    href: "tel:+212650475939",
  },
];

const socialLinks = [
  {
    icon: GithubIcon,
    label: "GitHub",
    href: "https://github.com/aminejhilel",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/amine-jhilel-040234361/",
  },
];

export default function Contact() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 text-white relative overflow-hidden"
      style={{ background: "#000000" }}
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-5%] left-[50%] -translate-x-1/2 w-[600px] h-[400px] bg-red-950/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[0%] left-[30%] w-[300px] h-[300px] bg-rose-950/20 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10 w-full">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-2">
            <span
              className="text-sm font-bold tracking-widest text-red-500"
            >
              06.
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">Contact</h2>
          </div>
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(to right, rgba(220,38,38,0.6), transparent)",
            }}
          />
          <p className="text-slate-400 mt-4 text-sm">
            N&apos;hésitez pas à me contacter pour discuter d&apos;opportunités !
          </p>
        </motion.div>
      </div>

      <div className="max-w-3xl mx-auto px-4 relative z-10 mt-6 sm:mt-8">
        {/* Contact Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-[4px] p-5 sm:p-8 mb-5 relative overflow-hidden"
          style={{
            background: isLight
              ? "#ffffff"
              : "linear-gradient(180deg, #0d0d10 0%, #070709 100%)",
            border: isLight
              ? "1px solid rgba(15,23,42,0.1)"
              : "1px solid rgba(255,255,255,0.1)",
            boxShadow: isLight
              ? "0 12px 32px rgba(15,23,42,0.06)"
              : "0 16px 40px rgba(0,0,0,0.7)",
          }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-[2px]"
            style={{ background: "linear-gradient(90deg, transparent, rgba(220,38,38,0.6), transparent)" }}
          />
          <h3
            className="text-lg font-semibold text-center mb-6"
            style={{ color: isLight ? "#0f172a" : "#ffffff" }}
          >
            Informations de contact
          </h3>

          <div className="space-y-4">
            {contactInfo.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.1 }}
                whileHover={{ y: -2 }}
                className="flex items-center gap-4 rounded-[4px] px-5 py-4 transition-all duration-200"
                style={{
                  background: isLight ? "#f8fafc" : "#121216",
                  border: isLight
                    ? "1px solid rgba(15,23,42,0.08)"
                    : "1px solid rgba(255,255,255,0.09)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(220,38,38,0.45)";
                  e.currentTarget.style.background = isLight ? "#fef2f2" : "#170b0d";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = isLight
                    ? "rgba(15,23,42,0.08)"
                    : "rgba(255,255,255,0.09)";
                  e.currentTarget.style.background = isLight ? "#f8fafc" : "#121216";
                }}
              >
                <div
                  className="w-10 h-10 rounded-[4px] flex items-center justify-center flex-shrink-0"
                  style={{
                    background: isLight ? "#fef2f2" : "#1c0b0e",
                    border: "1px solid rgba(220,38,38,0.35)",
                  }}
                >
                  <item.icon className="w-5 h-5 text-red-500" />
                </div>
                <div className="min-w-0">
                  <p
                    className="text-xs font-semibold tracking-widest mb-0.5"
                    style={{
                      color: isLight ? "#64748b" : "rgba(255,255,255,0.4)",
                    }}
                  >
                    {item.label}
                  </p>
                  <p
                    className="font-semibold text-sm break-all sm:break-normal"
                    style={{ color: isLight ? "#0f172a" : "#ffffff" }}
                  >
                    {item.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-2 gap-4"
        >
          {socialLinks.map((social, i) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.35 + i * 0.1 }}
              whileHover={{ y: -2 }}
              className="flex flex-col items-center justify-center gap-3 rounded-[4px] py-6 transition-all duration-200"
              style={{
                background: isLight
                  ? "#ffffff"
                  : "linear-gradient(180deg, #0d0d10 0%, #070709 100%)",
                border: isLight
                  ? "1px solid rgba(15,23,42,0.1)"
                  : "1px solid rgba(255,255,255,0.1)",
                boxShadow: isLight
                  ? "0 8px 24px rgba(15,23,42,0.06)"
                  : "0 8px 24px rgba(0,0,0,0.6)",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(220,38,38,0.45)";
                e.currentTarget.style.background = isLight ? "#fef2f2" : "#160a0c";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = isLight
                  ? "rgba(15,23,42,0.1)"
                  : "rgba(255,255,255,0.1)";
                e.currentTarget.style.background = isLight
                  ? "#ffffff"
                  : "linear-gradient(180deg, #0d0d10 0%, #070709 100%)";
              }}
            >
              <social.icon
                className={`w-7 h-7 ${isLight ? "text-slate-700" : "text-slate-300"}`}
              />
              <span
                className="text-sm font-medium"
                style={{ color: isLight ? "#334155" : "#cbd5e1" }}
              >
                {social.label}
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
