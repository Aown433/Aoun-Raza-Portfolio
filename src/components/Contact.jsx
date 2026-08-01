import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FiMail, FiLinkedin, FiGithub, FiSend, FiCheck, FiAlertCircle } from "react-icons/fi";

const CONTACT_INFO = {
  email: "aown02092@gmail.com",
  linkedin: "https://linkedin.com/in/aown-raza-8a6606385",
  github: "https://github.com/Aown433",
};

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const EMAILJS_CONFIGURED = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === "sent" || status === "error") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    if (!EMAILJS_CONFIGURED) {
      console.warn(
        "EmailJS is not configured — add VITE_EMAILJS_* variables to a .env file to enable real sending."
      );
      setTimeout(() => {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      }, 1000);
      return;
    }

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        { publicKey: PUBLIC_KEY }
      );
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="eyebrow mb-3">Contact</p>
          <h2 className="heading-lg mb-4">
            Let's build something <span className="gradient-text">data-driven</span>
          </h2>
          <p className="text-ink-600 dark:text-slate-400">
            Have a role, project, or dataset that needs a story? My inbox is
            open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="glass-card p-6 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-gradient flex items-center justify-center shrink-0">
                <FiMail className="text-white" size={20} />
              </div>
              <div>
                <p className="text-xs text-ink-500 dark:text-slate-500 mb-0.5">
                  Email
                </p>
                <p className="font-medium text-sm">{CONTACT_INFO.email}</p>
              </div>
            </a>

            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass-card p-6 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-gradient flex items-center justify-center shrink-0">
                <FiLinkedin className="text-white" size={20} />
              </div>
              <div>
                <p className="text-xs text-ink-500 dark:text-slate-500 mb-0.5">
                  LinkedIn
                </p>
                <p className="font-medium text-sm">/in/aown-raza-8a6606385</p>
              </div>
            </a>

            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="glass-card p-6 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-gradient flex items-center justify-center shrink-0">
                <FiGithub className="text-white" size={20} />
              </div>
              <div>
                <p className="text-xs text-ink-500 dark:text-slate-500 mb-0.5">
                  GitHub
                </p>
                <p className="font-medium text-sm">/Aown433</p>
              </div>
            </a>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="glass-card p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs font-mono text-ink-500 dark:text-slate-400 mb-2 block">
                  Name
                </label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 outline-none focus:border-brand-purple/60 transition-colors text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-mono text-ink-500 dark:text-slate-400 mb-2 block">
                  Email
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 outline-none focus:border-brand-purple/60 transition-colors text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-ink-500 dark:text-slate-400 mb-2 block">
                Message
              </label>
              <textarea
                required
                rows={5}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or role..."
                className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 outline-none focus:border-brand-purple/60 transition-colors text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-primary w-full justify-center disabled:opacity-70"
            >
              {(status === "idle" || status === "error") && (
                <>
                  <FiSend size={16} /> Send Message
                </>
              )}
              {status === "sending" && "Sending..."}
              {status === "sent" && (
                <>
                  <FiCheck size={16} /> Message Sent
                </>
              )}
            </button>

            {status === "error" && (
              <p className="flex items-center gap-2 text-xs text-red-500">
                <FiAlertCircle size={14} /> Something went wrong. Please try
                again or email me directly.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
