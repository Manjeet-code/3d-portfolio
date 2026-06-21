import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LINES = [
  "INITIALIZING DISPLAY ARRAY",
  "CALIBRATING OPTICS",
  "LOADING PROJECT MANIFEST",
  "ESTABLISHING UPLINK",
];

export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    const tick = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + Math.random() * 18 + 6);
        if (next >= 100) clearInterval(tick);
        return next;
      });
    }, 220);
    return () => clearInterval(tick);
  }, []);

  useEffect(() => {
    const lineTick = setInterval(() => {
      setLineIndex((i) => Math.min(BOOT_LINES.length - 1, i + 1));
    }, 420);
    return () => clearInterval(lineTick);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const t = setTimeout(() => {
        setVisible(false);
        onDone?.();
      }, 350);
      return () => clearTimeout(t);
    }
  }, [progress, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] bg-void flex items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-[min(440px,86vw)] font-mono text-cyan-glow">
            <p className="hud-eyebrow mb-3">SYSTEM // BOOT</p>
            <div className="h-1 w-full bg-void-line overflow-hidden rounded-full mb-4">
              <motion.div
                className="h-full bg-cyan-glow shadow-glowCyan"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-ink-muted tabular-nums mb-1">
              {Math.floor(progress)}%
            </p>
            <p className="text-xs text-ink-muted">{BOOT_LINES[lineIndex]}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}