"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTheme("dark");
    document.documentElement.classList.add("dark");
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    // Dinonaktifkan karena dikunci ke mode gelap saja
  };

  if (!mounted) {
    // Mencegah kedipan saat loading awal
    return <div className="opacity-0 bg-slate-950 min-h-screen transition-opacity duration-300" />;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
