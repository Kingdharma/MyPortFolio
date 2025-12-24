import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { GlitchText } from "../robotic/GlitchText";
import { MechanicalButton } from "../robotic/MechanicalButton";
import { StatusIndicator } from "../robotic/StatusIndicator";
import { CircuitPattern } from "../robotic/CircuitPattern";

export const HeroSection = ({ data }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <CircuitPattern />
      
      {/* Grid background */}
      <div className="absolute inset-0 robotic-grid opacity-30" />
      
      {/* Scan lines */}
      <div className="absolute inset-0 scanline-overlay" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 grid lg:grid-cols-2 gap-8 sm:gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Status bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 mb-6"
          >
            <StatusIndicator status="active" label="ONLINE" />
            <span className="text-xs font-mono text-[#00ff96]/60 uppercase tracking-wider">
              SYSTEM OPERATIONAL
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="text-white font-mono">{"< "}</span>
            <GlitchText intensity="high" className="text-[#00ff96] font-mono">
              {data.name}
            </GlitchText>
            <span className="text-white font-mono">{" />"}</span>
            <br />
            <span className="text-white/80 font-mono text-2xl md:text-3xl block mt-4">
              {data.title}
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-white/70 font-mono text-base md:text-lg mb-8 leading-relaxed max-w-xl"
          >
            {data.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <MechanicalButton
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              VIEW PORTFOLIO <ArrowRight className="w-4 h-4" />
            </MechanicalButton>
            <MechanicalButton
              variant="secondary"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              INITIATE CONTACT
            </MechanicalButton>
          </motion.div>

          {/* Tech stack indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-12 flex flex-wrap gap-4"
          >
            {data.techStack?.map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.1 }}
                className="px-4 py-2 bg-[#1a1a1a] border border-[#00ff96]/30 font-mono text-xs text-[#00ff96] uppercase tracking-wider"
              >
                {tech}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Image/Visual Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative hud-border bg-[#0a0a0a]/90 p-4 sm:p-6 w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] lg:max-w-[400px]">
            <div className="aspect-[3/4] relative overflow-hidden">
              <motion.img
                src={data.image}
                alt={data.name}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
            <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-[#1a1a1a] border border-[#00ff96]/20">
              <div className="flex items-center gap-2 mb-2">
                <StatusIndicator status="active" />
                <span className="text-xs font-mono text-[#00ff96] uppercase">
                  PROFILE LOADED
                </span>
              </div>
              <p className="text-xs font-mono text-white/60 leading-relaxed">
                {data.bio}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

