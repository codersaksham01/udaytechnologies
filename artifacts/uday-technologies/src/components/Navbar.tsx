import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const WA = "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20a%20free%20consultation.";

const links = [
  { label: "Services", href: "#services", num: "01" },
  { label: "Pricing", href: "#pricing", num: "02" },
  { label: "Process", href: "#process", num: "03" },
  { label: "About", href: "#founder", num: "04" },
];

const ease = [0.16, 1, 0.3, 1] as const;

function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2.5 group focus:outline-none"
      aria-label="Uday Technologies — scroll to top"
    >
      {/* UT monogram badge */}
      <div className="relative h-8 w-8 rounded-[8px] flex items-center justify-center overflow-hidden">
        {/* gradient background */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, rgba(100,60,220,0.9) 0%, rgba(50,100,240,0.9) 100%)",
          }}
        />
        {/* subtle inner highlight */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 60%)",
          }}
        />
        <span
          className="relative z-10 text-[13px] font-black tracking-[-0.04em] text-white"
          style={{ textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}
        >
          UT
        </span>
      </div>

      {/* Wordmark */}
      <div className="flex items-baseline gap-[3px]">
        <span
          className="text-[15px] font-bold tracking-tight"
          style={{
            background: "linear-gradient(135deg, white 30%, rgba(255,255,255,0.75) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Uday
        </span>
        <span className="text-[15px] font-semibold tracking-tight text-white/35">
          Technologies
        </span>
      </div>
    </button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function scrollTo(href: string) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  }

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease }}
        style={{
          background: scrolled ? "rgba(4,4,4,0.88)" : "transparent",
          backdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
          transition: "background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease",
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Logo onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {links.map((l, i) => (
              <motion.button
                key={l.label}
                onClick={() => scrollTo(l.href)}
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

            {/* Hamburger — morphs between ☰ and ✕ */}
            <button
              className="md:hidden relative w-9 h-9 flex items-center justify-center rounded-lg focus:outline-none"
              style={{ background: open ? "rgba(255,255,255,0.07)" : "transparent", transition: "background 0.2s" }}
              onClick={() => setOpen(v => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <motion.span
                  className="block h-px bg-white origin-center"
                  animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3, ease }}
                />
                <motion.span
                  className="block h-px bg-white"
                  animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="block h-px bg-white origin-center"
                  animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3, ease }}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Full-screen 3D mobile menu ─────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-40 md:hidden flex flex-col overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0"
              style={{
                background: "rgba(3,3,3,0.97)",
                backdropFilter: "blur(28px) saturate(150%)",
              }}
            />

            {/* Background gradient blobs */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden>
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease }}
                className="absolute"
                style={{
                  width: 500,
                  height: 500,
                  top: "-15%",
                  right: "-20%",
                  background: "radial-gradient(ellipse, rgba(80,40,200,0.18) 0%, transparent 70%)",
                  filter: "blur(60px)",
                }}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.4, ease, delay: 0.1 }}
                className="absolute"
                style={{
                  width: 400,
                  height: 400,
                  bottom: "0%",
                  left: "-10%",
                  background: "radial-gradient(ellipse, rgba(40,80,200,0.12) 0%, transparent 70%)",
                  filter: "blur(70px)",
                }}
              />
            </div>

            {/* Menu content */}
            <div className="relative z-10 flex flex-col h-full px-7 pt-24 pb-10">

              {/* Nav links */}
              <nav className="flex-1 flex flex-col justify-center gap-1" style={{ perspective: "800px" }}>
                {links.map((l, i) => (
                  <motion.button
                    key={l.label}
                    onClick={() => scrollTo(l.href)}
                    className="group flex items-end gap-4 py-4 text-left w-full border-b focus:outline-none"
                    style={{ borderColor: "rgba(255,255,255,0.05)" }}
                    initial={{ opacity: 0, rotateX: -30, y: 30, filter: "blur(6px)" }}
                    animate={{ opacity: 1, rotateX: 0, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, rotateX: 20, y: -20, filter: "blur(4px)" }}
                    transition={{ delay: i * 0.07, duration: 0.55, ease }}
                    whileHover={{ x: 6 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Number */}
                    <span
                      className="text-[11px] font-mono font-bold tracking-[0.18em] mb-1 transition-colors duration-200"
                      style={{ color: "rgba(255,255,255,0.2)" }}
                    >
                      {l.num}
                    </span>

                    {/* Label */}
                    <span
                      className="text-4xl font-bold tracking-tighter leading-none flex-1 transition-all duration-300"
                      style={{
                        color: "rgba(255,255,255,0.55)",
                      }}
                    >
                      <motion.span
                        className="inline-block"
                        style={{
                          background: "linear-gradient(90deg, rgba(255,255,255,0.55), rgba(255,255,255,0.55))",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }}
                        whileHover={{
                          background: "linear-gradient(90deg, white, rgba(180,140,255,1))",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        {l.label}
                      </motion.span>
                    </span>

                    {/* Arrow */}
                    <motion.div
                      className="mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ color: "rgba(180,140,255,0.8)" }}
                    >
                      <ArrowUpRight size={18} />
                    </motion.div>
                  </motion.button>
                ))}
              </nav>

              {/* Bottom section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0.35, duration: 0.5, ease }}
                className="flex flex-col gap-4"
              >
                {/* WhatsApp CTA */}
                <a
                  href={WA}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 h-14 rounded-2xl text-white text-base font-bold transition-all duration-300 active:scale-95"
                  style={{
                    background: "linear-gradient(135deg, rgba(100,60,220,0.85) 0%, rgba(60,100,220,0.85) 100%)",
                    border: "1px solid rgba(120,80,255,0.3)",
                    boxShadow: "0 0 30px rgba(100,60,220,0.25), inset 0 1px 0 rgba(255,255,255,0.1)",
                  }}
                >
                  Get in Touch
                  <ArrowUpRight size={16} />
                </a>

                {/* Footer note */}
                <p className="text-center text-[11px] tracking-wider uppercase" style={{ color: "rgba(255,255,255,0.18)" }}>
                  Uday Technologies · Howrah, India
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
