import { motion } from "framer-motion";
import { HudBorder } from "../robotic/HudBorder";
import { StatusIndicator } from "../robotic/StatusIndicator";
import { GlitchText } from "../robotic/GlitchText";

export const ExperienceSection = ({ experience }) => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.p
            className="text-xs font-mono text-[#00ff96] uppercase tracking-[0.2em] mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            OPERATIONAL HISTORY
          </motion.p>
          <GlitchText
            as="h2"
            intensity="medium"
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[#00ff96] font-mono"
          >
            EXPERIENCE
          </GlitchText>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <motion.div
            className="absolute left-2 top-0 bottom-0 w-0.5"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            style={{
              background: "linear-gradient(to bottom, #00ff96, #00ff96, #00ff96)",
              boxShadow: "0 0 10px rgba(0, 255, 150, 0.5)",
            }}
          />
          
          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="relative pl-8"
              >
                {/* Timeline dot */}
                <motion.div
                  className="absolute left-0 top-2 h-4 w-4 rounded-full bg-[#00ff96] shadow-lg"
                  animate={{
                    boxShadow: [
                      "0 0 10px rgba(0, 255, 150, 0.5)",
                      "0 0 20px rgba(0, 255, 150, 0.8)",
                      "0 0 10px rgba(0, 255, 150, 0.5)",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                
                <HudBorder className="bg-[#0a0a0a]/90 backdrop-blur-sm p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white font-bold text-lg font-mono">
                      {exp.role}
                    </h4>
                    <span className="text-xs px-3 py-1 bg-[#1a1a1a] border border-[#00ff96]/30 text-[#00ff96] font-mono uppercase">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-white/80 text-sm mb-4 font-mono font-medium">
                    {exp.org}
                  </p>
                  <ul className="space-y-2">
                    {exp.bullets.map((bullet, j) => (
                      <motion.li
                        key={j}
                        className="text-sm text-white/70 flex items-start gap-2 font-mono"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: j * 0.1 }}
                      >
                        <span className="text-[#00ff96] mt-1.5">▸</span>
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                </HudBorder>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

