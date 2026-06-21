import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Github, Linkedin, Mail,Twitter, CheckCircle2 } from "lucide-react";
import { profile, videos } from "../data/site.js";

// TODO: replace with your own Formspree / EmailJS / serverless endpoint.
// If left as-is, the form falls back to opening the visitor's mail client.
const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

const SOCIAL_ICON = { GitHub: Github, LinkedIn: Linkedin, X: Twitter };

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    if (FORM_ENDPOINT.includes("YOUR_FORM_ID")) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
        `Transmission from ${form.name || "a visitor"}`
      )}&body=${encodeURIComponent(form.message)}`;
      setStatus("sent");
      return;
    }

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden">
      <video
        src={videos.contact}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center mb-12">
        <p className="hud-eyebrow mb-3">Establish Connection</p>
        <h2 className="font-display text-3xl sm:text-4xl text-ink text-glow-cyan mb-4">
          Send a Transmission
        </h2>
        <p className="text-ink-muted">
          Open to senior frontend & creative-engineering roles, and interesting collaborations.
        </p>
      </div>

      <div className="relative z-10 max-w-xl mx-auto hud-panel p-6 sm:p-9">
        <AnimatePresence mode="wait">
          {status === "sent" ? (
            <motion.div
              key="sent"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center text-center py-10"
            >
              <CheckCircle2 className="text-status-go mb-4" size={40} />
              <p className="font-mono text-status-go tracking-widest2 uppercase text-sm mb-2">
                Transmission Sent
              </p>
              <p className="text-ink-muted text-sm">I'll respond within 24–48 hours.</p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div>
                <label htmlFor="name" className="hud-eyebrow block mb-2">
                  Identifier
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full bg-void border border-void-line focus:border-cyan-glow rounded-sm px-4 py-3 text-ink placeholder:text-ink-muted/50 outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="hud-eyebrow block mb-2">
                  Return Frequency (Email)
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full bg-void border border-void-line focus:border-cyan-glow rounded-sm px-4 py-3 text-ink placeholder:text-ink-muted/50 outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="message" className="hud-eyebrow block mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="What are you building?"
                  className="w-full bg-void border border-void-line focus:border-cyan-glow rounded-sm px-4 py-3 text-ink placeholder:text-ink-muted/50 outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary w-full inline-flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send size={15} />
                {status === "sending" ? "Transmitting..." : "Send Transmission"}
              </button>

              {status === "error" && (
                <p className="text-status-warn text-xs font-mono text-center">
                  Transmission failed — try emailing {profile.email} directly.
                </p>
              )}
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      <div className="relative z-10 flex justify-center gap-6 mt-10">
        <a 
          href={`mailto:${profile.email}`}
          aria-label="Email"
          className="text-ink-muted hover:text-cyan-glow transition-colors"
        >
          <Mail size={20} />
        </a>
        
        {profile.socials.map((s) => {
          const Icon = SOCIAL_ICON[s.label] || Mail;
          return (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="text-ink-muted hover:text-cyan-glow transition-colors"
            >
              <Icon size={20} />
            </a>
          );
        })}
      </div>
    </section>
  );
}