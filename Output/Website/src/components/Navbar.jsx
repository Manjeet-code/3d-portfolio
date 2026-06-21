import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "Dossier" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Transmit" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const goTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-void/80 backdrop-blur-md border-b border-cyan-glow/10" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => goTo("hero")}
          className="font-display text-sm tracking-widest2 text-ink hover:text-cyan-glow transition-colors"
        >
          NV<span className="text-cyan-glow">.</span>04
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <button
                onClick={() => goTo(s.id)}
                className={`relative font-mono text-xs tracking-widest2 uppercase pb-1 transition-colors ${
                  active === s.id ? "text-cyan-glow" : "text-ink-muted hover:text-ink"
                }`}
              >
                {s.label}
                {active === s.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 -bottom-0.5 h-px w-full bg-cyan-glow shadow-glowCyan"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => goTo("contact")}
          className="hidden md:inline-flex btn-primary !py-2 !px-5 text-[11px]"
        >
          Initiate Contact
        </button>

        <button
          className="md:hidden text-ink-muted hover:text-cyan-glow"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-void/95 backdrop-blur-md border-b border-cyan-glow/10"
          >
            <ul className="flex flex-col px-6 py-4 gap-4">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => goTo(s.id)}
                    className={`font-mono text-sm tracking-widest2 uppercase ${
                      active === s.id ? "text-cyan-glow" : "text-ink-muted"
                    }`}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}