"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, TrendingUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "./about-skills";
import { SpotlightCard } from "./spotlight-card";

/**
 * Chronological professional experience timeline with verified impact metrics.
 */
export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 border-y border-zinc-200/80 dark:border-white/[0.06] bg-white/50 dark:bg-[#0b0b0f]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="03. Career Timeline"
          title="Work Experience"
          subtitle="2.5+ years delivering enterprise web applications, reusable UI systems, and MERN stack architectures."
        />

        <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-[9px] sm:before:left-[11px] before:top-3 before:bottom-3 before:w-px before:bg-zinc-200 dark:before:bg-white/10">
          {portfolioData.experience.map((job, idx) => (
            <motion.article
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative"
            >
              <span
                aria-hidden
                className="absolute -left-[25px] sm:-left-[29px] top-7 w-4 h-4 rounded-full border-4 border-[#f6f6f2] dark:border-[#0b0b0f] bg-[#c9f31d] shadow-sm z-10"
              />

              <SpotlightCard className="p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-white">
                        {job.role}
                      </h3>
                      {job.current && (
                        <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#c9f31d] text-zinc-950">
                          Current
                        </span>
                      )}
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-900 dark:text-[#c9f31d]">
                        <Briefcase className="w-3.5 h-3.5" />
                        {job.company}
                        {job.client ? ` (${job.client})` : ""}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs">
                        <MapPin className="w-3.5 h-3.5" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300">
                      <Calendar className="w-3 h-3" />
                      {job.duration}
                    </span>
                    {job.highlightMetric && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#c9f31d]/15 text-zinc-900 dark:text-[#c9f31d] border border-[#c9f31d]/30">
                        <TrendingUp className="w-3 h-3" />
                        {job.highlightMetric}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-300">
                  {job.achievements.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#c9f31d] shrink-0" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-zinc-200/80 dark:border-white/[0.07] flex flex-wrap gap-1.5">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] font-mono rounded-full bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
