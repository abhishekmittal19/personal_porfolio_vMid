"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronsRight,
  Copy,
  MapPin,
  Terminal,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SpotlightCard } from "./spotlight-card";
import { cn } from "@/lib/utils";

type TabId = "profile" | "rbac" | "impact";

const CODE_TABS: { id: TabId; filename: string; content: React.ReactNode }[] = [
  {
    id: "profile",
    filename: "engineer.ts",
    content: (
      <pre className="text-xs sm:text-[13px] leading-relaxed font-mono overflow-x-auto text-zinc-300">
        <code>
          <span className="text-[#c9f31d]">export const</span>{" "}
          <span className="text-white">abhishek</span> = &#123;
          {"\n"}  name:{" "}
          <span className="text-emerald-400">&quot;Abhishek Mittal&quot;</span>,
          {"\n"}  focus:{" "}
          <span className="text-emerald-400">&quot;Full-Stack MERN &amp; Next.js&quot;</span>,
          {"\n"}  experience:{" "}
          <span className="text-emerald-400">&quot;2.5+ Years&quot;</span>,
          {"\n"}  location:{" "}
          <span className="text-emerald-400">&quot;Jaipur, India&quot;</span>,
          {"\n"}  coreStack: [
          {"\n"}    <span className="text-emerald-400">&quot;React&quot;</span>,{" "}
          <span className="text-emerald-400">&quot;Next.js&quot;</span>,{" "}
          <span className="text-emerald-400">&quot;TypeScript&quot;</span>,
          {"\n"}    <span className="text-emerald-400">&quot;Node.js&quot;</span>,{" "}
          <span className="text-emerald-400">&quot;Express&quot;</span>,{" "}
          <span className="text-emerald-400">&quot;MongoDB&quot;</span>,
          {"\n"}  ],
          {"\n"}&#125;;
        </code>
      </pre>
    ),
  },
  {
    id: "rbac",
    filename: "rbac.policy.ts",
    content: (
      <pre className="text-xs sm:text-[13px] leading-relaxed font-mono overflow-x-auto text-zinc-300">
        <code>
          <span className="text-zinc-500">// AI Annotation Platform Guard</span>
          {"\n"}
          <span className="text-[#c9f31d]">const</span> roleMatrix = &#123;
          {"\n"}  Admin: [
          <span className="text-emerald-400">&quot;users:*&quot;</span>,{" "}
          <span className="text-emerald-400">&quot;audit:read&quot;</span>],
          {"\n"}  Manager: [
          <span className="text-emerald-400">&quot;tasks:assign&quot;</span>,{" "}
          <span className="text-emerald-400">&quot;metrics:view&quot;</span>],
          {"\n"}  Annotator: [
          <span className="text-emerald-400">&quot;labels:write&quot;</span>],
          {"\n"}  Reviewer: [
          <span className="text-emerald-400">&quot;reviews:approve&quot;</span>],
          {"\n"}&#125;;
          {"\n"}
          <span className="text-[#c9f31d]">export</span>{" "}
          <span className="text-cyan-300">verifyJWT</span>(roleMatrix);
        </code>
      </pre>
    ),
  },
  {
    id: "impact",
    filename: "impact.log",
    content: (
      <pre className="text-xs sm:text-[13px] leading-relaxed font-mono overflow-x-auto text-zinc-300">
        <code>
          <span className="text-zinc-500">// Production Benchmarks</span>
          {"\n"}
          <span className="text-[#c9f31d]">✔</span>{" "}
          <span className="text-white">NTPC Apps</span> →{" "}
          <span className="text-[#c9f31d]">-30%</span> page-load latency
          {"\n"}
          <span className="text-[#c9f31d]">✔</span>{" "}
          <span className="text-white">Annotation UI</span> →{" "}
          <span className="text-[#c9f31d]">+25%</span> workflow efficiency
          {"\n"}
          <span className="text-[#c9f31d]">✔</span>{" "}
          <span className="text-white">Coordination</span> →{" "}
          <span className="text-[#c9f31d]">-30%</span> manual overhead
          {"\n"}
          <span className="text-[#c9f31d]">✔</span>{" "}
          <span className="text-white">Enterprise</span> →{" "}
          <span className="text-[#c9f31d]">3+</span> production web apps
        </code>
      </pre>
    ),
  },
];

/**
 * Editorial Hero featuring mixed geometric/serif typography, rotating seal,
 * interactive architecture code card, and spotlight metric cards.
 */
export function Hero() {
  const [activeTab, setActiveTab] = React.useState<TabId>("profile");
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  return (
    <section
      id="top"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden bg-arch-grid"
    >
      {/* Subtle olive-lime ambient glow behind hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full bg-[#c9f31d]/[0.09] blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-zinc-300/90 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] text-xs font-medium text-zinc-700 dark:text-zinc-300">
              <ChevronsRight className="w-3.5 h-3.5 text-zinc-900 dark:text-[#c9f31d]" />
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c9f31d] opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-[#c9f31d]" />
              </span>
              <span>{portfolioData.personal.availability}</span>
              <span className="text-zinc-400">•</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                <MapPin className="w-3 h-3" />
                {portfolioData.personal.location}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.03]">
                Engineering{" "}
                <span className="font-serif italic font-normal text-zinc-800 dark:text-[#c9f31d]">
                  scalable
                </span>{" "}
                <span className="block">full-stack web systems.</span>
              </h1>
              <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-zinc-500 dark:text-zinc-400 pt-1">
                {portfolioData.personal.name} — {portfolioData.personal.headline}
              </p>
            </div>

            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
              {portfolioData.personal.tagline}
            </p>

            {/* Primary Pill CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#lab"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#c9f31d] hover:bg-[#d8fa4b] text-zinc-950 text-sm font-bold shadow-lg shadow-[#c9f31d]/15 transition-all hover:-translate-y-0.5"
              >
                <span>Try Live Architecture Lab</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-zinc-300 dark:border-white/15 bg-white/70 dark:bg-white/[0.03] hover:border-[#c9f31d] text-zinc-900 dark:text-white text-sm font-semibold transition-all hover:-translate-y-0.5"
              >
                <span>View Case Studies</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-[#c9f31d] text-sm font-medium transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copied ? "Copied" : "Copy Email"}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Interactive Code Window + Rotating Engineering Seal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            {/* Rotating Circular Engineering Seal */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              aria-hidden
              className="hidden sm:flex absolute -top-9 -right-5 z-20 w-24 h-24 items-center justify-center rounded-full bg-[#c9f31d] text-zinc-950 shadow-xl shadow-[#c9f31d]/20"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full p-1.5">
                <defs>
                  <path
                    id="sealPath"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text className="fill-zinc-950 font-mono text-[8.5px] font-bold uppercase tracking-[2.4px]">
                  <textPath href="#sealPath">
                    MERN STACK • NEXT.JS • 2.5+ YRS •
                  </textPath>
                </text>
              </svg>
              <span className="absolute font-mono text-[11px] font-extrabold">
                SDE
              </span>
            </motion.div>

            <div className="rounded-2xl border border-zinc-300 dark:border-white/10 bg-[#0d0d11] shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-[#14141a] border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#c9f31d]" />
                </div>

                <div className="flex items-center gap-1">
                  {CODE_TABS.map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                          "relative px-2.5 py-1 text-[11px] font-mono rounded-md transition-colors cursor-pointer",
                          active
                            ? "text-zinc-950 font-bold"
                            : "text-zinc-400 hover:text-white"
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="heroTabBadge"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-0 bg-[#c9f31d] rounded-md"
                          />
                        )}
                        <span className="relative z-10">{tab.filename}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-5 min-h-[260px] flex flex-col justify-between">
                <div>{CODE_TABS.find((t) => t.id === activeTab)?.content}</div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#c9f31d]" />
                    <span>TypeScript • React 19 • AWS</span>
                  </span>
                  <span className="text-[#c9f31d]">● production-ready</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-Card Spotlight Metric Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {portfolioData.metrics.map((metric, idx) => (
            <SpotlightCard key={metric.label} className="p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-zinc-400">
                  0{idx + 1}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#c9f31d]" />
              </div>
              <div className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-200">
                {metric.label}
              </div>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {metric.detail}
              </p>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
