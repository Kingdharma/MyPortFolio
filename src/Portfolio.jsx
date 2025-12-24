import { motion, useScroll, useSpring } from "framer-motion";
import { portfolioData } from "./data/portfolioData";
import { Navigation } from "./components/sections/Navigation";
import { HeroSection } from "./components/sections/HeroSection";
import { AboutSection } from "./components/sections/AboutSection";
import { TechStackSection } from "./components/sections/TechStackSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { ContactSection } from "./components/sections/ContactSection";
import { ScanLine } from "./components/robotic/ScanLine";
import { CircuitPattern } from "./components/robotic/CircuitPattern";

/**
 * Robotic-Themed Portfolio
 * Industrial, mechanical, tech-inspired UI with HUD elements, circuit patterns, and metallic aesthetics
 */

export default function Portfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.2 });

  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen font-mono relative overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 h-1 origin-left bg-[#00ff96] z-50"
      />

      {/* Scan Line Effect */}
      <ScanLine />

      {/* Navigation */}
      <Navigation socials={portfolioData.socials} />

      {/* Hero Section */}
      <HeroSection data={portfolioData.hero} />

      {/* About Section */}
      <AboutSection data={portfolioData.about} />

      {/* Tech Stack Section */}
      <TechStackSection tech={portfolioData.tech} />

      {/* Projects Section */}
      <ProjectsSection projects={portfolioData.projects} />

      {/* Experience Section */}
      <ExperienceSection experience={portfolioData.experience} />

      {/* Contact Section */}
      <ContactSection socials={portfolioData.socials} />

      {/* Footer */}
      <footer className="mt-32 border-t border-[#00ff96]/30 relative">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-white/60 font-mono"
          >
            © {new Date().getFullYear()} <span className="text-[#00ff96]">DHARMARAJA</span>. ALL RIGHTS RESERVED.
          </motion.div>
          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {["HOME", "PROJECTS", "CONTACT"].map((link) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                whileHover={{ y: -2, scale: 1.1 }}
                className="text-sm text-white/60 hover:text-[#00ff96] transition-colors relative group font-mono uppercase"
              >
                {link}
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#00ff96] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </motion.a>
            ))}
          </motion.div>
        </div>
        <div className="text-center py-4 border-t border-[#00ff96]/10">
          <motion.p
            className="text-xs text-white/40 font-mono"
            animate={{ opacity: [0.4, 0.6, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            BUILT WITH REACT, FRAMER MOTION & TAILWIND CSS
          </motion.p>
        </div>
      </footer>
    </main>
  );
}
