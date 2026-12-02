"use client";

import * as React from "react";
import { Navbar } from "./navbar";
import { CommandPalette } from "./command-palette";
import { SmoothScroll } from "./smooth-scroll";
import { Hero } from "./hero";
import { AboutAndSkills } from "./about-skills";
import { InteractiveLab } from "./interactive-lab";
import { Experience } from "./experience";
import { Projects } from "./projects";
import { EducationAndContact } from "./education-contact";
import { Footer } from "./footer";

/**
 * Main interactive portfolio shell coordinating Lenis smooth scrolling,
 * keyboard command menu, and editorial engineering sections.
 */
export function PortfolioShell() {
  const [commandOpen, setCommandOpen] = React.useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <SmoothScroll />
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />

      <main className="flex-1">
        <Hero />
        <InteractiveLab />
        <AboutAndSkills />
        <Experience />
        <Projects />
        <EducationAndContact />
      </main>

      <Footer />
    </div>
  );
}
