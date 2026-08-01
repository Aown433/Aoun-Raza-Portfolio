import React from "react";
import { motion } from "framer-motion";
import { FiDownload, FiMail, FiArrowDown } from "react-icons/fi";
import { useTypingEffect } from "../hooks/useTypingEffect";

const ROLES = [
  "Data Analyst",
  "Power BI Developer",
  "SQL Specialist",
  "Python Data Wrangler",
];

export default function Hero() {
  const typed = useTypingEffect(ROLES, {
    typingSpeed: 90,
    deletingSpeed: 45,
    pauseTime: 1400,
  });

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-20 bg-hero-gradient-light dark:bg-hero-gradient-dark"
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black_10%,transparent_70%)] animate-gridMove" />

      {/* Floating blobs */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-brand-blue/30 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-40 -right-20 w-96 h-96 bg-brand-purple/30 rounded-full blur-3xl animate-blob [animation-delay:4s]" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-brand-cyan/20 rounded-full blur-3xl animate-blob [animation-delay:8s]" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
          <div>
            {/* Badge — sits cleanly above heading, no overlap */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="eyebrow flex items-center gap-2 mb-6 w-fit"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="heading-xl mb-4"
            >
              Hi, I'm{" "}
              <span className="gradient-text">Aown Raza</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-10 mb-6"
            >
              <span className="font-display text-2xl sm:text-3xl font-semibold text-ink-700 dark:text-slate-200">
                {typed}
                <span className="inline-block w-[3px] h-7 bg-brand-purple ml-1 align-middle animate-pulse" />
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-ink-600 dark:text-slate-400 max-w-xl mb-10 leading-relaxed"
            >
              I help remote-first companies turn raw, messy data into clear
              dashboards and decisions — using SQL, Python, and Power BI to
              find the story hiding in the numbers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <a href="/resume.pdf" download className="btn-primary">
                <FiDownload size={16} /> Download Resume
              </a>
              <button
                onClick={() => scrollTo("#contact")}
                className="btn-secondary"
              >
                <FiMail size={16} /> Contact Me
              </button>
            </motion.div>

            {/* Honest stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-6 mt-12 text-sm text-ink-500 dark:text-slate-500"
            >
              <div>
                <span className="font-display font-bold text-xl text-ink-900 dark:text-white block">
                  9
                </span>
                Projects Built
              </div>
              <div className="w-px h-8 bg-slate-300 dark:bg-white/10" />
              <div>
                <span className="font-display font-bold text-xl text-ink-900 dark:text-white block">
                  7+
                </span>
                Tools Mastered
              </div>
              <div className="w-px h-8 bg-slate-300 dark:bg-white/10" />
              <div>
                <span className="font-display font-bold text-xl text-ink-900 dark:text-white block">
                  100%
                </span>
                Self-Driven
              </div>
            </motion.div>
          </div>

          {/* Dashboard-style visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="glass-card p-6 animate-float">
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-xs text-ink-500 dark:text-slate-400">
                  revenue_by_region.pbix
                </span>
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                </div>
              </div>

              <div className="flex items-end gap-2 h-32 mb-4">
                {[40, 65, 45, 80, 55, 95, 70].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.8, delay: 0.6 + i * 0.08 }}
                    className="flex-1 rounded-t-md bg-brand-gradient opacity-80"
                  />
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-100/80 dark:bg-white/5 p-3">
                  <p className="text-xs text-ink-500 dark:text-slate-500 mb-1">
                    Total Revenue
                  </p>
                  <p className="font-display font-bold text-lg gradient-text">
                    $482K
                  </p>
                </div>
                <div className="rounded-xl bg-slate-100/80 dark:bg-white/5 p-3">
                  <p className="text-xs text-ink-500 dark:text-slate-500 mb-1">
                    Growth
                  </p>
                  <p className="font-display font-bold text-lg text-emerald-500">
                    +18.4%
                  </p>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="glass-card absolute -bottom-8 -left-10 p-4 w-48 animate-float [animation-delay:2s]"
            >
              <p className="text-xs text-ink-500 dark:text-slate-500 mb-1">
                Query Runtime
              </p>
              <p className="font-mono text-sm text-brand-cyan">
                SELECT * FROM sales{"\n"}WHERE region = 'APAC';
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={() => scrollTo("#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1 }, y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-400 dark:text-slate-500 hover:text-brand-purple transition-colors"
        aria-label="Scroll down"
      >
        <FiArrowDown size={22} />
      </motion.button>
    </section>
  );
}
