import { motion } from "framer-motion";
import { useState } from "react";
import { Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { GlitchText } from "../robotic/GlitchText";
import { StatusIndicator } from "../robotic/StatusIndicator";

export const Navigation = ({ socials }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "#about", label: "ABOUT" },
    { href: "#stack", label: "STACK" },
    { href: "#projects", label: "PROJECTS" },
    { href: "#experience", label: "EXPERIENCE" },
    { href: "#contact", label: "CONTACT" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 backdrop-blur-2xl bg-black/80 border-b border-[#00ff96]/30 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.a
          href="#home"
          className="font-bold text-xl tracking-tight"
          whileHover={{ scale: 1.05 }}
        >
          <GlitchText intensity="low" className="text-[#00ff96] font-mono">
            {"<PORTFOLIO />"}
          </GlitchText>
        </motion.a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="relative px-3 py-2 text-sm text-white/70 hover:text-[#00ff96] transition-colors font-mono uppercase tracking-wider"
              whileHover={{ y: -2 }}
            >
              {link.label}
              <motion.span
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00ff96]"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </nav>

        {/* Social Links */}
        <div className="hidden md:flex items-center gap-2">
          {socials.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="p-2.5 rounded-xl bg-[#1a1a1a] hover:bg-[#00ff96]/10 border border-[#00ff96]/30 transition-all"
            >
              <social.icon size={18} className="text-[#00ff96]" />
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-[#00ff96]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-[#00ff96]/30 bg-black/95"
        >
          <nav className="flex flex-col p-4 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-3 py-2 text-sm text-white/70 hover:text-[#00ff96] transition-colors font-mono uppercase tracking-wider"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-2 pt-4 border-t border-[#00ff96]/30">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2 rounded-xl bg-[#1a1a1a] border border-[#00ff96]/30"
                >
                  <social.icon size={18} className="text-[#00ff96]" />
                </a>
              ))}
            </div>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
};

