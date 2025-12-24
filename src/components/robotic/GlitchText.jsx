import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const GlitchText = ({ 
  children, 
  className,
  intensity = "medium",
  as: Component = "span" 
}) => {
  const intensities = {
    low: "0 0 5px rgba(0, 255, 150, 0.3)",
    medium: "0 0 10px rgba(0, 255, 150, 0.5), 0 0 20px rgba(0, 255, 150, 0.3)",
    high: "0 0 15px rgba(0, 255, 150, 0.7), 0 0 30px rgba(0, 255, 150, 0.5), 0 0 45px rgba(0, 255, 150, 0.3)",
  };

  const ComponentTag = Component;

  return (
    <motion.div
      as={ComponentTag}
      className={cn("relative inline-block", className)}
      style={{
        textShadow: intensities[intensity],
      }}
      animate={{
        textShadow: [
          intensities[intensity],
          "0 0 20px rgba(0, 255, 150, 0.8), 0 0 30px rgba(0, 255, 150, 0.6)",
          intensities[intensity],
        ],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
};

