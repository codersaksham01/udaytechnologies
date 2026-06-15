import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Check } from "lucide-react";

const ease = [0.16, 1, 0.3, 1];

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ filter: "blur(6px)", translateY: -10, opacity: 0 }}
      whileInView={{ filter: "blur(0px)", translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.9, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function TiltCard({ children, className = "", isPopular = false }: { children: React.ReactNode; className?: string; isPopular?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 350, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 350, damping: 30 });

  function onMove(e: React.MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function onLeave() { x.set(0); y.set(0); }

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative ${className}`}
      animate={isPopular ? { y: [0, -5, 0] } : {}}
      transition={isPopular ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : {}}
    >
      {children}
    </motion.div>
  );
}

const plans = [
  {
    name: "Starter",
    price: "₹199",
    per: "onwards",
    desc: "Perfect for new brands who need a professional identity.",
    features: [
      "Logo design (3 concepts)",
      "Multiple file formats",
      "Unlimited revisions",
      "Brand color palette",
      "Quick turnaround",
    ],
    popular: false,
    wa: "https://wa.me/918962890425?text=Hi%2C%20I%20need%20a%20logo%20designed.",
  },
  {
    name: "Launch",
    price: "₹7,000",
    per: "one-time",
    desc: "Everything you need to go live with a professional website.",
    features: [
      "Custom website (up to 5 pages)",
      "Free domain for 1 year",
      "Mobile-first responsive design",
      "SEO setup & optimisation",
      "SSL certificate included",
      "Post-launch support",
    ],
    popular: true,
    wa: "https://wa.me/918962890425?text=Hi%2C%20I%20want%20the%20Launch%20website%20package.",
  },
  {
    name: "Scale",
    price: "₹25,000",
    per: "onwards",
    desc: "Full mobile app development for iOS and Android.",
    features: [
      "iOS & Android app",
      "Custom UI/UX design",
      "Backend & API integration",
      "App Store & Play Store launch",
      "3 months free support",
      "Source code ownership",
    ],
    popular: false,
    wa: "https://wa.me/918962890425?text=Hi%2C%20I%20need%20a%20mobile%20app%20built.",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-14 md:py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full opacity-[0.03] pointer-events-none" style={{ background: "radial-gradient(ellipse, white, transparent)", filter: "blur(80px)" }} />

      <div className="container mx-auto px-4 sm:px-6">
        <FadeIn className="flex flex-col items-center text-center max-w-[540px] mx-auto mb-14">
          <div className="border border-white/15 py-1 px-4 rounded-lg text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-5">
            Pricing
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold tracking-tighter">
            Honest pricing. No surprises.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/45 leading-relaxed">
            Startup-friendly pricing. Everything is scoped upfront — you always know what you're paying for.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto" style={{ perspective: 1200 }}>
          {plans.map((plan, i) => (
            <FadeIn key={plan.name} delay={0.1 * i}>
              <TiltCard isPopular={plan.popular} className="h-full">
                {/* Animated glow border for popular */}
                {plan.popular && (
                  <>
                    <div className="absolute -inset-[1px] rounded-2xl overflow-hidden pointer-events-none z-0">
                      <div
                        className="popular-card-glow absolute inset-0"
                        style={{ margin: "-2px" }}
                      />
                    </div>
                    <div className="absolute -inset-[8px] rounded-3xl opacity-20 pointer-events-none"
                      style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.3), transparent 70%)", filter: "blur(8px)" }} />
                  </>
                )}

                <div
                  className={`relative flex flex-col h-full rounded-2xl p-7 z-10 ${
                    plan.popular ? "bg-white text-black" : "surface"
                  }`}
                  data-testid={`card-pricing-${i}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="bg-black text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-full px-3 py-1 shadow-lg">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="mb-5">
                    <p className={`text-[11px] font-bold uppercase tracking-[0.22em] mb-3 ${plan.popular ? "text-black/40" : "text-white/40"}`}>
                      {plan.name}
                    </p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold tracking-tighter">{plan.price}</span>
                      <span className={`text-sm ${plan.popular ? "text-black/50" : "text-white/40"}`}>{plan.per}</span>
                    </div>
                    <p className={`mt-3 text-sm leading-relaxed ${plan.popular ? "text-black/60" : "text-white/45"}`}>
                      {plan.desc}
                    </p>
                  </div>

                  <ul className="space-y-2.5 flex-1 mb-7">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check size={14} className={`mt-0.5 shrink-0 ${plan.popular ? "text-black" : "text-white/50"}`} />
                        <span className={plan.popular ? "text-black/70" : "text-white/50"}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={plan.wa}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex justify-center items-center rounded-full py-3.5 text-sm font-semibold transition-all duration-300 hover:scale-[1.03] ${
                      plan.popular
                        ? "bg-black text-white hover:bg-black/85 hover:shadow-[0_0_20px_rgba(0,0,0,0.3)]"
                        : "border border-white/20 text-white hover:bg-white/10 hover:border-white/30"
                    }`}
                    data-testid={`link-pricing-wa-${i}`}
                  >
                    Get a quote
                  </a>
                </div>
              </TiltCard>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4} className="mt-10 text-center">
          <p className="text-sm text-white/40">
            Something custom?{" "}
            <a
              href="https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20a%20free%20consultation."
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-white hover:underline"
            >
              Message Saksham
            </a>.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
