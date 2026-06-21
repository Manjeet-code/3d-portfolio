import { useMemo } from "react";
import { motion } from "framer-motion";
import { bio, skills, timeline, videos } from "../data/site.js";
import { useReducedMotion } from "../hooks/useReducedMotion.js";

export default function AboutSection() {
  const reduced = useReducedMotion();

  return (
    /* FIXED 1: overflow-hidden lagaya taaki video bounds se baahar na phaile */
    <section id="about" className="relative overflow-hidden py-24 px-5 sm:px-8">
      
      {/* ── HIGH PERFORMANCE CONSTANT BACKGROUND VIDEO ── */}
      {/* FIXED 2: ScrollScrub hata kar normal fluid video loop dala hai, 
          jisse yeh pure content (Dossier, Skills, aur Timeline) ke peeche continuous chalega */}
      <video
        src={videos.about}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-24">
        
        {/* ── DOSSIER / BIO PANEL ── */}
        {/* FIXED 3: Pehle iska opacity scroll variable par dependent tha, isliye lamba delay lagta tha.
            Ab yeh makkhan ki tarah simple fade-in transition se loading ke sath hi smoothen up ho jayega */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0%" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="hud-panel p-6 sm:p-9 max-w-xl"
        >
          <p className="hud-eyebrow mb-3">{bio.callsign}</p>
          <h2 className="font-display text-2xl sm:text-3xl text-ink mb-4 text-glow-cyan">
            Dossier
          </h2>
          <p className="text-ink-muted text-sm sm:text-base leading-relaxed mb-6">
            {bio.summary}
          </p>
          <ul className="space-y-2">
            {bio.status.map((row) => (
              <li key={row.label} className="flex gap-3 text-xs sm:text-sm font-mono">
                <span className="text-violet-glow w-24 shrink-0 uppercase tracking-wide">
                  {row.label}
                </span>
                <span className="text-ink">{row.value}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* ── SKILLS & TIMELINE GRID ── */}
        <div className="grid md:grid-cols-2 gap-16 pt-8">
          
          {/* Skills Column */}
          <div>
            <p className="hud-eyebrow mb-3">Loadout // Skills</p>
            <h3 className="font-display text-xl text-ink mb-8">Capabilities</h3>
            <div className="space-y-5">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1.5 font-mono text-xs text-ink-muted">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-void-line rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-cyan-glow shadow-glowCyan rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, margin: "5%" }}
                      transition={{ type: "spring", stiffness: 90, damping: 15 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Column */}
          <div>
            <p className="hud-eyebrow mb-3">Flight Log // Timeline</p>
            <h3 className="font-display text-xl text-ink mb-8">Trajectory</h3>
            <ol className="relative border-l border-cyan-glow/20 pl-6 space-y-8">
              {timeline.map((item, i) => (
                <motion.li
                  key={item.year}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "5%" }}
                  transition={{ duration: 0.25, delay: i * 0.02, ease: "linear" }}
                  className="relative"
                >
                  <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-void border-2 border-cyan-glow shadow-glowCyan" />
                  <p className="font-mono text-xs text-violet-glow mb-1">{item.year}</p>
                  <p className="text-ink-muted text-sm sm:text-base">{item.label}</p>
                </motion.li>
              ))}
            </ol>
          </div>

        </div>
      </div>
    </section>
  );
}