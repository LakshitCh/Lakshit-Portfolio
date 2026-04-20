"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Clock } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { TechPill } from "@/components/ui/TechIcon";

interface Project {
  id: string; title: string; slug: string; description: string;
  long_description?: string | null; image_url?: string | null;
  live_url?: string | null; github_url?: string | null;
  tech_stack: string[]; is_featured: boolean; is_coming_soon: boolean;
}

interface Props { projects: Project[]; }

export default function ProjectsSection({ projects }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const featured = projects.filter((p) => p.is_featured);
  const others = projects.filter((p) => !p.is_featured);

  return (
    <section id="projects" className="section-padding relative overflow-hidden" ref={ref}>
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24 text-center"
        >
          <p className="text-white/30 text-xs tracking-[0.4em] uppercase mb-4 font-medium">Work</p>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </motion.div>

        {/* featured projects — massive cards */}
        {featured.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative group rounded-3xl border border-white/5 bg-white/[0.02] glow-border p-10 sm:p-16 mb-16 overflow-hidden"
          >
            {project.is_coming_soon && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 }}
                className="absolute top-8 right-8 flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/10 text-white/40 text-xs font-semibold"
              >
                <Clock size={13} /> Coming Soon
              </motion.div>
            )}

            <div className="grid md:grid-cols-2 gap-14 items-center relative z-10">
              <div>
                <h3 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight text-white">{project.title}</h3>
                <p className="text-white/40 leading-relaxed mb-8 text-base sm:text-lg">{project.description}</p>

                <div className="flex flex-wrap gap-2.5 mb-10">
                  {project.tech_stack.map((tech) => (
                    <TechPill key={tech} name={tech} />
                  ))}
                </div>

                <div className="flex gap-5">
                  {project.live_url && (
                    <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="btn-primary magnetic">
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}
                  {project.github_url && (
                    <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="btn-outline magnetic">
                      <GithubIcon size={15} /> Source
                    </a>
                  )}
                </div>
              </div>

              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/5 bg-white/[0.02] flex items-center justify-center">
                {project.image_url ? (
                  <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center justify-center p-10 w-full h-full">
                    <motion.div
                      animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
                      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                      className="w-20 h-20 mb-5 rounded-2xl border border-white/10 flex items-center justify-center"
                    >
                      <span className="text-4xl">🚀</span>
                    </motion.div>
                    <p className="text-white/20 text-sm">Preview coming soon</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {/* other projects — broken grid */}
        {others.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {others.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50, scale: 0.92 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{
                  duration: 0.65,
                  delay: 0.4 + i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-2xl border border-white/5 bg-white/[0.02] glow-border p-8 flex flex-col ${
                  i % 3 === 1 ? "sm:translate-y-12" : ""
                }`}
              >
                <h3 className="font-heading text-xl font-bold mb-3 text-white">{project.title}</h3>
                <p className="text-white/35 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech_stack.map((tech) => (
                    <TechPill key={tech} name={tech} />
                  ))}
                </div>
                <div className="flex gap-3">
                  {project.github_url && (
                    <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="magnetic w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/30 transition-all duration-300">
                      <GithubIcon size={16} />
                    </a>
                  )}
                  {project.live_url && (
                    <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="magnetic w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/30 transition-all duration-300">
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
