"use client";

import * as React from "react";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import {
  Briefcase,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  Mail,
  Moon,
  Phone,
  Printer,
  Search,
  Sun,
  User,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Keyboard-first Command Palette (Ctrl/Cmd + K) for instant navigation and recruiter actions.
 */
export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const { resolvedTheme, setTheme } = useTheme();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const navigateTo = (hash: string) => {
    onOpenChange(false);
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied to clipboard`);
    } catch {
      toast.error(`Could not copy ${label.toLowerCase()}`);
    }
    onOpenChange(false);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/60 backdrop-blur-xs no-print"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#101014] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Portfolio Command Menu">
          <div className="flex items-center gap-3 px-4 border-b border-zinc-200 dark:border-white/10">
            <Search className="w-4 h-4 text-zinc-400 shrink-0" />
            <Command.Input
              autoFocus
              placeholder="Jump to section, copy contact, or open lab..."
              className="w-full py-3.5 text-sm bg-transparent outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
            />
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-white/10 text-zinc-500 dark:text-zinc-300 cursor-pointer"
            >
              ESC
            </button>
          </div>

          <Command.List className="max-h-80 overflow-y-auto p-2 space-y-2">
            <Command.Empty className="py-8 text-center text-sm text-zinc-500">
              No matching commands found.
            </Command.Empty>

            <Command.Group
              heading="Sections"
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-zinc-400"
            >
              <CommandItem onSelect={() => navigateTo("#about")} icon={<User className="w-4 h-4" />}>
                About &amp; Engineering Pillars
              </CommandItem>
              <CommandItem onSelect={() => navigateTo("#lab")} icon={<Cpu className="w-4 h-4" />}>
                Interactive RBAC &amp; Performance Lab
              </CommandItem>
              <CommandItem onSelect={() => navigateTo("#skills")} icon={<Code2 className="w-4 h-4" />}>
                Technical Stack Matrix
              </CommandItem>
              <CommandItem onSelect={() => navigateTo("#experience")} icon={<Briefcase className="w-4 h-4" />}>
                Work Experience Timeline
              </CommandItem>
              <CommandItem onSelect={() => navigateTo("#projects")} icon={<FolderKanban className="w-4 h-4" />}>
                Featured Projects
              </CommandItem>
              <CommandItem onSelect={() => navigateTo("#education")} icon={<GraduationCap className="w-4 h-4" />}>
                Education
              </CommandItem>
              <CommandItem onSelect={() => navigateTo("#contact")} icon={<Mail className="w-4 h-4" />}>
                Contact &amp; Availability
              </CommandItem>
            </Command.Group>

            <Command.Group
              heading="Quick Actions"
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-zinc-400"
            >
              <CommandItem
                onSelect={() => copyText(portfolioData.personal.email, "Email address")}
                icon={<Copy className="w-4 h-4" />}
              >
                Copy Email ({portfolioData.personal.email})
              </CommandItem>
              <CommandItem
                onSelect={() => copyText(portfolioData.personal.phone, "Phone number")}
                icon={<Phone className="w-4 h-4" />}
              >
                Copy Phone ({portfolioData.personal.phone})
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
                  setTheme(nextTheme);
                  toast.success(`Switched to ${nextTheme} mode`);
                  onOpenChange(false);
                }}
                icon={resolvedTheme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              >
                Toggle Light / Dark Mode
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  onOpenChange(false);
                  setTimeout(() => window.print(), 100);
                }}
                icon={<Printer className="w-4 h-4" />}
              >
                Print / Save PDF Resume
              </CommandItem>
            </Command.Group>

            <Command.Group
              heading="Developer Links"
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-zinc-400"
            >
              {(["github", "linkedin", "leetcode"] as const).map((key) => (
                <CommandItem
                  key={key}
                  onSelect={() => {
                    window.open(portfolioData.personal.socials[key], "_blank", "noopener,noreferrer");
                    onOpenChange(false);
                  }}
                  icon={<ExternalLink className="w-4 h-4" />}
                >
                  Open {key.charAt(0).toUpperCase() + key.slice(1)} Profile
                </CommandItem>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}

function CommandItem({
  children,
  icon,
  onSelect,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-xl text-zinc-700 dark:text-zinc-300 aria-selected:bg-[#c9f31d] aria-selected:text-zinc-950 aria-selected:font-semibold cursor-pointer transition-colors"
    >
      <span>{icon}</span>
      <span>{children}</span>
    </Command.Item>
  );
}
