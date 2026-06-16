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
      const duration = 1400;
      const isFloat = target % 1 !== 0;
      const raf = (time: number) => {
        const progress = Math.min((time - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(isFloat ? parseFloat((eased * target).toFixed(1)) : Math.round(eased * target) as number);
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
      setTimeout(() => { setIdx(i => (i + 1) % socialProofMessages.length); setVisible(true); }, 350);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.05, ease }}
      className="mb-9 flex justify-center"
    >
      <div
        className="inline-flex items-center gap-2.5 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-white/55 cursor-default select-none"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <span style={{ opacity: visible ? 1 : 0, transition: "opacity 0.28s ease", whiteSpace: "nowrap" }}>
          {socialProofMessages[idx]}
        </span>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  // Lazy initialiser — correct value on first render, no layout-shift flash
  const [isMobile, setIsMobile] = useState<boolean>(
    () => window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768
  );

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const handle = () => setIsMobile(mq.matches || window.innerWidth < 768);
    mq.addEventListener("change", handle);
    window.addEventListener("resize", handle, { passive: true });
    return () => { mq.removeEventListener("change", handle); window.removeEventListener("resize", handle); };
  }, []);

  // Mouse parallax — desktop only
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 35, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 35, damping: 22 });
  const blobX = useTransform(springX, [0, 1], [-30, 30]);
  const blobY = useTransform(springY, [0, 1], [-20, 20]);

  function handleMouseMove(e: React.MouseEvent) {
    if (isMobile) return;
    mouseX.set(e.clientX / window.innerWidth);
    mouseY.set(e.clientY / window.innerHeight);
  }

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden pt-16"
      onMouseMove={handleMouseMove}
    >
      {/* ── Background gradients (static — no JS animation) ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 90% 70% at 50% -10%, rgba(90,55,200,0.22) 0%, transparent 60%),
              radial-gradient(ellipse 60% 50% at 80% 20%, rgba(40,100,220,0.12) 0%, transparent 55%),
              radial-gradient(ellipse 50% 40% at 15% 70%, rgba(80,40,180,0.10) 0%, transparent 50%),
              radial-gradient(ellipse 70% 60% at 50% 100%, rgba(30,30,80,0.3) 0%, transparent 60%)
            `,
            transform: "translateZ(0)",
          }}
        />

        {/* Moving blobs — desktop only, promote to own GPU layer */}
        {!isMobile && (
          <motion.div style={{ x: blobX, y: blobY }} className="absolute inset-0" aria-hidden>
            <div
              className="absolute"
              style={{
                width: 700, height: 550, top: "-10%", left: "10%",
                background: "radial-gradient(ellipse, rgba(100,60,255,0.09) 0%, transparent 70%)",
                filter: "blur(55px)",
                animation: "blob-morph-1 20s ease-in-out infinite",
                willChange: "transform, border-radius",
                transform: "translateZ(0)",
              }}
            />
            <div
              className="absolute"
              style={{
                width: 450, height: 450, top: "20%", right: "0%",
                background: "radial-gradient(ellipse, rgba(40,100,220,0.07) 0%, transparent 70%)",
                filter: "blur(60px)",
                animation: "blob-morph-2 25s ease-in-out infinite",
                willChange: "transform, border-radius",
                transform: "translateZ(0)",
              }}
            />
            <div
              className="absolute"
              style={{
                width: 350, height: 350, bottom: "5%", left: "5%",
                background: "radial-gradient(ellipse, rgba(120,50,200,0.06) 0%, transparent 70%)",
                filter: "blur(55px)",
                animation: "blob-morph-3 22s ease-in-out infinite",
                willChange: "transform, border-radius",
                transform: "translateZ(0)",
              }}
            />
          </motion.div>
        )}

        {/* Static light gradient — works on both mobile and desktop */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(100,60,220,0.10) 0%, transparent 70%)",
            transform: "translateZ(0)",
          }}
        />

        {/* Dot grid — desktop only */}
        {!isMobile && (
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage: "radial-gradient(ellipse 75% 70% at 50% 50%, black 20%, transparent 100%)",
              transform: "translateZ(0)",
            }}
          />
        )}

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent via-40% to-black/40" />

        {/* Horizontal light streak */}
        <div
          className="absolute left-0 right-0 h-px top-1/3 opacity-[0.06]"
          style={{ background: "linear-gradient(90deg, transparent 0%, rgba(120,80,255,0.8) 30%, white 50%, rgba(80,120,255,0.8) 70%, transparent 100%)", transform: "translateZ(0)" }}
        />
      </div>

      {/* Orbit particles — desktop only */}
      {!isMobile && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" aria-hidden>
          {[
            { r: 200, size: 5, dur: 10, del: 0, color: "rgba(140,90,255,0.5)" },
            { r: 290, size: 4, dur: 16, del: -5, color: "rgba(80,140,255,0.4)" },
            { r: 360, size: 3, dur: 22, del: -9, color: "rgba(180,120,255,0.3)" },
          ].map((o, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                width: o.size, height: o.size,
                borderRadius: "50%",
                background: o.color,
                boxShadow: `0 0 6px ${o.color}`,
                animation: `orbit ${o.dur}s ${o.del}s linear infinite`,
                transform: `rotate(${i * 120}deg) translateX(${o.r}px) rotate(${-i * 120}deg)`,
                willChange: "transform",
              }}
            />
          ))}
        </div>
      )}

      {/* ── Content ── */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center">
        {/* Agency pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="border border-white/15 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/35 mb-7"
        >
          Web · App · AI · Digital Agency — India
        </motion.div>

        {/* Social proof badge */}
        <SocialProofBadge />

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
          className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-bold tracking-tighter leading-[1.04] max-w-4xl"
        >
          Build digital
          <br className="hidden sm:block" />
          experiences{" "}
          <span className="text-shimmer">that convert.</span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-7 text-base sm:text-lg text-white/40 max-w-xl leading-relaxed"
        >
          Custom websites, mobile apps, e-commerce stores, and AI automation — built fast, priced honestly, with code you own. Starting from{" "}
          <span className="text-white/70 font-semibold">₹7,000</span>.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease }}
          className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a
            href={WA}
            target="_blank"
            rel="noreferrer"
            className="inline-flex justify-center items-center h-12 px-7 rounded-full text-black text-sm font-semibold transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            style={{ background: "white" }}
          >
            Free Consultation
          </a>
          <button
            onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex justify-center items-center h-12 px-7 rounded-full border border-white/18 text-white text-sm font-semibold hover:bg-white/6 hover:border-white/28 transition-all duration-300 hover:scale-[1.02]"
          >
            See Services
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-x-10 gap-y-7"
        >
          {stats.map(({ value, suffix, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 + i * 0.08, duration: 0.5, ease }}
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
        transition={{ delay: 1.4, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ willChange: "transform" }}
        >
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-white/22 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
