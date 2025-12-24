import { motion } from "framer-motion";

export const CircuitPattern = ({ className = "" }) => {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg className="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="none">
        <defs>
          <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="1" fill="rgba(0, 255, 150, 0.5)" />
            <circle cx="50" cy="10" r="1" fill="rgba(0, 255, 150, 0.5)" />
            <circle cx="90" cy="10" r="1" fill="rgba(0, 255, 150, 0.5)" />
            <line x1="10" y1="10" x2="50" y2="10" stroke="rgba(0, 255, 150, 0.3)" strokeWidth="0.5" />
            <line x1="50" y1="10" x2="90" y2="10" stroke="rgba(0, 255, 150, 0.3)" strokeWidth="0.5" />
            <line x1="50" y1="10" x2="50" y2="50" stroke="rgba(0, 255, 150, 0.3)" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="1.5" fill="rgba(0, 255, 150, 0.6)" />
            <line x1="50" y1="50" x2="90" y2="50" stroke="rgba(0, 255, 150, 0.3)" strokeWidth="0.5" />
            <line x1="50" y1="50" x2="50" y2="90" stroke="rgba(0, 255, 150, 0.3)" strokeWidth="0.5" />
            <circle cx="50" cy="90" r="1" fill="rgba(0, 255, 150, 0.5)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit)" />
      </svg>
      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

