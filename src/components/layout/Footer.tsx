import { Mail, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-14 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-[13px] text-white/20">
          © {new Date().getFullYear()} Lakshit Choudhary
        </div>

        <div className="flex items-center gap-4">
          {[
            { href: "https://github.com/LakshitCh", icon: <GithubIcon size={16} />, label: "GitHub" },
            { href: "https://www.linkedin.com/in/lakshit-choudhary-848057376", icon: <LinkedinIcon size={16} />, label: "LinkedIn" },
            { href: "mailto:lakshitch.15@gmail.com", icon: <Mail size={16} />, label: "Email" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="magnetic w-11 h-11 rounded-full border border-white/5 flex items-center justify-center text-white/20 hover:text-white hover:border-white/20 transition-all duration-300"
              aria-label={link.label}
            >
              {link.icon}
            </a>
          ))}
        </div>

        <a href="#home" className="magnetic text-white/20 hover:text-white transition-colors duration-300 flex items-center gap-1 text-[13px]">
          Back to top <ArrowUp size={12} />
        </a>
      </div>
    </footer>
  );
}
