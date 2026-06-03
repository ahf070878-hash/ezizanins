"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type ThemeConfig = {
  bgMain: string;
  cardBase: string;
  accentPrimary: string;
  accentSecondary: string;
  fontHeading: string;
  fontBody: string;
  heroTitleSize: string;
};

const defaultTheme: ThemeConfig = {
  bgMain: '#0B0F19',
  cardBase: 'rgba(17, 24, 39, 0.7)',
  accentPrimary: '#00F2FE',
  accentSecondary: '#7000FF',
  fontHeading: "'Space Grotesk', sans-serif",
  fontBody: "'Plus Jakarta Sans', sans-serif",
  heroTitleSize: "clamp(2.5rem, 5vw + 1rem, 5rem)"
};

interface ThemeContextProps {
  theme: ThemeConfig;
  updateTheme: (newTheme: Partial<ThemeConfig>) => void;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<ThemeConfig>(defaultTheme);

  useEffect(() => {
    // Apply CSS variables to root element
    const root = document.documentElement;
    root.style.setProperty('--bg-main', theme.bgMain);
    root.style.setProperty('--card-base', theme.cardBase);
    root.style.setProperty('--accent-primary', theme.accentPrimary);
    root.style.setProperty('--accent-secondary', theme.accentSecondary);
    root.style.setProperty('--font-heading', theme.fontHeading);
    root.style.setProperty('--font-body', theme.fontBody);
    root.style.setProperty('--text-hero-title', theme.heroTitleSize);
  }, [theme]);

  const updateTheme = (newTheme: Partial<ThemeConfig>) => {
    setTheme(prev => ({ ...prev, ...newTheme }));
  };

  const resetTheme = () => {
    setTheme(defaultTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, updateTheme, resetTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
