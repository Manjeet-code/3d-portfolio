import { ArrowUp } from "lucide-react";
import { profile } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="relative border-t border-void-line px-5 sm:px-8 py-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-ink-muted">
          © {new Date().getFullYear()} {profile.name} — All transmissions logged.
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-mono text-xs uppercase tracking-widest2 text-ink-muted hover:text-cyan-glow flex items-center gap-2 transition-colors"
        >
          Return to Orbit <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}