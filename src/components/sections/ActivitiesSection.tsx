"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users } from "lucide-react";

interface Activity { name: string; role: string; }
interface Props { activities: Activity[]; }

export default function ActivitiesSection({ activities }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding relative" ref={ref}>
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <p className="text-white/30 text-xs tracking-[0.4em] uppercase mb-4 font-medium">Beyond Code</p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold">
            Campus <span className="text-gradient">Life</span>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-5">
          {activities.map((act, i) => (
            <motion.div
              key={act.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-3xl border border-white/5 bg-white/[0.02] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-all duration-500 hover:bg-white/[0.04] hover:border-white/10"
            >
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/30 group-hover:text-white transition-colors duration-500 shrink-0">
                  <Users size={22} />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-white tracking-wide mb-1">{act.name}</h3>
                  <p className="text-sm text-white/40">{act.role}</p>
                </div>
              </div>
              
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/5 to-transparent hidden sm:block mx-10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
