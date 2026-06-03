"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Cpu, Smartphone } from "lucide-react";

const features = [
  {
    title: "Kinerja Secepat Kilat",
    description: "Dioptimalkan untuk kecepatan dan efisiensi maksimal menggunakan arsitektur Next.js terbaru.",
    icon: <Zap className="w-8 h-8" />,
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Keamanan Tingkat Lanjut",
    description: "Infrastruktur aman dengan perlindungan data berlapis dan enkripsi end-to-end.",
    icon: <Shield className="w-8 h-8" />,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Sistem Dinamis",
    description: "Mesin tema cerdas yang beradaptasi secara real-time dengan preferensi pengguna.",
    icon: <Cpu className="w-8 h-8" />,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Responsif Sempurna",
    description: "Desain yang menyesuaikan dengan sempurna di semua perangkat, dari mobile hingga layar ultra-lebar.",
    icon: <Smartphone className="w-8 h-8" />,
    className: "md:col-span-2 md:row-span-1",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-section-title font-heading font-bold mb-4">
            Keunggulan <span className="text-gradient">Teknologi Kami</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Platform kami dibangun dengan prinsip desain futuristik dan teknologi terkini untuk memberikan pengalaman tak tertandingi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px]">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                y: -5,
                borderColor: "var(--accent-primary)",
                boxShadow: "0 0 20px 0 rgba(0, 242, 254, 0.2)"
              }}
              className={`glass-panel p-8 rounded-2xl flex flex-col justify-between transition-colors duration-300 group ${feature.className}`}
            >
              <div className="text-[var(--accent-primary)] group-hover:scale-110 transition-transform duration-300 origin-left">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
