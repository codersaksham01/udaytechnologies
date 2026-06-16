import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Globe, Smartphone, ShoppingBag, Palette, Megaphone, Bot, Check } from "lucide-react";

const ease = [0.16, 1, 0.3, 1];

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ y: 14, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.9, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 400, damping: 35 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), { stiffness: 400, damping: 35 });
  const glowX = useTransform(x, [-0.5, 0.5], [0, 100]);
  const glowY = useTransform(y, [-0.5, 0.5], [0, 100]);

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
      className={`relative group h-full ${className}`}
    >
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.07) 0%, transparent 60%)` }}
      />
      {children}
    </motion.div>
  );
}

const services = [
  {
    icon: Globe,
    title: "Website Design & Development",
    desc: "Custom React websites — mobile-first, SEO-optimised, built to convert. Includes free domain for 1 year and 30 days post-launch support.",
    price: "from ₹7,000",
    color: "rgba(120,160,255,0.10)",
    accent: "rgba(120,160,255,0.8)",
    wa: "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20need%20a%20website%20built%20for%20my%20business.",
    featured: true,
    badge: "Most Popular",
    highlights: ["Mobile-first & SEO ready", "Code you own fully", "Free 1-year domain"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "High-performance iOS and Android apps. End-to-end development including App Store and Play Store deployment.",
    price: "from ₹25,000",
    color: "rgba(180,120,255,0.08)",
    accent: "rgba(180,120,255,0.8)",
    wa: "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20to%20build%20a%20mobile%20app.",
  },
  {
    icon: ShoppingBag,
    title: "Shopify Store Management",
    desc: "Complete Shopify setup and ongoing management — products, inventory, theme customisation, integrations, and performance reporting.",
    price: "from ₹2,999/mo",
    color: "rgba(120,255,160,0.06)",
    accent: "rgba(120,255,160,0.8)",
    wa: "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20need%20help%20with%20my%20Shopify%20store.",
  },
  {
    icon: Palette,
    title: "Logo & Brand Design",
    desc: "Memorable, scalable logos that capture your brand essence. Multiple concepts, revisions, final files in PNG, SVG, and PDF.",
    price: "from ₹199",
    color: "rgba(255,200,80,0.06)",
    accent: "rgba(255,200,80,0.8)",
    wa: "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20need%20a%20logo%20designed.",
  },
  {
    icon: Megaphone,
    title: "Meta Ads & Digital Marketing",
    desc: "Data-driven Facebook and Instagram campaigns that deliver measurable ROI. Audience research, creative strategy, and A/B testing.",
    price: "from ₹5,000",
    color: "rgba(255,120,120,0.06)",
    accent: "rgba(255,120,120,0.8)",
    wa: "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20to%20run%20Meta%20Ads%20for%20my%20business.",
  },
  {
    icon: Bot,
    title: "AI Automations & Workflows",
    desc: "Custom AI-powered automation — GPT chatbots, WhatsApp/Instagram bots, CRM integration, and workflow orchestration for your business. Reduce manual work by up to 80%.",
    price: "from ₹12,999",
    color: "rgba(80,200,255,0.07)",
    accent: "rgba(80,200,255,0.8)",
    wa: "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20need%20AI%20automation%20for%20my%20business.",
    wide: true,
  },
];

const WA = "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20need%20something%20custom%20built.";

export default function Services() {
  return (
    <section id="services" className="py-14 md:py-24 bg-background relative overflow-hidden">
      <div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-[0.04] pointer-events-none"
        style={{ background: "radial-gradient(circle, white, transparent)", filter: "blur(60px)", transform: "translateZ(0)" }}
      />
      <div
        className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-[0.03] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgb(140,100,255), transparent)", filter: "blur(60px)", transform: "translateZ(0)" }}
      />

      <div className="container mx-auto px-4 sm:px-6">
        <FadeIn className="flex flex-col items-center text-center max-w-[540px] mx-auto mb-14">
          <div className="border border-white/15 py-1 px-4 rounded-lg text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-5">
            Services
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold tracking-tighter">
            Everything your brand needs online.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/45 leading-relaxed">
            From a first website to complex AI workflows — we build it, you own it.
          </p>
        </FadeIn>

        {/* ── Bento grid ── */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          style={{ perspective: 1200 }}
        >
          {services.map((s, i) => {
            const Icon = s.icon;
            const colSpan = s.featured
              ? "sm:col-span-2 lg:col-span-2"
              : s.wide
              ? "sm:col-span-2 lg:col-span-3"
              : "";

            return (
              <FadeIn key={s.title} delay={0.05 * i} className={colSpan}>
                <TiltCard>
                  <div
                    className="surface h-full flex flex-col transition-all duration-500 group-hover:border-white/14 group-hover:bg-white/[0.04]"
                    style={{
                      background: `linear-gradient(135deg, ${s.color} 0%, rgba(255,255,255,0.018) 100%)`,
                      padding: s.featured ? "2rem 2rem" : s.wide ? "1.75rem 2rem" : "1.5rem",
                    }}
                  >
                    {/* Wide (AI Bot) — horizontal layout */}
                    {s.wide ? (
                      <div className="flex flex-col sm:flex-row gap-6 sm:items-center h-full">
                        <div className="flex-1">
                          <div
                            className="inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4"
                            style={{ background: s.color, border: "1px solid rgba(255,255,255,0.1)", boxShadow: `0 0 22px ${s.color}` }}
                          >
                            <Icon size={22} className="text-white/80" />
                          </div>
                          <h3 className="font-bold text-lg text-white tracking-tight mb-2">{s.title}</h3>
                          <p className="text-sm text-white/45 leading-relaxed">{s.desc}</p>
                        </div>
                        <div className="flex sm:flex-col items-center sm:items-end gap-4 shrink-0">
                          <span className="text-sm font-bold text-white/35 uppercase tracking-[0.12em] whitespace-nowrap">{s.price}</span>
                          <a
                            href={s.wa}
                            target="_blank"
                            rel="noreferrer"
                            className="whitespace-nowrap text-sm font-semibold text-black px-5 py-2.5 rounded-full hover:opacity-90 hover:scale-105 transition-all duration-200"
                            style={{ background: s.accent }}
                          >
                            Get a quote
                          </a>
                        </div>
                      </div>
                    ) : (
                      /* Standard / Featured layout */
                      <>
                        <div className="flex items-start justify-between gap-3 mb-5">
                          <div
                            className="flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 shrink-0"
                            style={{ background: s.color, border: "1px solid rgba(255,255,255,0.1)", boxShadow: `0 0 20px ${s.color}` }}
                          >
                            <Icon size={s.featured ? 22 : 19} className="text-white/80" />
                          </div>
                          {s.badge && (
                            <span
                              className="text-[9px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full border"
                              style={{ color: s.accent, borderColor: `${s.accent}50`, background: `${s.accent}15` }}
                            >
                              {s.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="font-bold text-white tracking-tight mb-2 text-base">{s.title}</h3>
                        <p className="text-sm text-white/45 leading-relaxed flex-1">{s.desc}</p>

                        {/* Highlights (featured card only) */}
                        {s.highlights && (
                          <ul className="mt-4 flex flex-col gap-1.5">
                            {s.highlights.map(h => (
                              <li key={h} className="flex items-center gap-2 text-xs text-white/55">
                                <Check size={12} style={{ color: s.accent }} className="shrink-0" />
                                {h}
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="mt-5 flex items-center justify-between">
                          <span className="text-xs font-bold text-white/30 uppercase tracking-[0.15em]">{s.price}</span>
                          <a
                            href={s.wa}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs font-semibold text-white hover:text-white/80 transition-all duration-200 border border-white/15 rounded-full px-4 py-1.5 hover:bg-white/8 hover:border-white/25 hover:scale-105"
                          >
                            Get a quote
                          </a>
                        </div>
                      </>
                    )}
                  </div>
                </TiltCard>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.4} className="mt-10 text-center">
          <p className="text-sm text-white/40">
            Need something custom?{" "}
            <a href={WA} target="_blank" rel="noreferrer" className="font-semibold text-white hover:underline">
              Message Saksham
            </a>.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
