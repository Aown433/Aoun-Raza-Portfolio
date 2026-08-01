import React from "react";
import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";
import { testimonials } from "../data/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="eyebrow mb-3">Testimonials</p>
          <h2 className="heading-lg">
            What <span className="gradient-text">clients say</span>
          </h2>
          <p className="text-ink-600 dark:text-slate-400 mt-4 text-sm">
            Placeholder quotes — swap these for real client feedback as you
            collect it.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card p-6"
            >
              <div className="flex gap-1 mb-4 text-amber-400">
                {Array.from({ length: 5 }).map((_, s) => (
                  <FiStar key={s} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm text-ink-600 dark:text-slate-400 italic leading-relaxed mb-6">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-gradient flex items-center justify-center text-white font-display font-semibold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-ink-500 dark:text-slate-500">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
