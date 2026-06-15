import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";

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

export default function Founder() {
  return (
    <section id="founder" className="py-14 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#050505] md:grid md:grid-cols-2">
          <FadeIn className="relative min-h-[300px] flex items-center justify-center p-10"
            style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.04) 0%, transparent 70%)" } as React.CSSProperties}
          >
            <div className="flex flex-col items-center text-center">
              <div
                className="w-28 h-28 rounded-full border border-white/15 flex items-center justify-center mb-5 text-4xl font-bold text-white/20 tracking-tighter"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                SS
              </div>
              <p className="font-semibold text-white text-lg tracking-tight">Saksham Singh</p>
              <p className="text-sm text-white/40 mt-1">Founder & Owner</p>
              <div className="flex items-center gap-3 mt-5">
                <a
                  href="https://www.instagram.com/thesakshxmsingh?igsh=ZzBmeTU2dzVoeWQw"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/50 hover:text-white hover:border-white/30 transition-colors"
                  data-testid="link-founder-instagram"
                >
                  <SiInstagram size={15} />
                </a>
                <a
                  href="https://www.linkedin.com/in/saksham-singh-ba591638a"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/50 hover:text-white hover:border-white/30 transition-colors"
                  data-testid="link-founder-linkedin"
                >
                  <FaLinkedinIn size={15} />
                </a>
                <a
                  href="mailto:sakshamsingh.gj14@gmail.com"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/50 hover:text-white hover:border-white/30 transition-colors"
                  data-testid="link-founder-email"
                >
                  <Mail size={15} />
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex flex-col justify-center p-7 sm:p-10 md:p-14">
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
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="border border-white/15 rounded-full px-4 py-1.5 text-xs font-medium text-white/50">Dropshipping Expert</span>
              <span className="border border-white/15 rounded-full px-4 py-1.5 text-xs font-medium text-white/50">Web Developer</span>
              <span className="border border-white/15 rounded-full px-4 py-1.5 text-xs font-medium text-white/50">AI & Workflow Specialist</span>
            </div>
            <a
              href="https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20a%20free%20consultation."
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex w-fit rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              data-testid="link-talk-saksham-founder"
            >
              Talk to Saksham
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
