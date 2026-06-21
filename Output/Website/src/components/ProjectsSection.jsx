import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard.jsx";
import ProjectModal from "./ProjectModal.jsx";
import { projects, categories } from "../data/site.js";
import { useReducedMotion } from "../hooks/useReducedMotion.js";

export default function ProjectsSection() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const reduced = useReducedMotion();

  const filtered = useMemo(
    () =>
      category === "All" ? projects : projects.filter((p) => p.category === category),
    [category]
  );

  return (
    /* FIXED: overflow-hidden class added here to clip the video background */
    <section id="projects" className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden">
      
      {/* ── BACKGROUND VIDEO ADDED HERE ── */}
      <video
        src="/videos/3.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
        aria-hidden="true"
      />
      
      {/* Content wrapper with relative z-10 so it stays above the video */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <p className="hud-eyebrow mb-3">Mission Archive</p>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <h2 className="font-display text-3xl sm:text-4xl text-ink text-glow-cyan">
            Selected Projects
          </h2>

          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`relative font-mono text-xs uppercase tracking-widest2 px-4 py-2 rounded-sm border transition-colors ${
                  category === cat
                    ? "border-cyan-glow text-cyan-glow shadow-glowCyan"
                    : "border-void-line text-ink-muted hover:border-ink-muted"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={project.featured}
              reduced={reduced}
              onOpen={setSelected}
            />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-ink-muted font-mono text-sm py-16 text-center">
            No transmissions found in this category yet.
          </p>
        )}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}