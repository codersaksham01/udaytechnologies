import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";

const WA = "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20a%20free%20consultation.";
const ease = [0.16, 1, 0.3, 1];

const stats = [
  { value: 60, suffix: "+", label: "clients served" },
  { value: 4.9, suffix: "★", label: "average rating" },
  { value: 12, suffix: "+", label: "cities in India" },
  { value: 2, suffix: " hrs", label: "avg response time" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const duration = 1800;
      const isFloat = target % 1 !== 0;
      const raf = (time: number) => {
        const progress = Math.min((time - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = isFloat ? parseFloat((eased * target).toFixed(1)) : Math.round(eased * target);
        setCount(val);
        if (progress < 1) requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function LiquidBlob({ style, animClass }: { style: React.CSSProperties; animClass: string }) {
  return (
    <div
      className={animClass}
      style={{
        position: "absolute",
        filter: "blur(80px)",
        willChange: "transform, border-radius",
        ...style,
      }}
    />
  );
}

const gridLines = Array.from({ length: 8 });

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const blobX = useTransform(springX, [0, 1], [-30, 30]);
  const blobY = useTransform(springY, [0, 1], [-20, 20]);

  function handleMouseMove(e: React.MouseEvent) {
    const { innerWidth: w, innerHeight: h } = window;
    mouseX.set(e.clientX / w);
    mouseY.set(e.clientY / h);
  }

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden pt-16"
      onMouseMove={handleMouseMove}
    >
      {/* ── Liquid morphing background blobs ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <motion.div style={{ x: blobX, y: blobY }} className="absolute inset-0">
          <LiquidBlob
            animClass="blob-morph-1"
            style={{
              width: 700,
              height: 700,
              top: "5%",
              left: "20%",
              background: "radial-gradient(circle, rgba(255,255,255,0.055) 0%, rgba(100,100,255,0.02) 60%, transparent 100%)",
              animation: "blob-morph-1 18s ease-in-out infinite",
            }}
          />
          <LiquidBlob
            animClass="blob-morph-2"
            style={{
              width: 500,
              height: 500,
              top: "30%",
              right: "10%",
              background: "radial-gradient(circle, rgba(180,120,255,0.04) 0%, rgba(60,60,200,0.025) 60%, transparent 100%)",
              animation: "blob-morph-2 24s ease-in-out infinite",
            }}
          />
          <LiquidBlob
            animClass="blob-morph-3"
            style={{
              width: 400,
              height: 400,
              bottom: "10%",
              left: "30%",
              background: "radial-gradient(circle, rgba(255,255,255,0.03) 0%, rgba(200,200,255,0.015) 60%, transparent 100%)",
              animation: "blob-morph-3 20s ease-in-out infinite",
            }}
          />
        </motion.div>

        {/* ── Dot grid ── */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)",
          }}
        />

        {/* ── Top vignette ── */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent" />

        {/* ── Horizontal scan line ── */}
        <div
          className="absolute left-0 right-0 h-px opacity-[0.04]"
          style={{
            background: "linear-gradient(90deg, transparent, white, transparent)",
            animation: "scan 8s linear infinite",
          }}
        />
      </div>

      {/* ── Orbit particles ── */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" aria-hidden>
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.25)",
              animation: `orbit ${8 + i * 4}s linear infinite`,
              animationDelay: `${-i * 2}s`,
              boxShadow: "0 0 8px rgba(255,255,255,0.4)",
              transform: `rotate(${i * 120}deg) translateX(${180 + i * 60}px) rotate(${-i * 120}deg)`,
            }}
          />
        ))}
      </div>

      {/* ── Content ── */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease }}
          className="border border-white/15 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40 mb-10 backdrop-blur-sm"
        >
          Web · App · AI · Digital Agency — India
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.1, ease }}
          className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-bold tracking-tighter leading-[1.05] max-w-4xl"
        >
          Build digital{" "}
          <br className="hidden sm:block" />
          experiences{" "}
          <span className="text-shimmer">that convert.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.22, ease }}
          className="mt-7 text-base sm:text-lg text-white/45 max-w-xl leading-relaxed"
        >
          Custom websites, mobile apps, e-commerce stores, and AI automation — built fast, priced honestly, with code you own. Starting from{" "}
          <span className="text-white/75 font-semibold">₹7,000</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34, ease }}
          className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a
            href={WA}
            target="_blank"
            rel="noreferrer"
            className="group relative inline-flex justify-center items-center h-12 px-7 rounded-full bg-white text-black text-sm font-semibold overflow-hidden transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_0_40px_rgba(255,255,255,0.25)]"
          >
            <span className="relative z-10">Free Consultation</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <button
            onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex justify-center items-center h-12 px-7 rounded-full border border-white/20 text-white text-sm font-semibold hover:bg-white/8 hover:border-white/30 transition-all duration-300 hover:scale-[1.02] backdrop-blur-sm"
          >
            See Services
          </button>
        </motion.div>

        {/* ── Stats ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-x-10 gap-y-7"
        >
          {stats.map(({ value, suffix, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.6, ease }}
              className="flex flex-col items-center"
            >
              <span className="text-2xl font-bold text-white tracking-tight">
                <Counter target={value} suffix={suffix} />
              </span>
              <span className="text-[11px] text-white/30 mt-1 uppercase tracking-[0.15em]">{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1"
        >
          <div className="w-px h-8 bg-gradient-to-b from-transparent via-white/30 to-transparent" />
          <div className="w-1 h-1 rounded-full bg-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
