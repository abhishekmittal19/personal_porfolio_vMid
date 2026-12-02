"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Activity,
  CheckCircle2,
  ChevronsRight,
  Gauge,
  KeyRound,
  Lock,
  ShieldCheck,
  Unlock,
  Workflow,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SpotlightCard } from "./spotlight-card";

type RoleKey = "Admin" | "Manager" | "Annotator" | "Reviewer";

interface RoleSpec {
  role: RoleKey;
  badge: string;
  summary: string;
  stageIndex: number;
  jwtPayload: {
    sub: string;
    role: RoleKey;
    scope: string[];
  };
  endpoints: {
    method: "GET" | "POST" | "PATCH";
    path: string;
    allowed: boolean;
    purpose: string;
  }[];
}

const ROLE_SPECS: Record<RoleKey, RoleSpec> = {
  Admin: {
    role: "Admin",
    badge: "System Governance",
    summary:
      "Full platform oversight: manages users, RBAC policies, project creation, and audit notifications.",
    stageIndex: 0,
    jwtPayload: {
      sub: "usr_admin_01",
      role: "Admin",
      scope: ["users:manage", "rbac:configure", "tasks:all", "analytics:read"],
    },
    endpoints: [
      {
        method: "POST",
        path: "/api/v1/users/roles",
        allowed: true,
        purpose: "Provision accounts & assign RBAC tiers",
      },
      {
        method: "POST",
        path: "/api/v1/tasks/assign",
        allowed: true,
        purpose: "Allocate batch annotation queues",
      },
      {
        method: "PATCH",
        path: "/api/v1/annotations/:id",
        allowed: true,
        purpose: "Inspect or override task payloads",
      },
      {
        method: "POST",
        path: "/api/v1/reviews/:id/decision",
        allowed: true,
        purpose: "Final escalation & QA sign-off",
      },
    ],
  },
  Manager: {
    role: "Manager",
    badge: "Orchestration",
    summary:
      "Assigns annotation batches, balances team workloads, and tracks coordination & notification velocity.",
    stageIndex: 1,
    jwtPayload: {
      sub: "usr_mgr_14",
      role: "Manager",
      scope: ["tasks:assign", "notifications:dispatch", "analytics:read"],
    },
    endpoints: [
      {
        method: "POST",
        path: "/api/v1/users/roles",
        allowed: false,
        purpose: "Restricted to Admin tier",
      },
      {
        method: "POST",
        path: "/api/v1/tasks/assign",
        allowed: true,
        purpose: "Assign tasks to Annotators & Reviewers",
      },
      {
        method: "GET",
        path: "/api/v1/notifications/feed",
        allowed: true,
        purpose: "Monitor SLA & task transitions",
      },
      {
        method: "POST",
        path: "/api/v1/reviews/:id/decision",
        allowed: false,
        purpose: "Separated for independent peer QA",
      },
    ],
  },
  Annotator: {
    role: "Annotator",
    badge: "Data Labeling",
    summary:
      "Executes assigned labeling tasks, saves structured annotation payloads, and submits for peer review.",
    stageIndex: 2,
    jwtPayload: {
      sub: "usr_ann_42",
      role: "Annotator",
      scope: ["tasks:assigned:read", "annotations:write"],
    },
    endpoints: [
      {
        method: "GET",
        path: "/api/v1/tasks/my-queue",
        allowed: true,
        purpose: "Fetch assigned annotation tasks",
      },
      {
        method: "PATCH",
        path: "/api/v1/annotations/:id",
        allowed: true,
        purpose: "Submit labeled dataset metadata",
      },
      {
        method: "POST",
        path: "/api/v1/tasks/assign",
        allowed: false,
        purpose: "Restricted to Manager / Admin",
      },
      {
        method: "POST",
        path: "/api/v1/reviews/:id/decision",
        allowed: false,
        purpose: "Cannot self-approve own labels",
      },
    ],
  },
  Reviewer: {
    role: "Reviewer",
    badge: "Quality Gate",
    summary:
      "Audits submitted annotations, approves clean datasets, or returns tasks with structured feedback.",
    stageIndex: 3,
    jwtPayload: {
      sub: "usr_rev_09",
      role: "Reviewer",
      scope: ["annotations:read", "reviews:approve", "notifications:emit"],
    },
    endpoints: [
      {
        method: "GET",
        path: "/api/v1/reviews/pending",
        allowed: true,
        purpose: "Load submitted annotation batches",
      },
      {
        method: "POST",
        path: "/api/v1/reviews/:id/decision",
        allowed: true,
        purpose: "Approve or request revision",
      },
      {
        method: "PATCH",
        path: "/api/v1/annotations/:id",
        allowed: false,
        purpose: "Read-only separation from labeler",
      },
      {
        method: "POST",
        path: "/api/v1/users/roles",
        allowed: false,
        purpose: "Restricted to Admin tier",
      },
    ],
  },
};

const PIPELINE_STAGES = [
  "01. Role & Policy Setup",
  "02. Centralized Assignment",
  "03. Annotation Submission",
  "04. QA Review & Tracking",
];

type LabMode = "rbac" | "performance";

/**
 * Interactive engineering sandbox letting visitors test Abhishek's real RBAC architecture
 * and NTPC frontend performance optimizations live in the browser.
 */
export function InteractiveLab() {
  const [labMode, setLabMode] = React.useState<LabMode>("rbac");
  const [activeRole, setActiveRole] = React.useState<RoleKey>("Manager");
  const [optimized, setOptimized] = React.useState<boolean>(true);

  const spec = ROLE_SPECS[activeRole];

  return (
    <section
      id="lab"
      className="py-20 sm:py-24 border-y border-zinc-200/80 dark:border-white/[0.06] bg-white/50 dark:bg-[#0b0b0f]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-900 dark:text-[#c9f31d]">
              <ChevronsRight className="w-3.5 h-3.5" />
              Interactive Architecture Lab
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight heading-fade">
              Explore the Systems Behind the Resume
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Instead of reading static bullets, interactively inspect the 4-tier RBAC guard from the{" "}
              <span className="text-zinc-950 dark:text-white font-medium">
                Annotation Activity Dashboard
              </span>{" "}
              and the{" "}
              <span className="text-zinc-950 dark:text-white font-medium">
                30% load-time optimization
              </span>{" "}
              built for NTPC web apps.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#131318] self-start">
            <button
              type="button"
              onClick={() => setLabMode("rbac")}
              className={cn(
                "relative px-4 py-2 text-xs font-bold rounded-full transition-colors cursor-pointer inline-flex items-center gap-1.5",
                labMode === "rbac"
                  ? "text-zinc-950"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              )}
            >
              {labMode === "rbac" && (
                <motion.span
                  layoutId="labModePill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#c9f31d]"
                />
              )}
              <ShieldCheck className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">RBAC Simulator</span>
            </button>

            <button
              type="button"
              onClick={() => setLabMode("performance")}
              className={cn(
                "relative px-4 py-2 text-xs font-bold rounded-full transition-colors cursor-pointer inline-flex items-center gap-1.5",
                labMode === "performance"
                  ? "text-zinc-950"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              )}
            >
              {labMode === "performance" && (
                <motion.span
                  layoutId="labModePill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#c9f31d]"
                />
              )}
              <Gauge className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">NTPC Perf Lab</span>
            </button>
          </div>
        </div>

        {labMode === "rbac" ? (
          <SpotlightCard className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-white/10">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Select Active JWT Role
                </span>
                <p className="text-sm font-semibold text-zinc-900 dark:text-white mt-0.5">
                  AI Data Annotation Platform — Role-Based Access Control
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {(Object.keys(ROLE_SPECS) as RoleKey[]).map((role) => {
                  const active = activeRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setActiveRole(role)}
                      className={cn(
                        "relative px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer",
                        active
                          ? "text-zinc-950"
                          : "text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/10 hover:border-[#c9f31d]/60"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="rbacRolePill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#c9f31d]"
                        />
                      )}
                      <span className="relative z-10">{role}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-6 pt-6">
              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-950 p-4 text-zinc-300">
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 pb-2.5 mb-2.5 border-b border-white/10">
                    <span className="inline-flex items-center gap-1.5 text-[#c9f31d]">
                      <KeyRound className="w-3.5 h-3.5" />
                      Decoded JWT Claims
                    </span>
                    <span>{spec.badge}</span>
                  </div>
                  <pre className="text-xs font-mono leading-relaxed overflow-x-auto">
                    <code>{JSON.stringify(spec.jwtPayload, null, 2)}</code>
                  </pre>
                </div>

                <div className="rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.02] p-4">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                    <Workflow className="w-3.5 h-3.5 text-[#c9f31d]" />
                    <span>Workflow Pipeline Focus</span>
                  </div>
                  <div className="space-y-2">
                    {PIPELINE_STAGES.map((stage, idx) => {
                      const isCurrent = idx === spec.stageIndex;
                      return (
                        <div
                          key={stage}
                          className={cn(
                            "flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors",
                            isCurrent
                              ? "bg-[#c9f31d]/15 text-zinc-950 dark:text-[#c9f31d] border border-[#c9f31d]/40"
                              : "text-zinc-500 dark:text-zinc-400"
                          )}
                        >
                          <span>{stage}</span>
                          {isCurrent && (
                            <span className="font-mono text-[10px] uppercase">
                              Active Tier
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-4">
                    {spec.summary}
                  </p>

                  <div className="space-y-2.5">
                    {spec.endpoints.map((ep) => (
                      <div
                        key={ep.path}
                        className={cn(
                          "flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl border transition-colors",
                          ep.allowed
                            ? "border-emerald-500/25 bg-emerald-500/[0.04]"
                            : "border-zinc-200 dark:border-white/[0.06] bg-zinc-100/60 dark:bg-white/[0.015] opacity-70"
                        )}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={cn(
                              "px-2 py-0.5 rounded text-[10px] font-mono font-bold shrink-0",
                              ep.allowed
                                ? "bg-[#c9f31d] text-zinc-950"
                                : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500"
                            )}
                          >
                            {ep.method}
                          </span>
                          <code className="text-xs font-mono text-zinc-900 dark:text-zinc-100 truncate">
                            {ep.path}
                          </code>
                        </div>

                        <div className="flex items-center gap-2 text-xs shrink-0">
                          <span className="text-zinc-500 dark:text-zinc-400">
                            {ep.purpose}
                          </span>
                          {ep.allowed ? (
                            <Unlock className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          ) : (
                            <Lock className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                  <span>
                    Outcome: <strong className="text-zinc-900 dark:text-white">-30%</strong> manual coordination &amp;{" "}
                    <strong className="text-zinc-900 dark:text-white">+25%</strong> workflow efficiency
                  </span>
                  <span className="font-mono text-[11px]">
                    Stack: Next.js • Express • MongoDB • JWT
                  </span>
                </div>
              </div>
            </div>
          </SpotlightCard>
        ) : (
          <SpotlightCard className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-white/10">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  NTPC Enterprise Web Apps (IOTas)
                </span>
                <p className="text-sm font-semibold text-zinc-900 dark:text-white mt-0.5">
                  Rendering &amp; Asset Delivery Optimization Simulation
                </p>
              </div>

              <div className="inline-flex p-1 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-zinc-900">
                <button
                  type="button"
                  onClick={() => setOptimized(false)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer",
                    !optimized
                      ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                      : "text-zinc-600 dark:text-zinc-400"
                  )}
                >
                  Baseline Build
                </button>
                <button
                  type="button"
                  onClick={() => setOptimized(true)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer",
                    optimized
                      ? "bg-[#c9f31d] text-zinc-950"
                      : "text-zinc-600 dark:text-zinc-400"
                  )}
                >
                  Optimized (-30%)
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 pt-6 items-center">
              <div className="space-y-5">
                {[
                  {
                    label: "Page-Load Latency (Relative Index)",
                    baselineWidth: "100%",
                    optimizedWidth: "70%",
                    baselineLabel: "1.00x (Baseline)",
                    optimizedLabel: "0.70x (-30% Load Time)",
                  },
                  {
                    label: "Initial JS Payload Parsed",
                    baselineWidth: "95%",
                    optimizedWidth: "62%",
                    baselineLabel: "Monolithic Bundle",
                    optimizedLabel: "Route-Split Chunks",
                  },
                  {
                    label: "Data-Driven View Re-renders",
                    baselineWidth: "88%",
                    optimizedWidth: "48%",
                    baselineLabel: "Unbounded Cascade",
                    optimizedLabel: "Reusable Memoized UI",
                  },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-zinc-700 dark:text-zinc-300">
                        {bar.label}
                      </span>
                      <span className="font-mono font-bold text-zinc-950 dark:text-[#c9f31d]">
                        {optimized ? bar.optimizedLabel : bar.baselineLabel}
                      </span>
                    </div>
                    <div className="h-3 rounded-full bg-zinc-200 dark:bg-white/10 overflow-hidden">
                      <motion.div
                        initial={false}
                        animate={{
                          width: optimized
                            ? bar.optimizedWidth
                            : bar.baselineWidth,
                        }}
                        transition={{ type: "spring", stiffness: 180, damping: 24 }}
                        className={cn(
                          "h-full rounded-full",
                          optimized
                            ? "bg-[#c9f31d]"
                            : "bg-zinc-500 dark:bg-zinc-600"
                        )}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#c9f31d]" />
                  <span>Applied Engineering Techniques</span>
                </h3>
                {[
                  "Refactored 3+ NTPC enterprise modules into reusable React component primitives.",
                  "Eliminated redundant render cycles on REST-driven operational tables & views.",
                  "Streamlined asset delivery and responsive layout breakpoints across browsers.",
                  "Verified consistent cross-browser behavior without sacrificing UI responsiveness.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-3 rounded-xl border border-zinc-200 dark:border-white/[0.07] bg-zinc-50 dark:bg-white/[0.02] text-xs sm:text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-[#c9f31d] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
                <div className="pt-1 flex items-center gap-2 text-xs font-mono text-zinc-500">
                  <Zap className="w-3.5 h-3.5 text-[#c9f31d]" />
                  <span>Measured outcome: 30% reduction in application page-load times.</span>
                </div>
              </div>
            </div>
          </SpotlightCard>
        )}
      </div>
    </section>
  );
}
