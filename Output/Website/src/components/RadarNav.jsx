import { useEffect, useState } from "react";

const SECTIONS = ["hero", "about", "projects", "contact"];

export default function RadarNav({ reduced = false }) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? doc.scrollTop / max : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(SECTIONS.indexOf(entry.target.id));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div
      className="fixed bottom-6 right-6 z-40 hidden lg:flex items-center justify-center"
      aria-label="Section progress radar"
    >
      <div className="relative w-20 h-20 rounded-full border border-cyan-glow/25 bg-void-panel/50 backdrop-blur-md">
        {!reduced && (
          <div
            className="absolute inset-0 rounded-full animate-radarSweep"
            style={{
              background:
                "conic-gradient(from 0deg, rgba(0,245,255,0.35), transparent 35%)",
            }}
          />
        )}
        <div className="absolute inset-[6px] rounded-full border border-cyan-glow/10" />

        {SECTIONS.map((id, i) => {
          const angle = (i / SECTIONS.length) * 2 * Math.PI - Math.PI / 2;
          const r = 30;
          const x = 40 + r * Math.cos(angle);
          const y = 40 + r * Math.sin(angle);
          const isActive = i === active;
          return (
            <button
              key={id}
              onClick={() => goTo(id)}
              aria-label={`Jump to ${id}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all"
              style={{
                left: x,
                top: y,
                width: isActive ? 9 : 6,
                height: isActive ? 9 : 6,
                backgroundColor: isActive ? "#00F5FF" : "#7C8A9A",
                boxShadow: isActive ? "0 0 10px #00F5FF" : "none",
              }}
            />
          );
        })}

        <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] text-cyan-glow tabular-nums">
          {Math.round(progress * 100)}%
        </span>
      </div>
    </div>
  );
}