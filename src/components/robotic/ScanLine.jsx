import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export const ScanLine = () => {
  const [windowHeight, setWindowHeight] = useState(0);

  useEffect(() => {
    setWindowHeight(window.innerHeight);
    const handleResize = () => setWindowHeight(window.innerHeight);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-50"
      style={{
        background: "linear-gradient(to bottom, transparent, rgba(0, 255, 150, 0.1), transparent)",
        height: "2px",
      }}
      animate={{
        y: [0, windowHeight, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
};

