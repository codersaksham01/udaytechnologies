import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1];

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ filter: "blur(4px)", translateY: -8, opacity: 0 }}
    whileInView={{ filter: "blur(0px)", translateY: 0, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.8, ease }}
    className={className}
  >
    {children}
  </motion.div>
);

const whyUs = [
  {
    icon: "⚡",
    title: "Direct access, no middlemen.",
    body: "You work directly with the founder and the dev team — not layers of account managers who play telephone.",
  },
  {
    icon: "📦",
    title: "You own everything.",
    body: "Full source code, domain, and hosting transferred to you on project completion. No lock-in, ever.",
  },
  {
    icon: "🔍",
    title: "Transparent pricing.",
    body: "Everything is scoped and priced upfront. No surprise invoices, no hidden 'platform fees'.",
  },
  {
    icon: "🚀",
    title: "Fast delivery.",
    body: "Most websites go live in 2–3 weeks. We move at startup speed without cutting corners on quality.",
  },
];

const steps = [
  {
    step: "01",
    title: "Discovery call",
    body: "We understand your goals, audience, and technical requirements. Free, no obligation.",
    time: "Day 1",
  },
  {
    step: "02",
    title: "Design & approval",
    body: "We present designs for your feedback. Nothing moves to code until you're satisfied.",
    time: "Days 2–5",
  },
  {
    step: "03",
    title: "Development",
    body: "We build, test, and iterate. You get progress updates and can request changes throughout.",
    time: "Weeks 2–6",
  },
  {
    step: "04",
    title: "Launch & handoff",
    body: "We deploy, hand over all credentials and source code, and stay available for questions.",
    time: "After approval",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-14 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/40 mb-1">Why us</p>
              <h2 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tighter text-white">
                Discipline without the bureaucracy.
              </h2>
              <p className="mt-3 text-white/45 leading-relaxed">
                You work directly with people who ship — not layers of account managers.
              </p>
              <ul className="mt-8 space-y-6">
                {whyUs.map(item => (
                  <li key={item.title} className="flex gap-4">
                    <span className="text-lg" aria-hidden>{item.icon}</span>
                    <span className="text-white/45 leading-relaxed">
                      <strong className="font-semibold text-white">{item.title}</strong>{" "}
                      {item.body}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/40 mb-4">Process</p>
              <div className="space-y-3">
                {steps.map((s, i) => (
                  <motion.div
                    key={s.step}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, ease }}
                    className="surface flex gap-5 p-6"
                    data-testid={`card-process-${i}`}
                  >
                    <span className="text-2xl font-bold tabular-nums text-white/25">{s.step}</span>
                    <div>
                      <p className="font-semibold text-white">{s.title}</p>
                      <p className="mt-2 text-sm text-white/45 leading-relaxed">{s.body}</p>
                      <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.22em] text-white/30">{s.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
