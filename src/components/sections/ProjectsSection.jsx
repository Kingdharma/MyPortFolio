import { motion } from "framer-motion";
import { ExternalLink, Code2, Sparkles } from "lucide-react";
import { HudBorder } from "../robotic/HudBorder";
import { MechanicalButton } from "../robotic/MechanicalButton";
import { GlitchText } from "../robotic/GlitchText";

export const ProjectsSection = ({ projects }) => {
  return (
    <section id="projects" className="py-20 relative">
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
            PROJECT ARCHIVE
          </motion.p>
          <GlitchText
            as="h2"
            intensity="medium"
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[#00ff96] font-mono"
          >
            PROJECTS
          </GlitchText>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <HudBorder className="overflow-hidden bg-[#0a0a0a]/90 backdrop-blur-sm group cursor-pointer">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.6 }}
                  />
                  {project.spotlight && (
                    <motion.div
                      className="absolute top-4 left-4"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.2, type: "spring" }}
                    >
                      <span className="text-[10px] px-3 py-1.5 bg-[#00ff96] text-black font-mono font-bold uppercase flex items-center gap-1">
                        <Sparkles size={10} /> FEATURED
                      </span>
                    </motion.div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-white font-mono">
                      {project.title}
                    </h3>
                  </div>
                  
                  <p className="text-white/70 text-sm mb-4 font-mono leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, j) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: j * 0.05 }}
                        className="px-3 py-1 text-[10px] rounded bg-[#1a1a1a] border border-[#00ff96]/30 text-[#00ff96] font-mono uppercase"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <MechanicalButton
                      variant="primary"
                      onClick={() => window.open(project.live, "_blank")}
                      className="flex-1 text-xs py-2"
                    >
                      LIVE <ExternalLink className="w-3 h-3" />
                    </MechanicalButton>
                    <MechanicalButton
                      variant="secondary"
                      onClick={() => window.open(project.code, "_blank")}
                      className="flex-1 text-xs py-2"
                    >
                      CODE <Code2 className="w-3 h-3" />
                    </MechanicalButton>
                  </div>
                </div>
              </HudBorder>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

