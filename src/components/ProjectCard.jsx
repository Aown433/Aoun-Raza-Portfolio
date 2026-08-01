import React from "react";
import { motion } from "framer-motion";
import { FiGithub, FiPlay, FiCheckCircle } from "react-icons/fi";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="glass-card overflow-hidden group flex flex-col"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/10 to-transparent" />
        <span className="absolute top-4 left-4 chip !bg-white/90 dark:!bg-ink-900/80 !border-white/20">
          {project.category}
        </span>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display font-semibold text-lg mb-2">
          {project.title}
        </h3>
        <p className="text-sm text-ink-600 dark:text-slate-400 mb-4 leading-relaxed">
          {project.problem}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tools.map((tool) => (
            <span key={tool} className="chip !text-[11px]">
              {tool}
            </span>
          ))}
        </div>

        <div className="mb-6 flex-1">
          <p className="text-xs font-mono uppercase tracking-wide text-brand-purple dark:text-brand-purpleLight mb-2">
            Key Insights
          </p>
          <ul className="space-y-2">
            {project.insights.map((insight, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-xs text-ink-600 dark:text-slate-400"
              >
                <FiCheckCircle
                  className="mt-0.5 shrink-0 text-brand-blue"
                  size={13}
                />
                {insight}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-3 mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary flex-1 justify-center !py-2.5"
          >
            <FiGithub size={15} /> Code
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="btn-primary flex-1 justify-center !py-2.5"
          >
            <FiPlay size={15} /> Watch Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}
