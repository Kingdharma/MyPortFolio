import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const MechanicalButton = ({ 
  children, 
  className, 
  onClick, 
  variant = "primary",
  disabled = false,
  ...props 
}) => {
  const variants = {
    primary: "bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border-[#00ff96] text-[#00ff96]",
    secondary: "bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] border-[#666] text-white",
    danger: "bg-gradient-to-br from-[#2a1a1a] to-[#1a1a1a] border-[#ff3333] text-[#ff3333]",
  };

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "relative px-6 py-3 border-2 font-mono text-sm uppercase tracking-wider",
        "transition-all duration-300",
        "before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent",
        "before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700",
        variants[variant],
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      whileHover={!disabled ? { scale: 1.05, boxShadow: "0 0 20px rgba(0, 255, 150, 0.5)" } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
      {/* Corner brackets */}
      <span className="absolute top-1 left-1 text-[#00ff96] opacity-60">[</span>
      <span className="absolute top-1 right-1 text-[#00ff96] opacity-60">]</span>
    </motion.button>
  );
};

