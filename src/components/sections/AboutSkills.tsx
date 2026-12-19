"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const StackCards = dynamic(() => import("@/components/StackCards"), {
  ssr: false,
});

export default function AboutSkills() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 md:py-28 text-white relative overflow-hidden"
      style={{ background: "#000000" }}
    >
      {/* Background Lighting Gradients in Deep Red */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[15%] left-[50%] -translate-x-1/2 w-[750px] h-[500px] bg-red-950/20 rounded-full blur-[180px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[350px] h-[350px] bg-rose-950/20 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10 flex flex-col">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-14 w-full"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="px-3 py-1 rounded-[4px] text-xs font-mono font-bold tracking-widest text-red-400 bg-[#14080a] border border-red-500/40">
              02. STACK TECHNIQUE
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                Mon Stack &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-red-300">Technologies</span>
              </h2>
              <p className="text-slate-400 mt-3 text-base max-w-2xl leading-relaxed">
                Un écosystème moderne alliant langages de programmation, frameworks web Full-Stack, bases de données et outils de design UI/UX.
              </p>
            </div>
          </div>

          <div className="h-px w-full bg-gradient-to-r from-red-600/60 via-rose-600/30 to-transparent" />
        </motion.div>

        {/* Stack Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full mb-12"
        >
          <StackCards />
        </motion.div>
      </div>
    </section>
  );
}
