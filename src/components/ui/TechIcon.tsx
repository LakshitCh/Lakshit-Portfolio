"use client";

import {
  COriginal,
  CplusplusOriginal,
  PythonOriginal,
  JavascriptOriginal,
  Html5Original,
  Css3Original,
  ReactOriginal,
  NextjsOriginal,
  NodejsOriginal,
  FlutterOriginal,
  PytorchOriginal,
  OpencvOriginal,
  PandasOriginal,
  NumpyOriginal,
  MatplotlibOriginal,
  GitOriginal,
  FigmaOriginal,
  VercelOriginal,
  NetlifyOriginal,
  ArduinoOriginal,
  TailwindcssOriginal,
} from "devicons-react";
import { Cpu } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "C": COriginal,
  "C++": CplusplusOriginal,
  "Python": PythonOriginal,
  "JavaScript": JavascriptOriginal,
  "HTML5": Html5Original,
  "CSS3": Css3Original,
  "React": ReactOriginal,
  "Next.js": NextjsOriginal,
  "Node.js": NodejsOriginal,
  "Flutter": FlutterOriginal,
  "PyTorch": PytorchOriginal,
  "OpenCV": OpencvOriginal,
  "Pandas": PandasOriginal,
  "NumPy": NumpyOriginal,
  "Matplotlib": MatplotlibOriginal,
  "Git": GitOriginal,
  "Figma": FigmaOriginal,
  "Vercel": VercelOriginal,
  "Netlify": NetlifyOriginal,
  "Arduino": ArduinoOriginal,
  "Tailwind CSS": TailwindcssOriginal,
};

interface TechIconProps {
  name: string;
  size?: number;
  showLabel?: boolean;
}

export default function TechIcon({ name, size = 36, showLabel = true }: TechIconProps) {
  const Icon = iconMap[name];

  return (
    <div className="flex flex-col items-center gap-3 group">
      <div className="p-4 rounded-2xl border border-white/5 bg-white/[0.02] flex items-center justify-center transition-all duration-400 group-hover:scale-110 group-hover:border-white/15 group-hover:bg-white/[0.05]">
        {Icon ? <Icon size={size} /> : <Cpu size={size} className="text-white/40" />}
      </div>
      {showLabel && (
        <span className="text-[11px] text-white/20 group-hover:text-white/50 transition-colors duration-300">{name}</span>
      )}
    </div>
  );
}

export function TechPill({ name }: { name: string }) {
  const Icon = iconMap[name];
  return (
    <span className="inline-flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-full border border-white/8 bg-white/[0.03] text-white/40 font-medium">
      {Icon && <Icon size={14} />}
      {name}
    </span>
  );
}
