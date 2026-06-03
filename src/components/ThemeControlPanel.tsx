"use client";

import { useState } from 'react';
import { useTheme } from './ThemeProvider';
import { Settings, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ThemeControlPanel = () => {
  const { theme, updateTheme, resetTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-[var(--accent-primary)] text-black shadow-lg hover:scale-110 transition-transform"
      >
        <Settings className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed top-0 right-0 h-full w-80 glass-panel z-50 p-6 flex flex-col gap-6 overflow-y-auto"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-heading font-bold text-white">Theme Engine</h2>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Primary Accent</label>
                <input
                  type="color"
                  value={theme.accentPrimary}
                  onChange={(e) => updateTheme({ accentPrimary: e.target.value })}
                  className="w-full h-10 rounded bg-transparent cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-1">Secondary Accent</label>
                <input
                  type="color"
                  value={theme.accentSecondary}
                  onChange={(e) => updateTheme({ accentSecondary: e.target.value })}
                  className="w-full h-10 rounded bg-transparent cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-1">Background Color</label>
                <input
                  type="color"
                  value={theme.bgMain}
                  onChange={(e) => updateTheme({ bgMain: e.target.value })}
                  className="w-full h-10 rounded bg-transparent cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-1">Hero Title Size</label>
                <input
                  type="text"
                  value={theme.heroTitleSize}
                  onChange={(e) => {
                    // Sanitize input to prevent XSS via CSS injection
                    const sanitizedValue = e.target.value.replace(/[<>"';\\]/g, '');
                    updateTheme({ heroTitleSize: sanitizedValue });
                  }}
                  className="w-full px-3 py-2 rounded bg-black/50 border border-gray-700 text-white focus:outline-none focus:border-[var(--accent-primary)]"
                  placeholder="e.g. clamp(2rem, 5vw, 6rem)"
                />
              </div>

              <button
                onClick={resetTheme}
                className="w-full py-2 mt-4 rounded border border-[var(--accent-primary)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-black transition-colors"
              >
                Reset Theme
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
