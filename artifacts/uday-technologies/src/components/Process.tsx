import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const steps = [
  {
    num: "01",
    title: "Discovery call",
    body: "We understand your goals, audience, and requirements. Free, no obligation — just an honest conversation about what you need.",
    time: "Day 1",
    accent: "rgba(120,80,255,0.7)",
  },
  {
    num: "02",
    title: "Design & approval",
    body: "We present designs for your feedback. Nothing moves to code until you're satisfied and signed off on every pixel.",
    time: "Days 2–5",
    accent: "rgba(80,120,255,0.7)",
  },
  {
    num: "03",
    title: "Development",
    body: "We build, test, and iterate. You get progress updates and can request changes throughout — no surprises.",
    time: "Weeks 2–6",
    accent: "rgba(60,150,255,0.7)",
  },
  {
    num: "04",
    title: "Launch & handoff",
    body: "We deploy, hand over all credentials and full source code, and stay available for questions post-launch.",
    time: "After approval",
    accent: "rgba(100,200,255,0.7)",
  },
];

function TimelineStep({ s, index, total }: { s: typeof steps[0]; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30, filter: "blur(6px)" }}
      animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
      transition={{ delay: index * 0.12, duration: 0.8, ease }}
      className="flex gap-6 group"
    >
      {/* Left: line + dot */}
      <div className="flex flex-col items-center" style={{ minWidth: 40 }}>
        {/* Dot */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: index * 0.12 + 0.1, duration: 0.5, ease }}
          className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border z-10"
          style={{
            background: `rgba(10,8,20,1)`,
            borderColor: `${s.accent}`,
            boxShadow: inView ? `0 0 16px ${s.accent}` : "none",
            transition: "box-shadow 0.6s ease",
          }}
        >
          <span className="text-[11px] font-black tabular-nums" style={{ color: s.accent }}>
            {s.num}
          </span>
        </motion.div>

        {/* Connector line to next step */}
        {index < total - 1 && (
          <motion.div
            className="flex-1 w-px mt-2"
            initial={{ scaleY: 0, originY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ delay: index * 0.12 + 0.3, duration: 0.7, ease }}
            style={{
              background: `linear-gradient(to bottom, ${s.accent}, transparent)`,
              transformOrigin: "top",
              minHeight: 40,
            }}
          />
        )}
      </div>

      {/* Right: content */}
      <div className="pb-10 flex-1">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-white transition-colors">
            {s.title}
          </h3>
          <span
            className="text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full border shrink-0"
            style={{
              color: s.accent,
              borderColor: `${s.accent}40`,
              background: `${s.accent}10`,
            }}
          >
            {s.time}
          </span>
        </div>
        <p className="mt-2.5 text-sm text-white/45 leading-relaxed">{s.body}</p>
      </div>
    </motion.div>
  );
}

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="py-14 md:py-24 bg-background relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute top-1/2 left-0 w-72 h-72 rounded-full opacity-[0.035]"
          style={{ background: "radial-gradient(circle, rgba(120,80,255,1), transparent)", filter: "blur(70px)", transform: "translateY(-50%)" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
            className="mb-14 text-center"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/40 mb-4">How it works</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-white">
              From idea to live — <br />
              <span className="text-white/40">in four steps.</span>
            </h2>
          </motion.div>

          {/* Timeline */}
          <div ref={ref}>
            {steps.map((s, i) => (
              <TimelineStep key={s.num} s={s} index={i} total={steps.length} />
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.4 }}
            className="mt-4 text-center"
          >
            <a
              href="https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20a%20free%20consultation."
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
