"use client";

import { useRef, useState } from "react";
import { motion, useInView, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Send, Loader2, CheckCircle, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

// Magnetic wrapper — element pulls toward cursor on hover
function MagneticWrap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMouse = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.35);
    y.set((e.clientY - cy) * 0.35);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      if (res.ok) { setStatus("sent"); form.reset(); }
      else { setStatus("error"); }
    } catch { setStatus("error"); }
  };

  const inputClass = "w-full px-0 py-5 bg-transparent border-b border-white/10 text-white text-lg placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors duration-500";

  return (
    <section id="contact" className="section-padding relative overflow-hidden" ref={ref}>
      <div className="max-w-6xl mx-auto relative z-10">
        {/* massive dramatic heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24"
        >
          <p className="text-white/30 text-xs tracking-[0.4em] uppercase mb-6 font-medium">Contact</p>
          <h2 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] font-bold leading-[1.05] tracking-tight">
            Let&apos;s build
            <br />
            <span className="text-gradient">something great.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20">
          {/* form — border-only inputs */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2"
          >
            <input type="hidden" name="access_key" value={process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || ""} />
            <input type="text" name="name" placeholder="Your name" required maxLength={100} className={inputClass} />
            <input type="email" name="email" placeholder="Your email" required maxLength={200} className={inputClass} />
            <textarea name="message" placeholder="Tell me about your project..." required rows={4} maxLength={2000} className={`${inputClass} resize-none`} />

            <div className="pt-8">
              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className="btn-primary magnetic disabled:opacity-40"
              >
                {status === "sending" && <Loader2 size={16} className="animate-spin" />}
                {status === "sent" && <CheckCircle size={16} />}
                {(status === "idle" || status === "error") && <Send size={16} />}
                {status === "idle" && "Send Message"}
                {status === "sending" && "Sending..."}
                {status === "sent" && "Sent!"}
                {status === "error" && "Try Again"}
              </button>
            </div>
            {status === "error" && <p className="text-red-400 text-sm mt-2">Something went wrong. Please try again.</p>}
          </motion.form>

          {/* right side — info + magnetic social icons */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between"
          >
            <div>
              <p className="text-white/40 text-base leading-[1.8] mb-12 max-w-md">
                I&apos;m always open to interesting conversations, collaboration opportunities,
                or just geeking out about tech.
              </p>

              <a href="mailto:lakshitch.15@gmail.com" className="magnetic inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors duration-400 mb-3">
                lakshitch.15@gmail.com <ArrowUpRight size={14} />
              </a>
            </div>

            {/* magnetic social links */}
            <div className="flex gap-5 mt-12">
              {[
                { href: "https://github.com/LakshitCh", icon: <GithubIcon size={22} />, label: "GitHub" },
                { href: "https://www.linkedin.com/in/lakshit-choudhary-848057376", icon: <LinkedinIcon size={22} />, label: "LinkedIn" },
              ].map((s) => (
                <MagneticWrap key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="magnetic w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/30 transition-all duration-400 group"
                    aria-label={s.label}
                  >
                    {s.icon}
                  </a>
                </MagneticWrap>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
