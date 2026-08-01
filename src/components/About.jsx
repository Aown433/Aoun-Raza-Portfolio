import React from "react";
import { motion } from "framer-motion";
import { FiTarget, FiBookOpen, FiUser } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="eyebrow mb-3">About Me</p>
          <h2 className="heading-lg">
            The person behind the <span className="gradient-text">dashboards</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Who I Am */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="glass-card p-8"
          >
            <div className="w-12 h-12 rounded-xl bg-brand-gradient flex items-center justify-center mb-5">
              <FiUser className="text-white" size={20} />
            </div>
            <h3 className="font-display font-semibold text-lg mb-3">
              Who I Am
            </h3>
            <p className="text-sm text-ink-600 dark:text-slate-400 leading-relaxed">
             I'm Aown Raza, a data analyst who turns raw, messy data into insights businesses can actually act on. I work across SQL, Python, and Power BI — cleaning inconsistent datasets, building dashboards that track what matters, and testing the assumptions behind business decisions rather than just reporting numbers. My focus isn't on making data look good, it's on making it useful.
            </p>
          </motion.div>

          {/* Career Objective */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ delay: 0.1 }}
            className="glass-card p-8"
          >
            <div className="w-12 h-12 rounded-xl bg-brand-gradient flex items-center justify-center mb-5">
              <FiTarget className="text-white" size={20} />
            </div>
            <h3 className="font-display font-semibold text-lg mb-3">
              Career Objective
            </h3>
            <p className="text-sm text-ink-600 dark:text-slate-400 leading-relaxed">
              Looking to join a team as a Data Analyst — open to onsite roles across Pakistan, remote also welcome. I bring hands-on SQL and Power BI skills, growing command of Python for data work, and a habit I picked up early: never trust a number until you've cleaned the mess behind it
            </p>
          </motion.div>

          {/* Education */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ delay: 0.2 }}
            className="glass-card p-8"
          >
            <div className="w-12 h-12 rounded-xl bg-brand-gradient flex items-center justify-center mb-5">
              <FiBookOpen className="text-white" size={20} />
            </div>
            <h3 className="font-display font-semibold text-lg mb-3">
              Education
            </h3>
            <p className="text-sm text-ink-600 dark:text-slate-400 leading-relaxed">
              <span className="font-semibold text-ink-800 dark:text-slate-200">
                BS Information Technology
              </span>
              <br />
              The Islamia University of Bahawalpur (IUB)a foundation in databases, programming, and 
              problem-solving that now backs every SQL query and dashboard 
              I build.
              <br />
              <span className="font-mono text-brand-purple dark:text-brand-purpleLight text-xs mt-1 inline-block">
                
              </span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
