import React from "react";
import { motion } from "framer-motion";
import { FiGithub } from "react-icons/fi";

const GITHUB_USERNAME = "Aown433";

export default function GithubStats() {
  return (
    <section id="github-stats" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="eyebrow mb-3">Open Source</p>
          <h2 className="heading-lg">
            Track record on <span className="gradient-text">GitHub</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-card p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <FiGithub size={18} />
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm text-ink-500 dark:text-slate-400 hover:text-brand-purple transition-colors"
            >
              github.com/{GITHUB_USERNAME}
            </a>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&theme=transparent&hide_border=true&title_color=8B5CF6&icon_color=3B82F6&text_color=94A3B8`}
              alt="GitHub stats"
              loading="lazy"
              className="w-full rounded-xl"
            />
            <img
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USERNAME}&layout=compact&theme=transparent&hide_border=true&title_color=8B5CF6&text_color=94A3B8`}
              alt="Most used languages"
              loading="lazy"
              className="w-full rounded-xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
