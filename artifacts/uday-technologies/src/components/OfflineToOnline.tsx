import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1];

const WA = "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20the%20Offline%20to%20Online%20package%20for%20%E2%82%B910%2C000.";

const includes = [
  "Custom 5-page professional website",
  "Logo design with brand color palette",
  "Google Business Profile setup & verification",
  "WhatsApp Business account + auto-reply setup",
  "Instagram + Facebook page creation & branding",
  "Basic SEO — rank in your local area on Google",
  "Free domain for 1 year + SSL + hosting",
  "1 month of post-launch support",
];

const steps = [
  { num: "1", label: "Message Saksham" },
  { num: "2", label: "Pay 50% advance" },
  { num: "3", label: "Go live in 2 weeks" },
];

export default function OfflineToOnline() {
  return (
    <section className="py-14 md:py-24 relative overflow-hidden bg-background">
      {/* Rich gradient backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(90,55,200,0.10) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 20% 80%, rgba(40,80,200,0.07) 0%, transparent 70%)",
          }}
        />
        {/* subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 border border-white/15 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-6">
            Special Package
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-white leading-tight">
            Take your business
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, rgba(180,140,255,1) 0%, rgba(255,255,255,1) 50%, rgba(120,180,255,1) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              completely online.
            </span>
          </h2>

          <p className="mt-5 text-white/45 text-base sm:text-lg leading-relaxed">
            One flat price. Everything you need to go from zero digital presence to a fully branded, Google-visible, lead-generating business — in 2 weeks.
          </p>
        </motion.div>

        {/* Main card */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease }}
            className="relative rounded-[1.5rem] overflow-hidden border border-white/12 p-1"
            style={{
              background:
                "linear-gradient(135deg, rgba(90,55,200,0.12) 0%, rgba(255,255,255,0.03) 40%, rgba(40,100,220,0.08) 100%)",
            }}
          >
            {/* Animated border glow */}
            <div
              className="absolute -inset-px rounded-[1.5rem] opacity-30 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, rgba(140,100,255,0.6) 0%, transparent 40%, rgba(80,140,255,0.4) 100%)",
              }}
            />

            <div className="relative rounded-[1.3rem] p-6 sm:p-10 md:p-12" style={{ background: "rgba(10,8,20,0.7)", backdropFilter: "blur(20px)" }}>
              <div className="grid md:grid-cols-2 gap-10 md:gap-16">
                {/* Left — what's included */}
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/35 mb-5">
                    What's included
                  </p>
                  <ul className="space-y-3">
                    {includes.map((item, i) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.06, duration: 0.5, ease }}
                        className="flex items-start gap-3"
                      >
                        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/15" style={{ background: "rgba(120,80,255,0.15)" }}>
                          <Check size={11} className="text-white/70" />
                        </div>
                        <span className="text-sm text-white/55 leading-relaxed">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Right — price + CTA */}
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/35 mb-4">
                      Total investment
                    </p>

                    {/* Price */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, ease }}
                      className="mb-6"
                    >
                      <div className="flex items-end gap-3 mb-2">
                        <span
                          className="text-6xl sm:text-7xl font-bold tracking-tighter"
                          style={{
                            background: "linear-gradient(135deg, rgba(180,140,255,1) 0%, white 60%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                          }}
                        >
                          ₹10,000
                        </span>
                      </div>
                      <p className="text-white/30 text-sm">One-time. No monthly fees. No hidden costs.</p>
                    </motion.div>

                    {/* How it works */}
                    <div className="mb-8">
                      <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/30 mb-4">How it works</p>
                      <div className="flex items-center gap-0">
                        {steps.map((s, i) => (
                          <div key={s.num} className="flex items-center">
                            <div className="flex flex-col items-center">
                              <div
                                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                                style={{ background: "rgba(120,80,255,0.25)", border: "1px solid rgba(120,80,255,0.3)" }}
                              >
                                {s.num}
                              </div>
                              <span className="text-[10px] text-white/35 mt-1.5 text-center leading-tight max-w-[60px]">{s.label}</span>
                            </div>
                            {i < steps.length - 1 && (
                              <div className="w-8 h-px mx-1 mb-4" style={{ background: "rgba(120,80,255,0.25)" }} />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="space-y-3">
                    <motion.a
                      href={WA}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-center gap-2 w-full rounded-full py-4 text-sm font-bold text-white transition-all duration-300"
                      style={{
                        background: "linear-gradient(135deg, rgba(100,60,220,0.9) 0%, rgba(60,100,220,0.9) 100%)",
                        border: "1px solid rgba(120,80,255,0.4)",
                        boxShadow: "0 0 30px rgba(100,60,220,0.2)",
                      }}
                      whileHover={{ scale: 1.02, boxShadow: "0 0 50px rgba(100,60,220,0.4)" }}
                      whileTap={{ scale: 0.99 }}
                      data-testid="button-offline-to-online"
                    >
                      Get Started on WhatsApp
                      <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </motion.a>
                    <p className="text-center text-xs text-white/25">
                      Free consultation · Reply within 2 hours
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-center mt-6 text-xs text-white/25 leading-relaxed"
          >
            Perfect for shops, clinics, restaurants, tutors, salons, and any local business ready to grow online.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
