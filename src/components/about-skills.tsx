"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  ChevronsRight,
  Cloud,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Layers,
  Mail,
  MapPin,
  Phone,
  Server,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { portfolioData, type SkillCategory } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { SpotlightCard } from "./spotlight-card";

const SKILL_CATEGORIES: SkillCategory[] = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Tools & Cloud",
  "Languages",
];

const PILLAR_ICONS = [Layers, ShieldCheck, Zap, Cloud];

/**
 * Editorial About section + Engineering Pillars + Interactive Tech Stack Matrix.
 */
export function AboutAndSkills() {
  const [selectedCategory, setSelectedCategory] =
    React.useState<SkillCategory>("All");

  const filteredSkills =
    selectedCategory === "All"
      ? portfolioData.skills
      : portfolioData.skills.filter((s) => s.category === selectedCategory);

  return (
    <>
      {/* ABOUT SECTION */}
      <section id="about" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="01. Engineering Profile"
            title="About Me"
            subtitle="Delivering reliable, maintainable, and fast enterprise software across the full JavaScript & TypeScript stack."
          />

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45 }}
              >
                <SpotlightCard className="p-6 sm:p-8">
                  <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {portfolioData.personal.summary}
                  </p>
                </SpotlightCard>
              </motion.div>

              <div className="grid sm:grid-cols-2 gap-4">
                {portfolioData.pillars.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                  return (
                    <motion.div
                      key={pillar.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                    >
                      <SpotlightCard className="p-5 h-full">
                        <div className="w-9 h-9 rounded-full bg-[#c9f31d]/15 border border-[#c9f31d]/30 text-zinc-900 dark:text-[#c9f31d] flex items-center justify-center mb-3">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="text-sm font-bold text-zinc-950 dark:text-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                          {pillar.description}
                        </p>
                      </SpotlightCard>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Direct Details Card */}
            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="lg:col-span-4"
            >
              <SpotlightCard className="p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
                    Direct Details
                  </h3>
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#c9f31d] text-zinc-950">
                    {portfolioData.personal.experienceYears} yrs
                  </span>
                </div>

                <div className="divide-y divide-zinc-200 dark:divide-white/10 text-sm">
                  <div className="py-3 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-zinc-500">
                      <Mail className="w-4 h-4 text-zinc-900 dark:text-[#c9f31d]" />
                      Email
                    </span>
                    <a
                      href={`mailto:${portfolioData.personal.email}`}
                      className="font-medium text-zinc-900 dark:text-zinc-100 hover:text-[#c9f31d] truncate"
                    >
                      {portfolioData.personal.email}
                    </a>
                  </div>

                  <div className="py-3 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-zinc-500">
                      <Phone className="w-4 h-4 text-zinc-900 dark:text-[#c9f31d]" />
                      Phone
                    </span>
                    <a
                      href={`tel:${portfolioData.personal.phone.replace(/\s+/g, "")}`}
                      className="font-medium text-zinc-900 dark:text-zinc-100 hover:text-[#c9f31d]"
                    >
                      {portfolioData.personal.phone}
                    </a>
                  </div>

                  <div className="py-3 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-zinc-500">
                      <MapPin className="w-4 h-4 text-zinc-900 dark:text-[#c9f31d]" />
                      Location
                    </span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">
                      {portfolioData.personal.location}
                    </span>
                  </div>
                </div>

                <div className="pt-2 space-y-2.5">
                  <p className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500">
                    Developer Profiles
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(["github", "linkedin", "leetcode"] as const).map((key) => (
                      <a
                        key={key}
                        href={portfolioData.personal.socials[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-full border border-zinc-200 dark:border-white/10 hover:border-[#c9f31d] hover:text-zinc-950 dark:hover:text-[#c9f31d] text-xs font-semibold text-zinc-700 dark:text-zinc-300 transition-colors capitalize"
                      >
                        <span>{key}</span>
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* TECHNICAL SKILLS MATRIX */}
      <section id="skills" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="02. Technology Stack"
            title="Technical Skills"
            subtitle="Production technologies across frontend architecture, state management, REST/realtime APIs, and AWS cloud."
          />

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-2 mb-8"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "relative px-4 py-2 text-xs sm:text-sm font-bold rounded-full transition-colors cursor-pointer",
                    active
                      ? "text-zinc-950"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white bg-white dark:bg-[#101014] border border-zinc-200 dark:border-white/10"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="skillCategoryPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#c9f31d]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
          >
            {filteredSkills.map((skill) => {
              const Icon = getCategoryIcon(skill.category);
              return (
                <motion.div
                  layout
                  key={`${skill.category}-${skill.name}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <SpotlightCard
                    className={cn(
                      "p-3.5 h-full",
                      skill.featured &&
                        "border-zinc-300 dark:border-[#c9f31d]/25"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <Icon className="w-3.5 h-3.5 text-zinc-900 dark:text-[#c9f31d] shrink-0" />
                      {skill.featured && (
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-[#c9f31d]/20 text-zinc-900 dark:text-[#c9f31d]">
                          Core
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-semibold text-zinc-950 dark:text-white leading-snug">
                      {skill.name}
                    </div>
                    <div className="mt-0.5 text-[11px] font-mono text-zinc-500">
                      {skill.category}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </>
  );
}

function getCategoryIcon(category: string) {
  switch (category) {
    case "Frontend":
      return Code2;
    case "Backend":
      return Server;
    case "Database":
      return Database;
    case "Tools & Cloud":
      return Cloud;
    default:
      return Cpu;
  }
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-2xl mb-10 sm:mb-12">
      <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-900 dark:text-[#c9f31d]">
        <ChevronsRight className="w-3.5 h-3.5" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight heading-fade">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
