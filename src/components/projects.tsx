"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronsRight,
  Layers,
  Shield,
  Sparkles,
  X,
} from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { SpotlightCard } from "./spotlight-card";

type ProjectFilter = "All" | "Full Stack" | "Frontend";

const FILTERS: ProjectFilter[] = ["All", "Full Stack", "Frontend"];

/**
 * Numbered editorial project showcase with filter pills and interactive architecture case-study modal.
 */
export function Projects() {
  const [filter, setFilter] = React.useState<ProjectFilter>("All");
  const [selectedProject, setSelectedProject] =
    React.useState<ProjectItem | null>(null);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const visibleProjects =
    filter === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-900 dark:text-[#c9f31d]">
              <ChevronsRight className="w-3.5 h-3.5" />
              04. Selected Work
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight heading-fade">
              Featured Projects
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Production platforms and internal enterprise systems engineered for security, speed, and operational clarity.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex items-center gap-1.5 p-1 rounded-full bg-white dark:bg-[#101014] border border-zinc-200 dark:border-white/10 self-start"
          >
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={cn(
                    "relative px-4 py-1.5 text-xs font-bold rounded-full transition-colors cursor-pointer",
                    active
                      ? "text-zinc-950"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#c9f31d]"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Numbered Editorial Project Stack */}
        <div className="space-y-5">
          {visibleProjects.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <SpotlightCard className="group p-6 sm:p-8">
                <div className="grid lg:grid-cols-12 gap-6 items-start">
                  {/* Number + Category */}
                  <div className="lg:col-span-3 flex lg:flex-col justify-between gap-3">
                    <span className="font-display text-4xl sm:text-5xl font-bold text-zinc-300 dark:text-white/15 group-hover:text-zinc-950 dark:group-hover:text-[#c9f31d] transition-colors">
                      0{idx + 1}.
                    </span>
                    <div className="space-y-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#c9f31d]/15 text-zinc-900 dark:text-[#c9f31d] border border-[#c9f31d]/30">
                        <Layers className="w-3 h-3" />
                        {project.category}
                      </span>
                      <div className="text-xs font-mono text-zinc-500">
                        {project.subtitle}
                      </div>
                    </div>
                  </div>

                  {/* Narrative + Roles + Tech */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl font-bold text-zinc-950 dark:text-white">
                        {project.title}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-semibold">
                        <Sparkles className="w-3 h-3 shrink-0" />
                        {project.impactMetric}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {project.summary}
                    </p>

                    {project.roles && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.roles.map((role) => (
                          <span
                            key={role}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300"
                          >
                            <Shield className="w-2.5 h-2.5 text-zinc-900 dark:text-[#c9f31d]" />
                            {role}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-[11px] font-mono rounded-full border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Circular Action Trigger */}
                  <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between gap-4 h-full">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect architecture for ${project.title}`}
                      className="w-12 h-12 rounded-full border border-zinc-300 dark:border-[#c9f31d]/60 text-zinc-900 dark:text-[#c9f31d] group-hover:bg-[#c9f31d] group-hover:text-zinc-950 group-hover:border-[#c9f31d] flex items-center justify-center transition-all cursor-pointer"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </button>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-[#c9f31d] cursor-pointer"
                      >
                        Case Study →
                      </button>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Architecture Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs no-print"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#101014] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block text-xs font-mono font-bold text-zinc-900 dark:text-[#c9f31d] uppercase tracking-wider">
                    {selectedProject.category} Case Study
                  </span>
                  <h3
                    id="modal-project-title"
                    className="mt-1 text-2xl font-bold text-zinc-950 dark:text-white"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-9 h-9 rounded-full border border-zinc-200 dark:border-white/10 inline-flex items-center justify-center text-zinc-500 hover:text-zinc-950 dark:hover:text-[#c9f31d] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c9f31d] text-zinc-950 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                {selectedProject.impactMetric}
              </div>

              <p className="mt-4 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {selectedProject.summary}
              </p>

              {selectedProject.roles && (
                <div className="mt-5">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2">
                    RBAC Workflow Tiers
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.roles.map((role) => (
                      <span
                        key={role}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c9f31d]/15 text-zinc-900 dark:text-[#c9f31d] text-xs font-semibold border border-[#c9f31d]/30"
                      >
                        <Shield className="w-3.5 h-3.5" />
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-3">
                  Architecture &amp; Engineering Notes
                </h4>
                <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-300">
                  {selectedProject.architectureNotes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-[#c9f31d] mt-0.5 shrink-0" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-3">
                  Key Deliverables
                </h4>
                <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#c9f31d] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-white/10 flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-mono rounded-full bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
