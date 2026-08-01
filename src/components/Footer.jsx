import React from "react";
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";

export default function Footer() {
  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-slate-200 dark:border-white/10">
      <div className="section-container py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-display font-bold text-lg">
            Aown<span className="gradient-text">.Raza</span>
          </p>
          <p className="text-xs text-ink-500 dark:text-slate-500 mt-1">
            Data Analyst — SQL · Python · Power BI · Excel
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="mailto:aown02092@gmail.com"
            className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:border-brand-purple/50 transition-colors"
            aria-label="Email"
          >
            <FiMail size={16} />
          </a>
          <a
            href="https://linkedin.com/in/aown-raza-8a6606385"
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:border-brand-purple/50 transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={16} />
          </a>
          <a
            href="https://github.com/Aown433"
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:border-brand-purple/50 transition-colors"
            aria-label="GitHub"
          >
            <FiGithub size={16} />
          </a>
          <button
            onClick={scrollTop}
            className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center text-white hover:scale-105 transition-transform"
            aria-label="Scroll to top"
          >
            <FiArrowUp size={16} />
          </button>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-white/10 py-5">
        <p className="text-center text-xs text-ink-400 dark:text-slate-500">
          © {new Date().getFullYear()} Aown Raza. Built with React, Tailwind
          CSS & Framer Motion.
        </p>
      </div>
    </footer>
  );
}
