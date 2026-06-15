import { motion } from "framer-motion";

const WA = "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20a%20free%20consultation.";

const ease = [0.16, 1, 0.3, 1];

const trustedBy = [
  { name: "60+", label: "clients served" },
  { name: "4.9★", label: "average rating" },
  { name: "12+", label: "cities in India" },
  { name: "2 hrs", label: "avg response time" },
];

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden pt-16"
      style={{ background: "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(255,255,255,0.06) 0%, transparent 70%)" }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.04]" style={{ background: "radial-gradient(circle, white, transparent)" }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="border border-white/15 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40 mb-10"
        >
          Web · App · AI · Digital Agency — India
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-bold tracking-tighter leading-[1.05] max-w-4xl"
        >
          Build digital experiences{" "}
          <span
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.5) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            that convert.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-7 text-base sm:text-lg text-white/45 max-w-xl leading-relaxed"
        >
          Custom websites, mobile apps, e-commerce stores, and AI automation — built fast, priced honestly, with code you own. Starting from{" "}
          <span className="text-white/70 font-medium">₹7,000</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a
            href={WA}
            target="_blank"
            rel="noreferrer"
            className="inline-flex justify-center items-center h-12 px-7 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-all duration-200 hover:scale-[1.02]"
            data-testid="button-hero-consult"
          >
            Free Consultation
          </a>
          <button
            onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex justify-center items-center h-12 px-7 rounded-full border border-white/20 text-white text-sm font-semibold hover:bg-white/5 transition-all duration-200"
            data-testid="button-hero-services"
          >
            See Services
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6, ease }}
          className="mt-20 flex flex-wrap justify-center gap-x-10 gap-y-5"
        >
          {trustedBy.map(({ name, label }) => (
            <div key={label} className="flex flex-col items-center">
              <span className="text-xl font-bold text-white tracking-tight">{name}</span>
              <span className="text-[11px] text-white/35 mt-0.5 uppercase tracking-[0.15em]">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-white/20 to-transparent"
        />
      </div>
    </section>
  );
}
