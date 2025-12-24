import { motion } from "framer-motion";
import { Target, Zap, Award } from "lucide-react";
import { DataPanel } from "../robotic/DataPanel";
import { GlitchText } from "../robotic/GlitchText";

export const AboutSection = ({ data }) => {
  const features = [
    {
      icon: Target,
      title: "PRECISION",
      description: data.features?.precision || "Clean architecture, state management, testability, and performance budgets.",
    },
    {
      icon: Zap,
      title: "EFFICIENCY",
      description: data.features?.efficiency || "CI/CD, codegen, conventions, and dev‑ex optimizations that scale teams.",
    },
    {
      icon: Award,
      title: "EXCELLENCE",
      description: data.features?.excellence || "Shipped apps with thousands of users, strong reliability, and crisp UX.",
    },
  ];

  return (
    <section id="about" className="py-20 relative">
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
            SYSTEM SPECIFICATIONS
          </motion.p>
          <GlitchText
            as="h2"
            intensity="medium"
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[#00ff96] font-mono"
          >
            {data.title || "ABOUT"}
          </GlitchText>
          {data.description && (
            <p className="text-white/70 font-mono text-lg max-w-2xl mx-auto leading-relaxed">
              {data.description}
            </p>
          )}
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <DataPanel
                title={feature.title}
                icon={feature.icon}
                className="h-full"
              >
                {feature.description}
              </DataPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

