import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const WA = "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20a%20free%20consultation.";
const ease = [0.16, 1, 0.3, 1] as const;

const stats = [
  { value: 60, suffix: "+", label: "clients served" },
  { value: 4.9, suffix: "★", label: "average rating" },
  { value: 12, suffix: "+", label: "cities in India" },
  { value: 2, suffix: " hrs", label: "avg response time" },
];

const socialProofMessages = [
  "🟢 Saksham is online · 3 consultations booked today",
  "🟢 2 websites launched this week",
  "🟢 Replying to messages in under 2 hours",
  "🟢 60+ businesses trusted us — yours could be next",
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const duration = 1600;
      const isFloat = target % 1 !== 0;
      const raf = (time: number) => {
        const progress = Math.min((time - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = isFloat
          ? parseFloat((eased * target).toFixed(1))
          : Math.round(eased * target);
        setCount(val as number);
        if (progress < 1) requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function SocialProofBadge() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx(i => (i + 1) % socialProofMessages.length);
        setVisible(true);
      }, 400);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, delay: 0.05, ease }}
      className="mb-9 flex justify-center"
    >
      <div
        className="inline-flex items-center gap-2.5 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-white/55 backdrop-blur-sm cursor-default select-none"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <span
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.3s ease",
            whiteSpace: "nowrap",
          }}
        >
          {socialProofMessages[idx]}
        </span>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });
  const blobX = useTransform(springX, [0, 1], [-40, 40]);
  const blobY = useTransform(springY, [0, 1], [-25, 25]);

  function handleMouseMove(e: React.MouseEvent) {
    mouseX.set(e.clientX / window.innerWidth);
    mouseY.set(e.clientY / window.innerHeight);
  }

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden pt-16"
      onMouseMove={handleMouseMove}
    >
      {/* ── Rich gradient background ─────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {/* Base gradient mesh */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 90% 70% at 50% -10%, rgba(90,55,200,0.22) 0%, transparent 60%),
              radial-gradient(ellipse 60% 50% at 80% 20%, rgba(40,100,220,0.12) 0%, transparent 55%),
              radial-gradient(ellipse 50% 40% at 15% 70%, rgba(80,40,180,0.10) 0%, transparent 50%),
              radial-gradient(ellipse 70% 60% at 50% 100%, rgba(30,30,80,0.3) 0%, transparent 60%)
            `,
          }}
        />

        {/* Moving blobs tied to mouse */}
        <motion.div style={{ x: blobX, y: blobY }} className="absolute inset-0">
          {/* Large center blob */}
          <div
            className="absolute"
            style={{
              width: 800,
              height: 600,
              top: "-10%",
              left: "10%",
              background: "radial-gradient(ellipse, rgba(100,60,255,0.09) 0%, transparent 70%)",
              filter: "blur(60px)",
              animation: "blob-morph-1 20s ease-in-out infinite",
            }}
          />
          {/* Right blob */}
          <div
            className="absolute"
            style={{
              width: 500,
              height: 500,
              top: "20%",
              right: "0%",
              background: "radial-gradient(ellipse, rgba(40,100,220,0.07) 0%, transparent 70%)",
              filter: "blur(70px)",
              animation: "blob-morph-2 25s ease-in-out infinite",
            }}
          />
          {/* Bottom left blob */}
          <div
            className="absolute"
            style={{
              width: 400,
              height: 400,
              bottom: "5%",
              left: "5%",
              background: "radial-gradient(ellipse, rgba(120,50,200,0.06) 0%, transparent 70%)",
              filter: "blur(60px)",
              animation: "blob-morph-3 22s ease-in-out infinite",
            }}
          />
        </motion.div>

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(ellipse 75% 70% at 50% 50%, black 20%, transparent 100%)",
          }}
        />

        {/* Top-bottom gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent via-40% to-black/40" />

        {/* Horizontal light streak */}
        <div
          className="absolute left-0 right-0 h-px top-1/3 opacity-[0.06]"
          style={{ background: "linear-gradient(90deg, transparent 0%, rgba(120,80,255,0.8) 30%, white 50%, rgba(80,120,255,0.8) 70%, transparent 100%)" }}
        />
      </div>

      {/* ── Orbit particles ── */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" aria-hidden>
        {[{ r: 200, size: 5, dur: 10, del: 0, color: "rgba(140,90,255,0.5)" },
          { r: 290, size: 4, dur: 16, del: -5, color: "rgba(80,140,255,0.4)" },
          { r: 360, size: 3, dur: 22, del: -9, color: "rgba(180,120,255,0.3)" }].map((o, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                width: o.size,
                height: o.size,
                borderRadius: "50%",
                background: o.color,
                boxShadow: `0 0 8px ${o.color}`,
                animation: `orbit ${o.dur}s ${o.del}s linear infinite`,
                transform: `rotate(${i * 120}deg) translateX(${o.r}px) rotate(${-i * 120}deg)`,
              }}
            />
          ))}
      </div>

      {/* ── Content ─────────────────────────────────────────── */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center">
        {/* Agency pill */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease }}
          className="border border-white/15 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/35 mb-7 backdrop-blur-sm"
        >
          Web · App · AI · Digital Agency — India
        </motion.div>

        {/* Social proof badge */}
        <SocialProofBadge />

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, delay: 0.12, ease }}
          className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-bold tracking-tighter leading-[1.04] max-w-4xl"
        >
          Build digital
          <br className="hidden sm:block" />
          experiences{" "}
          <span className="text-shimmer">that convert.</span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.24, ease }}
          className="mt-7 text-base sm:text-lg text-white/40 max-w-xl leading-relaxed"
        >
          Custom websites, mobile apps, e-commerce stores, and AI automation — built fast, priced honestly, with code you own. Starting from{" "}
          <span className="text-white/70 font-semibold">₹7,000</span>.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.36, ease }}
          className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a
            href={WA}
            target="_blank"
            rel="noreferrer"
            className="group relative inline-flex justify-center items-center h-12 px-7 rounded-full text-black text-sm font-semibold overflow-hidden transition-all duration-300 hover:scale-[1.04]"
            style={{
              background: "white",
              boxShadow: "0 0 0 rgba(255,255,255,0)",
            }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 40px rgba(255,255,255,0.22)")}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 0 0 rgba(255,255,255,0)")}
          >
            Free Consultation
          </a>
          <button
            onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex justify-center items-center h-12 px-7 rounded-full border border-white/18 text-white text-sm font-semibold hover:bg-white/6 hover:border-white/28 transition-all duration-300 hover:scale-[1.02] backdrop-blur-sm"
          >
            See Services
          </button>
        </motion.div>

        {/* Stats */}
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
              <span className="text-[11px] text-white/28 mt-1 uppercase tracking-[0.15em]">{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1"
        >
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-white/25 to-transparent" />
          <div className="w-1 h-1 rounded-full bg-white/25" />
        </motion.div>
      </motion.div>
    </section>
  );
}
