"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, Suspense, lazy } from "react";
import { ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

const Spline = lazy(() => import("@splinetool/react-spline"));

interface Props {
  name: string;
  tagline: string;
}

function KineticText({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(" ");
  let charIndex = 0;

  return (
    <>
      {words.map((word, wi) => (
        <span key={wi} className={`inline-block ${wi < words.length - 1 ? "mr-[0.3em]" : ""}`}>
          {word.split("").map((char, ci) => {
            const idx = charIndex++;
            return (
              <motion.span
                key={ci}
                initial={{ opacity: 0, y: 80, rotateX: -60, scale: 0.7 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                transition={{
                  delay: delay + idx * 0.04,
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
                style={{ transformOrigin: "bottom center" }}
              >
                {char}
              </motion.span>
            );
          })}
          {wi < words.length - 1 && (() => { charIndex++; return null; })()}
        </span>
      ))}
    </>
  );
}

export default function HeroSection({ name, tagline }: Props) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const splineY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const splineScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Spline 3D scene — behind everything */}
      <motion.div
        style={{ y: splineY, scale: splineScale }}
        className="absolute inset-0 z-[2] opacity-50"
      >
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-full border border-white/10 border-t-white/40"
              />
            </div>
          }
        >
          <Spline scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" />
        </Suspense>
      </motion.div>

      {/* strong gradient overlays for text contrast */}
      <div className="absolute inset-0 z-[3] bg-gradient-to-b from-[#050505] via-[#050505]/40 to-[#050505]" />
      <div className="absolute inset-0 z-[3] bg-gradient-to-r from-[#050505]/70 via-transparent to-[#050505]/70" />

      {/* text content — max z-index, stark white */}
      <motion.div
        style={{ y: textY }}
        className="relative z-[50] max-w-5xl mx-auto px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="mb-8"
        >
          <span className="inline-block px-5 py-2 rounded-full border border-white/10 text-[11px] tracking-[0.4em] uppercase text-white/50 font-medium">
            Hey, I&apos;m
          </span>
        </motion.div>

        <h1
          className="font-heading text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] font-bold tracking-tight leading-[0.95] mb-8 text-white"
          style={{ textShadow: "0 4px 30px rgba(0,0,0,0.8)" }}
        >
          <KineticText text={name} delay={0.3} />
        </h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-8 h-[2px] w-20 bg-gradient-to-r from-transparent via-white/40 to-transparent origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7 }}
          className="text-white/50 text-base sm:text-xl max-w-lg mx-auto mb-14 leading-relaxed tracking-wide"
        >
          {tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <a href="#projects" className="btn-primary magnetic">View My Work</a>
          <a href="#contact" className="btn-outline magnetic">Get In Touch</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="flex items-center justify-center gap-5 mt-16"
        >
          <a href="https://github.com/LakshitCh" target="_blank" rel="noopener noreferrer" className="magnetic w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/30 transition-all duration-400">
            <GithubIcon size={20} />
          </a>
          <a href="https://www.linkedin.com/in/lakshit-choudhary-848057376" target="_blank" rel="noopener noreferrer" className="magnetic w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/30 transition-all duration-400">
            <LinkedinIcon size={20} />
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[50] flex flex-col items-center gap-2"
      >
        <span className="text-white/25 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
          <ArrowDown size={14} className="text-white/25" />
        </motion.div>
      </motion.div>
    </section>
  );
}
