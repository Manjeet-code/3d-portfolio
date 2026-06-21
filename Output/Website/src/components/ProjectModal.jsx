import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github } from "lucide-react";
import { useEffect } from "react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = project ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            className="absolute inset-0 bg-void/85 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            layoutId={`project-card-${project.id}`}
            className="hud-panel relative z-10 w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-void-panel"
          >
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 text-ink-muted hover:text-cyan-glow"
            >
              <X size={22} />
            </button>

            <div className="relative aspect-video bg-void">
              {project.video ? (
                <video
                  src={project.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-grid bg-repeat">
                  <span className="font-display text-4xl text-cyan-glow/30">
                    {project.title.split(" ")[0]}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-void-panel via-transparent to-transparent" />
            </div>

            <div className="p-6 sm:p-9">
              <p className="hud-eyebrow mb-2">{project.category}</p>
              <h3 className="font-display text-2xl sm:text-3xl text-ink mb-4 text-glow-cyan">
                {project.title}
              </h3>
              <p className="text-ink-muted leading-relaxed mb-6">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs text-violet-glow border border-violet-glow/30 px-3 py-1 rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
                    <ExternalLink size={15} /> Live Demo
                  </a>
                )}
                {project.codeUrl && (
                  <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost inline-flex items-center gap-2">
                    <Github size={15} /> Source
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}