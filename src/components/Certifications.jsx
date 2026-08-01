import React from "react";
import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";
import { certifications } from "../data/content";

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="eyebrow mb-3">Certifications</p>
          <h2 className="heading-lg">
            Verified <span className="gradient-text">expertise</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass-card p-6 flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-gradient flex items-center justify-center shrink-0">
                <FiAward className="text-white" size={20} />
              </div>
              <div>
                <h3 className="font-display font-semibold mb-1">
                  {cert.title}
                </h3>
                <p className="text-sm text-ink-500 dark:text-slate-400">
                  {cert.issuer} &middot;{" "}
                  <span className="font-mono">{cert.year}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
