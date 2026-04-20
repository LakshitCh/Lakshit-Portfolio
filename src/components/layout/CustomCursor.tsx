"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (isAdmin) {
      document.documentElement.classList.remove("custom-cursor-active");
      setVisible(false);
      return;
    }

    setVisible(true);
    document.documentElement.classList.add("custom-cursor-active");

    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });

    const handleOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, [role='button'], input, textarea, select, .magnetic")) {
        setHovering(true);
      }
    };
    const handleOut = () => setHovering(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", handleOver);
    window.addEventListener("mouseout", handleOut);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mouseout", handleOut);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [isAdmin]);

  if (!visible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[10000]"
      style={{
        width: 20,
        height: 20,
        background: "#ffffff",
        mixBlendMode: "difference",
      }}
      animate={{
        x: pos.x - 10,
        y: pos.y - 10,
        scale: hovering ? 3.5 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 22,
        mass: 0.5,
      }}
    />
  );
}
