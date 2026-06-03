"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const HeroSection = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-32">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--accent-primary)]/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--accent-secondary)]/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none animate-pulse delay-700" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center flex flex-col items-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="px-4 py-2 rounded-full border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] text-sm font-medium tracking-wide">
              Evolusi Digital Masa Depan
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-hero-title font-heading font-bold leading-tight mb-8"
          >
            Membangun Pengalaman Web{" "}
            <span className="text-gradient block mt-2">Premium & Minimalis</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-hero-desc text-gray-400 mb-10 max-w-2xl text-balance"
          >
            Tingkatkan kehadiran digital Anda dengan teknologi mutakhir. Kami merancang solusi web yang tidak hanya indah secara visual, tetapi juga sangat cepat dan dinamis.
          </motion.p>

          {/* CTA */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 rounded-lg bg-[var(--accent-primary)] text-black font-semibold flex items-center gap-2 hover:bg-white transition-colors group">
              Mulai Sekarang
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-lg glass-panel text-white font-semibold hover:bg-white/10 transition-colors">
              Lihat Portofolio
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
