import React from "react";
import { motion } from "framer-motion";
import { FiDatabase, FiPieChart, FiFileText, FiTrendingUp } from "react-icons/fi";
import { services } from "../data/content";

const icons = [FiDatabase, FiPieChart, FiFileText, FiTrendingUp];

export default function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="eyebrow mb-3">Services</p>
          <h2 className="heading-lg mb-4">
            How I can <span className="gradient-text">help your team</span>
          </h2>
          <p className="text-ink-600 dark:text-slate-400">
            Flexible engagements — from a one-off dashboard to ongoing
            analytics support.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-card p-6 text-center group"
              >
                <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-gradient flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="font-display font-semibold mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-ink-600 dark:text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
