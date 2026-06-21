import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const CATEGORY_COLOR = {
  "Web App": "cyan",
  "3D / WebGL": "violet",
  "AI / Tooling": "violet",
};

export default function ProjectCard({ project, onOpen, reduced, featured = false }) {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const [hover, setHover] = useState(false);

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-8, 8]), { stiffness: 200, damping: 20 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (hover && !reduced) video.play().catch(() => {});
    else video.pause();
  }, [hover, reduced]);

  const handleMove = (e) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const resetTilt = () => {
    x.set(0.5);
    y.set(0.5);
    setHover(false);
  };

  const accent = CATEGORY_COLOR[project.category] === "violet" ? "violet" : "cyan";

  return (
    <motion.article
      ref={ref}
      layoutId={`project-card-${project.id}`}
      onMouseMove={handleMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={resetTilt}
      style={reduced ? {} : { rotateX, rotateY, transformPerspective: 800 }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5 }}
      // CHNAGE 1: Added 'rounded-xl' here for smooth card corners
      className={`hud-panel group relative overflow-hidden rounded-xl cursor-pointer ${
        featured ? "md:col-span-2" : ""
      }`}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onOpen(project)}
    >
      {/* CHANGE 2: Added 'rounded-t-xl' to match the top corners of the card */}
      <div className={`relative w-full rounded-t-xl ${featured ? "aspect-[16/8]" : "aspect-[16/10]"} overflow-hidden bg-void-panel`}>
        {project.video ? (
          <video
            ref={videoRef}
            src={project.video}
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-grid bg-repeat">
            <span
              className={`font-display text-3xl ${
                accent === "violet" ? "text-violet-glow/30" : "text-cyan-glow/30"
              }`}
            >
              {project.title.split(" ")[0]}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent" />
        <span
          className={`absolute top-3 left-3 font-mono text-[10px] uppercase tracking-widest2 px-2 py-1 border rounded-sm ${
            accent === "violet"
              ? "border-violet-glow/40 text-violet-glow"
              : "border-cyan-glow/40 text-cyan-glow"
          }`}
        >
          {project.category}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="font-display text-lg sm:text-xl text-ink mb-2 group-hover:text-glow-cyan transition-all">
          {project.title}
        </h3>
        <p className="text-ink-muted text-sm mb-4 line-clamp-2">{project.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {project.tags.map((tag) => (
              <span key={tag} className="font-mono text-[10px] text-ink-muted/80 border border-void-line px-2 py-0.5 rounded-sm">
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-3 shrink-0 ml-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                onClick={(e) => e.stopPropagation()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open live demo"
                className="text-ink-muted hover:text-cyan-glow transition-colors"
              >
                <ExternalLink size={16} />
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                onClick={(e) => e.stopPropagation()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open source code"
                className="text-ink-muted hover:text-cyan-glow transition-colors"
              >
                <Github size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}