import React from "react";
import { motion } from "framer-motion";
import { coreTools, analyticalSkills, dbAndTools } from "../data/skills";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function SkillGroup({ label, skills }) {
  return (
    <div>
      <h3 className="font-mono text-xs uppercase tracking-widest text-brand-purple dark:text-brand-purpleLight mb-5">
        {label}
      </h3>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="grid sm:grid-cols-2 gap-4"
      >
        {skills.map((skill) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={skill.name}
              variants={item}
              className="glass-card p-5 group flex items-start gap-4"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                style={{ backgroundColor: `${skill.color}1A` }}
              >
                <Icon size={22} style={{ color: skill.color }} />
              </div>
              <div>
                <h4 className="font-display font-semibold text-sm mb-1">
                  {skill.name}
                </h4>
                <p className="text-xs text-ink-600 dark:text-slate-400 leading-relaxed">
                  {skill.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="eyebrow mb-3">Skills</p>
          <h2 className="heading-lg mb-4">
            The <span className="gradient-text">toolkit</span> I bring to
            every dataset
          </h2>
          <p className="text-ink-600 dark:text-slate-400">
            From querying a database to shipping a polished dashboard —
            here's what I work with.
          </p>
        </motion.div>

        <div className="space-y-12">
          <SkillGroup label="Core Tools" skills={coreTools} />
          <SkillGroup label="Analytical Skills" skills={analyticalSkills} />
          <SkillGroup label="Databases & Tools" skills={dbAndTools} />
        </div>
      </div>
    </section>
  );
}