import { motion } from "framer-motion";
import { HudBorder } from "./HudBorder";
import { cn } from "@/lib/utils";

export const DataPanel = ({ 
  title, 
  children, 
  className,
  icon: Icon,
  animated = true 
}) => {
  return (
    <motion.div
      initial={animated ? { opacity: 0, y: 20 } : {}}
      whileInView={animated ? { opacity: 1, y: 0 } : {}}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn("relative", className)}
    >
      <HudBorder className="bg-[#0a0a0a]/90 backdrop-blur-sm p-6">
        {title && (
          <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#00ff96]/30">
            {Icon && (
              <div className="p-2 bg-[#00ff96]/10 border border-[#00ff96]/30">
                <Icon className="w-4 h-4 text-[#00ff96]" />
              </div>
            )}
            <h3 className="text-[#00ff96] font-mono text-sm uppercase tracking-wider">
              {title}
            </h3>
          </div>
        )}
        <div className="text-white/80 font-mono text-sm leading-relaxed">
          {children}
        </div>
      </HudBorder>
    </motion.div>
  );
};

