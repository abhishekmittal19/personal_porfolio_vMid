import { portfolioData } from "@/data/portfolio";

/**
 * Editorial footer with profile links and stack attribution.
 */
export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-white/[0.07] py-8 bg-[#f6f6f2] dark:bg-[#070709]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
        <p>
          &copy; {new Date().getFullYear()} {portfolioData.personal.name}. Crafted
          with Next.js, TypeScript, Tailwind CSS, Framer Motion &amp; Lenis.
        </p>

        <div className="flex items-center gap-5 font-medium">
          <a
            href={portfolioData.personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 dark:hover:text-[#c9f31d] transition-colors"
          >
            GitHub
          </a>
          <a
            href={portfolioData.personal.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 dark:hover:text-[#c9f31d] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={portfolioData.personal.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 dark:hover:text-[#c9f31d] transition-colors"
          >
            LeetCode
          </a>
        </div>
      </div>
    </footer>
  );
}
