import { motion } from "framer-motion";

export const StatusIndicator = ({ status = "active", label }) => {
  const statusColors = {
    active: "bg-[#00ff96]",
    warning: "bg-[#ffaa00]",
    error: "bg-[#ff3333]",
    idle: "bg-[#666]",
  };

  return (
    <div className="flex items-center gap-2">
      <motion.div
        className={`w-2 h-2 rounded-full ${statusColors[status]}`}
        animate={{
          opacity: [1, 0.5, 1],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      {label && (
        <span className="text-xs font-mono text-white/60 uppercase tracking-wider">
          {label}
        </span>
      )}
    </div>
  );
};

