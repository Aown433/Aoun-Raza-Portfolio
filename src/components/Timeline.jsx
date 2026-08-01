import React from "react";
import { motion } from "framer-motion";
import { timeline } from "../data/content";

export default function Timeline() {
  return (
    <section id="journey" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="eyebrow mb-3">Learning Journey</p>
          <h2 className="heading-lg">
            How I got <span className="gradient-text">here</span>
          </h2>
        </motion.div>

        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-[15px] sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-blue via-brand-purple to-transparent sm:-translate-x-1/2" />

          <div className="space-y-10">
            {timeline.map((step, i) => (
              <motion.div
                key={`${step.year}-${i}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`relative flex sm:items-center gap-6 sm:gap-0 ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-0 sm:left-1/2 top-1 sm:top-1/2 w-8 h-8 -translate-x-0 sm:-translate-x-1/2 sm:-translate-y-1/2 rounded-full flex items-center justify-center shadow-glow z-10 ${
                    step.current
                      ? "bg-emerald-500 ring-4 ring-emerald-400/30"
                      : "bg-brand-gradient"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-white" />
                </div>

                <div
                  className={`ml-12 sm:ml-0 sm:w-[calc(50%-32px)] ${
                    i % 2 === 0 ? "sm:pr-0 sm:text-right" : "sm:pl-0"
                  }`}
                >
                  <div
                    className={`glass-card p-5 inline-block text-left w-full ${
                      step.current
                        ? "border border-emerald-400/40 dark:border-emerald-500/30"
                        : ""
                    }`}
                  >
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          step.current
                            ? "text-emerald-500"
                            : "text-brand-purple dark:text-brand-purpleLight"
                        }`}
                      >
                        {step.year}
                      </span>
                      {step.current && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-400/30">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-semibold mt-0.5 mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-ink-600 dark:text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="hidden sm:block sm:w-[calc(50%-32px)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
