import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const steps = [
  {
    num: "01",
    title: "Discovery call",
    body: "We understand your goals, audience, and requirements. Free, no obligation — just an honest conversation about what you need.",
    time: "Day 1",
    accent: "rgba(120,80,255,0.9)",
  },
  {
    num: "02",
    title: "Design & approval",
    body: "We present designs for your feedback. Nothing moves to code until you're satisfied and signed off on every pixel.",
    time: "Days 2–5",
    accent: "rgba(80,120,255,0.9)",
  },
  {
    num: "03",
    title: "Development",
    body: "We build, test, and iterate. You get progress updates and can request changes throughout — no surprises.",
    time: "Weeks 2–6",
    accent: "rgba(60,160,255,0.9)",
  },
  {
    num: "04",
    title: "Launch & handoff",
    body: "We deploy, hand over all credentials and full source code, and stay available for questions post-launch.",
    time: "After approval",
    accent: "rgba(80,220,200,0.9)",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.78", "end 0.28"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

  // Dot opacity/scale — each appears at a distinct scroll point
  const dot0 = useTransform(smooth, [0.02, 0.16], [0, 1]);
  const dot1 = useTransform(smooth, [0.28, 0.42], [0, 1]);
  const dot2 = useTransform(smooth, [0.54, 0.66], [0, 1]);
  const dot3 = useTransform(smooth, [0.76, 0.88], [0, 1]);
  const dotProgress = [dot0, dot1, dot2, dot3];

  // Connector line scaleY — draws downward as you scroll
  const line0 = useTransform(smooth, [0.16, 0.36], [0, 1]);
  const line1 = useTransform(smooth, [0.40, 0.60], [0, 1]);
  const line2 = useTransform(smooth, [0.62, 0.82], [0, 1]);
  const lineProgress = [line0, line1, line2];

  // Content block opacity
  const c0 = useTransform(smooth, [0.06, 0.24], [0, 1]);
  const c1 = useTransform(smooth, [0.30, 0.48], [0, 1]);
  const c2 = useTransform(smooth, [0.54, 0.70], [0, 1]);
  const c3 = useTransform(smooth, [0.78, 0.93], [0, 1]);
  const contentProgress = [c0, c1, c2, c3];

  // Content block y offset
  const y0 = useTransform(c0, [0, 1], [14, 0]);
  const y1 = useTransform(c1, [0, 1], [14, 0]);
  const y2 = useTransform(c2, [0, 1], [14, 0]);
  const y3 = useTransform(c3, [0, 1], [14, 0]);
  const contentY = [y0, y1, y2, y3];

  return (
    <section id="process" ref={sectionRef} className="py-14 md:py-24 bg-background relative overflow-hidden" style={{ position: "relative" }}>
      {/* Ambient blob */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute top-1/2 left-0 w-72 h-72 rounded-full opacity-[0.035]"
          style={{ background: "radial-gradient(circle, rgba(120,80,255,1), transparent)", filter: "blur(70px)", transform: "translateY(-50%) translateZ(0)" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
            className="mb-14 text-center"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/40 mb-4">How it works</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-white">
              From idea to live —{" "}
              <span className="text-white/40">in four steps.</span>
            </h2>
          </motion.div>

          {/* Timeline */}
          <div>
            {steps.map((s, i) => (
              <div key={s.num} className="flex gap-6">
                {/* Left col: dot + line */}
                <div className="flex flex-col items-center" style={{ minWidth: 44 }}>
                  {/* Dot */}
                  <motion.div
                    style={{
                      opacity: dotProgress[i],
                      scale: dotProgress[i],
                      background: "rgba(8,6,18,1)",
                      borderColor: s.accent,
                      boxShadow: `0 0 18px ${s.accent}55`,
                    }}
                    className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 z-10"
                  >
                    <span className="text-[11px] font-black tabular-nums" style={{ color: s.accent }}>
                      {s.num}
                    </span>
                    {/* Pulse ring */}
                    <motion.div
                      style={{
                        opacity: dotProgress[i],
                        borderColor: s.accent,
                      }}
                      className="absolute inset-0 rounded-full border"
                      animate={{ scale: [1, 1.6, 1.6], opacity: [0.4, 0, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.5 }}
                    />
                  </motion.div>

                  {/* Connector line — draws itself via scaleY */}
                  {i < steps.length - 1 && (
                    <div className="flex-1 w-px mt-1.5 relative overflow-hidden" style={{ minHeight: 52 }}>
                      <motion.div
                        style={{
                          scaleY: lineProgress[i],
                          transformOrigin: "top",
                          height: "100%",
                          width: "100%",
                          background: `linear-gradient(to bottom, ${s.accent}, ${steps[i + 1].accent}30)`,
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Right col: content */}
                <motion.div
                  style={{ opacity: contentProgress[i], y: contentY[i] }}
                  className="pb-12 flex-1"
                >
                  <div className="flex items-start justify-between gap-4 flex-wrap mb-2.5">
                    <h3 className="text-lg font-bold text-white tracking-tight">{s.title}</h3>
                    <span
                      className="text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full border shrink-0"
                      style={{ color: s.accent, borderColor: `${s.accent}40`, background: `${s.accent}10` }}
                    >
                      {s.time}
                    </span>
                  </div>
                  <p className="text-sm text-white/45 leading-relaxed">{s.body}</p>
                </motion.div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
            className="mt-2 text-center"
          >
            <a
              href="https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20to%20start%20a%20discovery%20call."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-12 px-7 rounded-full text-sm font-semibold text-white border border-white/15 hover:bg-white/6 hover:border-white/28 transition-all duration-300 hover:scale-[1.02]"
            >
              Start your discovery call →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
