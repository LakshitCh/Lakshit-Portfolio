"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import TechIcon from "@/components/ui/TechIcon";

interface Skill { name: string; category: string; }
interface Props { bio: string; skills: Skill[]; }

const categoryLabels: Record<string, string> = {
  language: "Languages", framework: "Frameworks & Libraries",
  tool: "Tools & Platforms", hardware: "Hardware",
};
const categoryOrder = ["language", "framework", "tool", "hardware"];

export default function AboutSection({ bio, skills }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const grouped = categoryOrder
    .map((cat) => ({ label: categoryLabels[cat] || cat, items: skills.filter((s) => s.category === cat) }))
    .filter((g) => g.items.length > 0);

  return (
    <section id="about" className="section-padding relative overflow-hidden" ref={ref}>
      <div className="max-w-6xl mx-auto relative z-10">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24 text-center"
        >
          <p className="text-white/30 text-xs tracking-[0.4em] uppercase mb-4 font-medium">About</p>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold">
            A bit about <span className="text-gradient">me</span>
          </h2>
        </motion.div>

        {/* bio */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto mb-28"
        >
          <div className="rounded-3xl border border-white/5 p-10 sm:p-14 bg-white/[0.02]">
            <p className="text-white/50 text-base sm:text-lg leading-[2] text-center">{bio}</p>
          </div>
        </motion.div>

        {/* skills — icon grid per category */}
        <div className="space-y-20">
          {grouped.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + gi * 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-[11px] text-white/20 uppercase tracking-[0.3em] mb-8 text-center font-semibold">
                {group.label}
              </h3>
              <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
                {group.items.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.6, y: 25 }}
                    animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: 0.5 + gi * 0.15 + si * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <TechIcon name={skill.name} size={40} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
