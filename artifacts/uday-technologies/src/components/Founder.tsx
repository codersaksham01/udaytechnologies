import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";

const ease = [0.16, 1, 0.3, 1];

const tags = ["Dropshipping Expert", "Web Developer", "AI & Workflow Specialist"];

export default function Founder() {
  return (
    <section id="founder" className="py-14 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#050505] md:grid md:grid-cols-2">
          {/* Left — avatar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease }}
            className="relative min-h-[300px] flex items-center justify-center p-10 overflow-hidden"
          >
            {/* animated orb behind avatar */}
            <div
              className="absolute inset-0 opacity-[0.07] pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at 50% 50%, rgba(180,120,255,1), transparent 70%)",
                filter: "blur(40px)",
                animation: "blob-morph-2 14s ease-in-out infinite",
              }}
            />

            {/* floating ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-48 h-48 rounded-full border border-white/8"
              style={{ borderStyle: "dashed" }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute w-64 h-64 rounded-full border border-white/5"
            />

            <div className="relative flex flex-col items-center text-center">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="w-36 h-36 rounded-full border-2 border-white/20 mb-5 relative overflow-hidden"
                style={{ boxShadow: "0 0 0 4px rgba(255,255,255,0.04), 0 0 30px rgba(120,80,255,0.18)" }}
              >
                <img
                  src="/saksham.png"
                  alt="Saksham Singh — Founder, Uday Technologies"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center 8%" }}
                />
                {/* subtle inner vignette so edges blend into dark card */}
                <div className="absolute inset-0 rounded-full" style={{ boxShadow: "inset 0 0 18px rgba(0,0,0,0.45)" }} />
              </motion.div>
              <p className="font-semibold text-white text-lg tracking-tight">Saksham Singh</p>
              <p className="text-sm text-white/40 mt-1">Founder & Owner</p>
              <div className="flex items-center gap-3 mt-5">
                {[
                  { href: "https://www.instagram.com/thesakshxmsingh", Icon: SiInstagram, label: "Instagram" },
                  { href: "https://www.linkedin.com/in/saksham-singh-ba591638a", Icon: FaLinkedinIn, label: "LinkedIn" },
                  { href: "mailto:sakshamsingh.gj14@gmail.com", Icon: Mail, label: "Email" },
                ].map(({ href, Icon, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-white/45 hover:text-white hover:border-white/30 transition-all duration-300"
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    data-testid={`link-founder-${label.toLowerCase()}`}
                  >
                    <Icon size={15} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — bio */}
          <motion.div
            initial={{ opacity: 0, x: 30, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease }}
            className="flex flex-col justify-center p-7 sm:p-10 md:p-14"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/40">Founder</p>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Built by someone who ships.
            </h2>
            <p className="mt-5 leading-relaxed text-white/45">
              Saksham Singh is a dropshipping expert, web developer, and AI tuning and workflow specialist. He built Uday Technologies to offer brands the kind of focused, owner-led attention that agencies rarely deliver — and at prices that make digital growth accessible.
            </p>
            <p className="mt-4 leading-relaxed text-white/45">
              He builds digital solutions that grow brands and optimises AI processes for better, measurable results. When you work with Uday Technologies, you work directly with Saksham.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {tags.map((tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5, ease }}
                  className="border border-white/12 rounded-full px-4 py-1.5 text-xs font-medium text-white/45 hover:text-white/70 hover:border-white/22 transition-colors duration-200"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
            <motion.a
              href="https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20a%20free%20consultation."
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex w-fit rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10 hover:border-white/35 hover:scale-[1.02]"
              whileHover={{ boxShadow: "0 0 20px rgba(255,255,255,0.08)" }}
              data-testid="link-talk-saksham-founder"
            >
              Talk to Saksham
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
