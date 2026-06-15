import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const WA = "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20a%20free%20consultation.";

const links = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#founder" },
];

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(5,5,5,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "1px solid transparent",
      }}
      data-testid="navbar"
    >
      <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex items-center gap-2.5" data-testid="link-logo">
          <img src="/logo.png" alt="Uday Technologies" className="h-8 w-8 object-contain" />
          <div className="flex items-center gap-1">
            <span className="text-base font-bold tracking-tight text-white">Uday</span>
            <span className="text-base font-bold tracking-tight text-white/50">Technologies</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <button
              key={l.label}
              onClick={() => scrollTo(l.href)}
              className="text-sm text-white/50 hover:text-white transition-colors duration-200 font-medium"
              data-testid={`link-nav-${l.label.toLowerCase()}`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={WA}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center h-9 px-5 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors"
            data-testid="button-get-in-touch"
          >
            Get in Touch
          </a>
          <button
            className="md:hidden text-white/70 hover:text-white transition-colors"
            onClick={() => setOpen(!open)}
            data-testid="button-mobile-menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
            style={{ background: "rgba(5,5,5,0.95)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {links.map(l => (
                <button
                  key={l.label}
                  onClick={() => { scrollTo(l.href); setOpen(false); }}
                  className="text-left text-sm text-white/60 hover:text-white transition-colors py-1"
                >
                  {l.label}
                </button>
              ))}
              <a
                href={WA}
                target="_blank"
                rel="noreferrer"
                className="inline-flex justify-center items-center h-10 rounded-full bg-white text-black text-sm font-semibold mt-2"
                onClick={() => setOpen(false)}
              >
                Get in Touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
