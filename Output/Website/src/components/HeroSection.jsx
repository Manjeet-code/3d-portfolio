import { useEffect, useState, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ChevronDown, FileText } from "lucide-react"; // FileText icon import kiya
import { profile, videos } from "../data/site.js";
import { useDevicePerf, hasWebGL } from "../hooks/useDevicePerf.js";

const ParticleField = lazy(() => import("./ParticleField.jsx"));

const HEADLINE = profile.name;

function ScrambleHeadline({ text, reduced }) {
  const [display, setDisplay] = useState(reduced ? text : "");
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%/—";

  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    const totalFrames = 26;
    const interval = setInterval(() => {
      frame++;
      const revealCount = Math.floor((frame / totalFrames) * text.length);
      setDisplay(
        text
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (i < revealCount) return ch;
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      if (frame >= totalFrames) {
        setDisplay(text);
        clearInterval(interval);
      }
    }, 35);
    return () => clearInterval(interval);
  }, [text, reduced]);

  return <>{display}</>;
}

export default function HeroSection({ reduced }) {
  const { particleCount, dpr } = useDevicePerf();
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    setWebgl(hasWebGL());
  }, []);

  return (
    <section
      id="hero"
      className="relative h-[100svh] w-full overflow-hidden flex items-center"
    >
      {/* Ambient looping video backdrop */}
      <video
        src={videos.hero}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        aria-hidden="true"
      />

      {/* 3D overlay — lazy-loaded so it never blocks first paint of the headline/CTAs */}
      {webgl && (
        <Suspense fallback={null}>
          <ParticleField particleCount={particleCount} dpr={dpr} reduced={reduced} />
        </Suspense>
      )}

      {/* Scanline texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-grid bg-repeat" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        
        {/* ADDED: Profile Photo Section */}
        {profile.avatarUrl && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-6 relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-cyan-glow/30 p-1 bg-void-panel/40 backdrop-blur-sm"
          >
            <img 
              src={profile.avatarUrl} 
              alt={profile.name} 
              className="w-full h-full object-cover rounded-full"
            />
            <div className="absolute inset-0 rounded-full border border-cyan-glow/10 animate-pulse pointer-events-none" />
          </motion.div>
        )}

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="hud-eyebrow mb-5"
        >
          SYSTEM ONLINE // {profile.location}
        </motion.p>

        <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl text-ink leading-[1.05] text-glow-cyan">
          <ScrambleHeadline text={HEADLINE} reduced={reduced} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-4 font-mono text-sm sm:text-base text-violet-glow tracking-wide"
        >
          {profile.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-5 max-w-lg text-ink-muted text-base sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <button
            className="btn-primary"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Projects
          </button>
          <button
            className="btn-ghost"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Initiate Contact
          </button>

          {/* ADDED: Dynamic Resume Button */}
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              download="Manjeet_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex items-center gap-2 border-cyan-glow/30 text-cyan-glow/80 hover:text-cyan-glow hover:border-cyan-glow"
            >
              <FileText size={16} />
              <span>Resume</span>
            </a>
          )}
        </motion.div>
      </div>

      <motion.button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-cyan-glow/70 hover:text-cyan-glow"
        animate={reduced ? {} : { y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        aria-label="Scroll to next section"
      >
        <ChevronDown size={28} />
      </motion.button>
    </section>
  );
}