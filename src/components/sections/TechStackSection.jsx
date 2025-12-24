import { motion } from "framer-motion";
import { HudBorder } from "../robotic/HudBorder";
import { GlitchText } from "../robotic/GlitchText";

export const TechStackSection = ({ tech }) => {
  return (
    <section id="stack" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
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
            TECHNOLOGY MATRIX
          </motion.p>
          <GlitchText
            as="h2"
            intensity="medium"
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[#00ff96] font-mono"
          >
            TECH STACK
          </GlitchText>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {tech.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                rotateX: 5,
              }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <HudBorder className="p-6 text-center bg-[#0a0a0a]/90 backdrop-blur-sm cursor-pointer group">
                <motion.div
                  className="relative z-10"
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="text-base font-bold text-white mb-2 font-mono">
                    {item.name}
                  </div>
                  <div className="text-[10px] text-white/60 leading-tight font-mono">
                    {item.tag}
                  </div>
                </motion.div>
                {/* Hover glow effect */}
                <motion.div
                  className="absolute inset-0 bg-[#00ff96]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
              </HudBorder>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

