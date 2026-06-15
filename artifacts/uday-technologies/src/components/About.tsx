import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1];

const stats = [
  ["60+", "Clients served"],
  ["4.9★", "Average rating"],
  ["12+", "Cities in India"],
  ["2 hrs", "Avg response"],
];

export default function About() {
  return (
    <section id="about" className="py-14 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#050505] md:grid md:grid-cols-2">
          {/* Left — stats with animated background */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
            className="relative min-h-[260px] flex items-end p-7 sm:p-10 md:p-14 overflow-hidden"
          >
            {/* Liquid blob inside card */}
            <div
              className="absolute -top-20 -right-20 w-80 h-80 opacity-[0.06] pointer-events-none"
              style={{
                background: "radial-gradient(circle, white, transparent)",
                filter: "blur(50px)",
                animation: "blob-morph-1 16s ease-in-out infinite",
              }}
            />
            <div className="relative w-full">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/40 mb-5">Since 2024</p>
              <div className="grid grid-cols-2 gap-6">
                {stats.map(([n, l], i) => (
                  <motion.div
                    key={l}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6, ease }}
                  >
                    <div className="text-2xl font-bold text-white tracking-tight">{n}</div>
                    <div className="text-xs text-white/35 mt-0.5">{l}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — story */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease }}
            className="flex flex-col justify-center p-7 sm:p-10 md:p-14"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/40">Story</p>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
              Refused to wait.
            </h2>
            <p className="mt-5 leading-relaxed text-white/45">
              Great digital work should not be out of reach. Uday Technologies exists to get small teams and growing brands online with speed, transparency, and code you own. We are founder-led, not agency-bloated — you work directly with the people who ship.
            </p>
            <motion.blockquote
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8, ease }}
              className="mt-6 border-l-2 border-white/25 pl-5 text-base italic leading-relaxed text-white/55"
            >
              "We don't just build products — we build what our clients need to grow."
              <footer className="mt-2 text-sm not-italic text-white/35">— Saksham Singh, Founder</footer>
            </motion.blockquote>
            <a
              href="https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20a%20free%20consultation."
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex w-fit rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10 hover:border-white/35 hover:scale-[1.02]"
              data-testid="link-talk-saksham"
            >
              Talk to Saksham
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
