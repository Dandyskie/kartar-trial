"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/ThemeProvider";
import { Home, Compass, Trophy, CalendarDays, Image, UsersRound, Sun, Moon } from "lucide-react";

export default function FloatingNav() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { name: "Beranda", href: "/", icon: Home },
    { name: "Tentang", href: "/about", icon: Compass },
    { name: "Program", href: "/programs", icon: Trophy },
    { name: "Agenda", href: "/agenda", icon: CalendarDays },
    { name: "Galeri", href: "/gallery", icon: Image },
    { name: "Pengurus", href: "/pengurus", icon: UsersRound },
  ];

  return (
    <div className="fixed top-6 inset-x-0 z-50 flex justify-center px-4">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 rounded-full border bg-white/70 dark:bg-slate-900/70 border-slate-200/50 dark:border-white/10 backdrop-blur-xl shadow-xl shadow-slate-950/5 dark:shadow-slate-950/20"
      >
        {/* Logo kecil */}
        <Link href="/" className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent-orange to-secondary-sky flex items-center justify-center font-extrabold text-[10px] text-white shadow shadow-accent-orange/20 mr-1.5 shrink-0">
          KT
        </Link>

        {/* Menu Items */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-2.5 sm:px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                  isActive 
                    ? "text-slate-950 dark:text-white" 
                    : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                {/* Active background capsule animation */}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-bg"
                    className="absolute inset-0 bg-slate-200/60 dark:bg-slate-800/80 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className="w-4 h-4 shrink-0" />
                <span className="hidden md:inline">{item.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="w-px h-6 bg-slate-200 dark:bg-white/10 mx-1.5" />

        {/* Theme Toggle Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className="w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-yellow-400 border border-slate-200/50 dark:border-white/5 transition-all shadow-sm cursor-pointer"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </motion.button>
      </motion.div>
    </div>
  );
}
