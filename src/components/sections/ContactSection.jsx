import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Zap, Briefcase, Target } from "lucide-react";
import { HudBorder } from "../robotic/HudBorder";
import { MechanicalButton } from "../robotic/MechanicalButton";
import { DataPanel } from "../robotic/DataPanel";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { GlitchText } from "../robotic/GlitchText";

export const ContactSection = ({ socials }) => {
  const [sending, setSending] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");

    const mailto = `mailto:dharmaraja@example.com?subject=Portfolio%20Contact%20—%20${encodeURIComponent(
      String(name)
    )}&body=${encodeURIComponent(String(message))}%0A%0AFrom:%20${encodeURIComponent(
      String(email)
    )}`;
    window.location.href = mailto;
    setTimeout(() => setSending(false), 600);
  };

  return (
    <section id="contact" className="py-20 relative">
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
            COMMUNICATION PROTOCOL
          </motion.p>
          <GlitchText
            as="h2"
            intensity="medium"
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[#00ff96] font-mono"
          >
            CONTACT
          </GlitchText>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <HudBorder className="bg-[#0a0a0a]/90 backdrop-blur-sm p-8">
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div whileFocus={{ scale: 1.02 }}>
                    <Input
                      name="name"
                      placeholder="NAME"
                      required
                      className="bg-[#1a1a1a] border-[#00ff96]/30 text-white placeholder:text-white/40 focus:border-[#00ff96] focus:ring-[#00ff96]/20 font-mono uppercase"
                    />
                  </motion.div>
                  <motion.div whileFocus={{ scale: 1.02 }}>
                    <Input
                      name="email"
                      type="email"
                      placeholder="EMAIL"
                      required
                      className="bg-[#1a1a1a] border-[#00ff96]/30 text-white placeholder:text-white/40 focus:border-[#00ff96] focus:ring-[#00ff96]/20 font-mono uppercase"
                    />
                  </motion.div>
                </div>
                <motion.div whileFocus={{ scale: 1.01 }}>
                  <Textarea
                    name="message"
                    placeholder="MESSAGE..."
                    rows={6}
                    required
                    className="bg-[#1a1a1a] border-[#00ff96]/30 text-white placeholder:text-white/40 focus:border-[#00ff96] focus:ring-[#00ff96]/20 resize-none font-mono"
                  />
                </motion.div>
                <MechanicalButton
                  type="submit"
                  disabled={sending}
                  className="w-full md:w-auto"
                >
                  {sending ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="inline-block mr-2"
                      >
                        <Zap className="w-4 h-4" />
                      </motion.span>
                      TRANSMITTING...
                    </>
                  ) : (
                    <>
                      SEND MESSAGE <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </MechanicalButton>
              </form>
            </HudBorder>
          </motion.div>

          <div className="space-y-6">
            <DataPanel
              title="CONNECT"
              icon={Briefcase}
            >
              <div className="space-y-2">
                {socials.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ x: 4, scale: 1.02 }}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#1a1a1a] transition-all group"
                  >
                    <social.icon className="w-4 h-4 text-[#00ff96] group-hover:text-[#00ff96]" />
                    <span className="text-white/80 group-hover:text-white font-mono text-xs uppercase">
                      {social.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </DataPanel>

            <DataPanel
              title="AVAILABILITY"
              icon={Target}
            >
              <p className="text-sm text-white/70 leading-relaxed font-mono">
                I typically reply within 24–48 hours. Share goals, scope, timeline, and budget to get started quickly.
              </p>
              <motion.div
                className="mt-4 flex items-center gap-2 text-[#00ff96]"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Target className="w-4 h-4" />
                <span className="text-xs font-mono uppercase">OPEN FOR NEW OPPORTUNITIES</span>
              </motion.div>
            </DataPanel>
          </div>
        </div>
      </div>
    </section>
  );
};

