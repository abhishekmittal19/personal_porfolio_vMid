"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Command,
  Menu,
  Moon,
  Printer,
  Sun,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "About", href: "#about", id: "about" },
  { label: "Architecture", href: "#lab", id: "lab" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Contact", href: "#contact", id: "contact" },
];

interface NavbarProps {
  onOpenCommand: () => void;
}

/**
 * Editorial glass navbar with live IST clock, active section pill, Command Palette trigger, and theme toggle.
 */
export function Navbar({ onOpenCommand }: NavbarProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [activeId, setActiveId] = React.useState<string>("about");
  const [istTime, setIstTime] = React.useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  React.useEffect(() => {
    setMounted(true);

    const updateClock = () => {
      const now = new Date();
      setIstTime(
        now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);

    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-[#f6f6f2]/85 dark:bg-[#070709]/85 backdrop-blur-xl border-b border-zinc-200/80 dark:border-white/[0.07]"
          : "bg-transparent"
      )}
    >
      {/* Acid-lime scroll telemetry bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-[#c9f31d] via-emerald-400 to-cyan-400"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand + Live Location Telemetry */}
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="flex items-center gap-2 font-display font-bold tracking-tight text-zinc-950 dark:text-white"
          >
            <span className="w-7 h-7 rounded-lg bg-[#c9f31d] text-zinc-950 flex items-center justify-center font-mono text-xs font-extrabold">
              AM
            </span>
            <span className="text-sm sm:text-base">
              {portfolioData.personal.name}
            </span>
          </a>

          {istTime && (
            <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-zinc-200 dark:border-white/10 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c9f31d]" />
              <span>IN • {istTime} IST</span>
            </span>
          )}
        </div>

        {/* Centered Floating Pill Nav */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-0.5 p-1 rounded-full border border-zinc-200/90 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] backdrop-blur-md"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors",
                  isActive
                    ? "text-zinc-950"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#c9f31d]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-full border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 hover:border-[#c9f31d]/70 transition-colors cursor-pointer"
            aria-label="Open command palette"
          >
            <Command className="w-3.5 h-3.5 text-zinc-900 dark:text-[#c9f31d]" />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="hidden sm:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-white/10">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-200 hover:border-[#c9f31d]/70 transition-colors cursor-pointer"
            title="Print or save PDF resume"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold rounded-full border border-zinc-900 dark:border-[#c9f31d] text-zinc-900 dark:text-[#c9f31d] hover:bg-[#c9f31d] hover:text-zinc-950 hover:border-[#c9f31d] transition-colors"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            className="w-8 h-8 inline-flex items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-[#c9f31d]/70 transition-colors cursor-pointer"
            aria-label="Toggle color theme"
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
                <Sun className="w-3.5 h-3.5 text-[#c9f31d]" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-zinc-800" />
              )
            ) : (
              <Sun className="w-3.5 h-3.5 opacity-40" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="lg:hidden w-8 h-8 inline-flex items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-zinc-200 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-zinc-200 dark:border-white/10 bg-[#f6f6f2]/95 dark:bg-[#070709]/95 backdrop-blur-xl px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-[#c9f31d] rounded-xl hover:bg-zinc-200/50 dark:hover:bg-white/5"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              window.print();
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold rounded-full bg-[#c9f31d] text-zinc-950"
          >
            <Printer className="w-4 h-4" />
            Save / Print PDF Resume
          </button>
        </div>
      )}
    </header>
  );
}
