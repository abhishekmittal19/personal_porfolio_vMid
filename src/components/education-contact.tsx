"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowRight,
  Calendar,
  Check,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "./about-skills";
import { SpotlightCard } from "./spotlight-card";

/**
 * Education history rows and interactive Contact & Collaboration section.
 */
export function EducationAndContact() {
  const [copiedKey, setCopiedKey] = React.useState<"email" | "phone" | null>(
    null
  );
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");

  const copyContact = async (value: string, key: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      toast.success(
        key === "email" ? "Email copied to clipboard" : "Phone copied to clipboard"
      );
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      toast.error("Failed to copy to clipboard");
    }
  };

  const handleComposeEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Hi Abhishek,\n\n${message.trim()}\n\nBest regards,\n${name.trim()} (${email.trim()})`
    );

    window.location.href = `mailto:${portfolioData.personal.email}?subject=${mailSubject}&body=${mailBody}`;
    toast.success("Opening your email client with your message pre-filled.");
  };

  return (
    <>
      {/* EDUCATION */}
      <section
        id="education"
        className="py-20 sm:py-24 border-t border-zinc-200/80 dark:border-white/[0.06] bg-white/50 dark:bg-[#0b0b0f]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="05. Academic Background"
            title="Education"
            subtitle="Foundational engineering education in computer science, algorithms, and software development."
          />

          <div className="space-y-4">
            {portfolioData.education.map((edu) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4 }}
              >
                <SpotlightCard className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#c9f31d]/15 border border-[#c9f31d]/30 text-zinc-900 dark:text-[#c9f31d] flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-zinc-800 dark:text-[#c9f31d]">
                        {edu.institution} • {edu.location}
                      </p>
                      <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                        {edu.focus}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3.5 py-1.5 rounded-full bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 self-start md:self-center shrink-0">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.duration}
                  </span>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="06. Get In Touch"
            title="Let's Collaborate"
            subtitle="Open to Full-Stack MERN, Next.js, and React Software Developer opportunities."
          />

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <SpotlightCard className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#c9f31d]/15 border border-[#c9f31d]/30 text-zinc-900 dark:text-[#c9f31d] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-zinc-500">Email</p>
                    <a
                      href={`mailto:${portfolioData.personal.email}`}
                      className="text-sm font-semibold text-zinc-950 dark:text-white hover:text-[#c9f31d] truncate block"
                    >
                      {portfolioData.personal.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    copyContact(portfolioData.personal.email, "email")
                  }
                  aria-label="Copy email address"
                  className="p-2 rounded-full border border-zinc-200 dark:border-white/10 hover:border-[#c9f31d] text-zinc-500 cursor-pointer"
                >
                  {copiedKey === "email" ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </SpotlightCard>

              <SpotlightCard className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#c9f31d]/15 border border-[#c9f31d]/30 text-zinc-900 dark:text-[#c9f31d] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-zinc-500">Phone</p>
                    <a
                      href={`tel:${portfolioData.personal.phone.replace(/\s+/g, "")}`}
                      className="text-sm font-semibold text-zinc-950 dark:text-white hover:text-[#c9f31d] block"
                    >
                      {portfolioData.personal.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    copyContact(portfolioData.personal.phone, "phone")
                  }
                  aria-label="Copy phone number"
                  className="p-2 rounded-full border border-zinc-200 dark:border-white/10 hover:border-[#c9f31d] text-zinc-500 cursor-pointer"
                >
                  {copiedKey === "phone" ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </SpotlightCard>

              <SpotlightCard className="p-5 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#c9f31d]/15 border border-[#c9f31d]/30 text-zinc-900 dark:text-[#c9f31d] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-500">Location</p>
                  <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                    {portfolioData.personal.location}
                  </p>
                </div>
              </SpotlightCard>
            </div>

            <SpotlightCard className="lg:col-span-7 p-6 sm:p-8 no-print">
              <form onSubmit={handleComposeEmail} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Hiring Manager"
                      className="w-full px-4 py-3 text-sm rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#070709] text-zinc-950 dark:text-white focus:outline-none focus:border-[#c9f31d]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 text-sm rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#070709] text-zinc-950 dark:text-white focus:outline-none focus:border-[#c9f31d]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Full-Stack / Frontend Developer Role"
                    className="w-full px-4 py-3 text-sm rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#070709] text-zinc-950 dark:text-white focus:outline-none focus:border-[#c9f31d]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi Abhishek, we'd love to discuss an engineering opportunity..."
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#070709] text-zinc-950 dark:text-white focus:outline-none focus:border-[#c9f31d] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#c9f31d] hover:bg-[#d8fa4b] text-zinc-950 text-sm font-bold shadow-lg shadow-[#c9f31d]/15 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Message</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </SpotlightCard>
          </div>
        </div>
      </section>
    </>
  );
}
