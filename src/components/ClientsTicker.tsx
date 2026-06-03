"use client";

import { motion } from "framer-motion";

const clients = [
  "NEXA CORP", "CYBER DYNAMICS", "QUANTUM AI", "SYNTHESIS", "AETHER NETWORKS",
  "NEO TECH", "VORTEX LABS", "OMNI SYSTEMS", "ECHO DATA", "PULSE LOGIC"
];

export const ClientsTicker = () => {
  return (
    <section className="py-24 border-y border-[rgba(255,255,255,0.05)] bg-black/20 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 text-center">
        <p className="text-[var(--accent-primary)] font-medium tracking-widest uppercase text-sm mb-2">
          Dipercaya Oleh
        </p>
        <h2 className="text-3xl font-heading font-bold text-white">
          Pionir Industri Global
        </h2>
      </div>

      <div className="relative w-full overflow-hidden flex">
        {/* Masking gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[var(--bg-main)] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[var(--bg-main)] to-transparent z-10" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20,
          }}
          className="flex whitespace-nowrap"
        >
          {/* Double the array for seamless looping */}
          {[...clients, ...clients].map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center min-w-[250px] px-8"
            >
              <span className="text-2xl font-heading font-bold text-gray-500 hover:text-white hover:scale-110 transition-all duration-300 cursor-pointer">
                {client}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
