# Abhishek Mittal — Software Developer Portfolio

Unique editorial + engineering portfolio built with modern React/Next.js tooling and populated from your latest resume.

## Tech Stack

- **Framework**: Next.js 15 (App Router + Static Export) & React 19
- **Language**: TypeScript 5 (`strict: true`)
- **Styling**: Tailwind CSS v4 + `clsx` & `tailwind-merge`
- **Motion & Smooth Scroll**: Framer Motion (`framer-motion`) & Lenis (`lenis`)
- **Command Palette**: `cmdk` (`Ctrl+K` / `Cmd+K`)
- **Icons, Toasts & Theme**: `lucide-react`, `sonner`, and `next-themes`

## Signature Highlights

- **Interactive RBAC & Performance Lab** (`src/components/interactive-lab.tsx`): Live JWT/RBAC role simulator for the 4-tier Annotation Activity Dashboard (`Admin`, `Manager`, `Annotator`, `Reviewer`) and an interactive NTPC `-30%` page-load optimization benchmark.
- **Cursor-Tracking Spotlight Bento Cards** (`src/components/spotlight-card.tsx`): Hairline-bordered obsidian/porcelain cards with live radial spotlight glow.
- **Editorial Typography & Accent System**: `Space Grotesk` + `Instrument Serif` italic + `JetBrains Mono` paired with `#c9f31d` electric lime accents.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build & Static Export

```bash
npm run typecheck
npm run build
```

The static production bundle is exported to `./out/`.

## Customization

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update your exact GitHub, LinkedIn, LeetCode, or project repository URLs and dates.
