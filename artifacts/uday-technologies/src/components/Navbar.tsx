import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";

const WA = "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20a%20free%20consultation.";

const links = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#founder" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: scrolled ? "rgba(4,4,4,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
        transition: "background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease",
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="flex items-center gap-2.5 group"
        >
          <motion.img
            src="/logo.png"
            alt="Uday Technologies"
            className="h-8 w-8 object-contain"
            whileHover={{ rotate: [0, -8, 8, 0], scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />
          <div className="flex items-center gap-1">
            <span className="text-base font-bold tracking-tight text-white group-hover:text-white/90 transition-colors">Uday</span>
            <span className="text-base font-bold tracking-tight text-white/45 group-hover:text-white/60 transition-colors">Technologies</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l, i) => (
            <motion.button
              key={l.label}
              onClick={() => document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" })}
              className="text-sm text-white/45 hover:text-white transition-colors duration-200 font-medium relative group"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.5 }}
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </motion.button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <motion.a
            href={WA}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center h-9 px-5 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-all duration-200"
            whileHover={{ scale: 1.04, boxShadow: "0 0 25px rgba(255,255,255,0.2)" }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Get in Touch
          </motion.a>
          <button
            className="md:hidden text-white/60 hover:text-white transition-colors"
            onClick={() => setOpen(!open)}
          >
            <AnimatePresence mode="wait">
              {open
                ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><X size={22} /></motion.div>
                : <motion.div key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><Menu size={22} /></motion.div>
              }
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0, filter: "blur(4px)" }}
            animate={{ opacity: 1, height: "auto", filter: "blur(0px)" }}
            exit={{ opacity: 0, height: 0, filter: "blur(4px)" }}
            className="md:hidden overflow-hidden"
            style={{ background: "rgba(5,5,5,0.96)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {links.map((l, i) => (
                <motion.button
                  key={l.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => { document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" }); setOpen(false); }}
                  className="text-left text-sm text-white/55 hover:text-white transition-colors py-1"
                >
                  {l.label}
                </motion.button>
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
    </motion.header>
  );
}
