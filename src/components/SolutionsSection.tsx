"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const solutions = [
  {
    id: 1,
    title: "Sistem Terintegrasi",
    subtitle: "Konektivitas Tanpa Batas",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Analitik Cerdas",
    subtitle: "Data yang Berbicara",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Keamanan Siber",
    subtitle: "Perlindungan Proaktif",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "Otomatisasi AI",
    subtitle: "Masa Depan Efisiensi",
    image: "https://images.unsplash.com/photo-1531297172864-45dc606463ce?auto=format&fit=crop&w=800&q=80",
  },
];

export const SolutionsSection = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={targetRef} className="h-[400vh] relative">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="absolute top-20 left-6 z-10">
          <h2 className="text-section-title font-heading font-bold">
            Eksplorasi <span className="text-gradient">Solusi</span>
          </h2>
          <p className="text-gray-400 mt-2">Geser untuk melihat masa depan teknologi.</p>
        </div>

        <motion.div style={{ x }} className="flex gap-8 px-6 pt-32 w-[400vw]">
          {solutions.map((solution) => (
            <div
              key={solution.id}
              className="w-[80vw] md:w-[60vw] lg:w-[40vw] h-[60vh] shrink-0 relative group"
            >
              <div className="w-full h-full rounded-2xl overflow-hidden relative glass-panel">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-60"
                  style={{ backgroundImage: `url(${solution.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-main)] via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-[var(--accent-primary)] font-medium text-sm mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {solution.subtitle}
                    </p>
                    <h3 className="text-3xl font-heading font-bold text-white">
                      {solution.title}
                    </h3>
                  </div>
                </div>

                {/* Cybernetic overlay elements */}
                <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[var(--accent-primary)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[var(--accent-secondary)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
