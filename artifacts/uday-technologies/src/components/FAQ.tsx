import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const faqs = [
  {
    q: "How much does a website cost?",
    a: "Our websites start at ₹7,000 for a clean, professional 3–5 page site. Pricing depends on features: e-commerce, booking systems, animations, and backend integrations all add to scope. We always give you a fixed quote upfront — no hidden costs, no surprises.",
  },
  {
    q: "How long does it take to build?",
    a: "A standard website is typically live in 1–3 weeks from design sign-off. Mobile apps take 4–8 weeks depending on complexity. We share a clear timeline at the start of every project and send you progress updates throughout.",
  },
  {
    q: "Do I own the code and design after delivery?",
    a: "100%. When we hand over your project, you get the full source code, all design files, login credentials, and documentation. You are never locked into us for hosting, updates, or anything else. It's yours completely.",
  },
  {
    q: "What do I need to provide to get started?",
    a: "Just a brief about your business, the goals for the project, reference sites you like, your logo (or we can design one), and your content — text and images. We guide you through every step. Most clients are surprised by how easy the process is.",
  },
  {
    q: "Do you offer post-launch support?",
    a: "Yes — all projects include 30 days of free support after launch for bug fixes and minor tweaks. After that, we offer affordable monthly maintenance packages starting from ₹2,999/month.",
  },
  {
    q: "Can you work with clients outside Howrah / West Bengal?",
    a: "Absolutely. We work with clients all across India — entirely remotely via WhatsApp, Zoom, and email. We've delivered projects for businesses in Mumbai, Bangalore, Delhi, Hyderabad, Chennai, and beyond.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept UPI (GPay, PhonePe, Paytm), bank transfer, and Razorpay. We typically take 50% upfront and 50% on delivery. For larger projects, we can arrange milestone-based payments.",
  },
  {
    q: "Is a GST invoice available?",
    a: "Yes. We provide a GST-compliant invoice for all projects and services. Registered businesses can use this for input tax credit claims with no issues.",
  },
];

function FAQItem({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.06, duration: 0.7, ease }}
      className="border-b"
      style={{ borderColor: "rgba(255,255,255,0.07)" }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
      >
        <span className="text-sm sm:text-base font-medium text-white/85 group-hover:text-white transition-colors leading-snug">
          {q}
        </span>
        <span
          className="shrink-0 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300"
          style={{
            borderColor: open ? "rgba(140,100,255,0.5)" : "rgba(255,255,255,0.12)",
            background: open ? "rgba(120,80,255,0.12)" : "rgba(255,255,255,0.04)",
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.div key="minus" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
                <Minus size={13} style={{ color: "rgba(160,120,255,1)" }} />
              </motion.div>
            ) : (
              <motion.div key="plus" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}>
                <Plus size={13} className="text-white/50" />
              </motion.div>
            )}
          </AnimatePresence>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p className="pb-5 text-sm text-white/45 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-14 md:py-24 bg-background relative overflow-hidden">
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-[0.025]"
        style={{ background: "radial-gradient(circle, rgba(120,80,255,1), transparent)", filter: "blur(80px)", transform: "translateZ(0)" }}
      />

      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/40 mb-4">FAQ</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-white">
            Questions? We've got answers.
          </h2>
          <p className="mt-4 text-white/40 text-sm leading-relaxed">
            Still not sure? Message Saksham directly on WhatsApp — he replies in under 2 hours.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {faqs.map((item, i) => (
            <FAQItem key={item.q} q={item.q} a={item.a} i={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <a
            href="https://wa.me/918962890425?text=Hi%20Saksham!%20I%20have%20a%20question%20about%20your%20services."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full text-sm font-semibold text-white border border-white/15 hover:bg-white/6 hover:border-white/28 transition-all duration-300 hover:scale-[1.02]"
          >
            Ask Saksham on WhatsApp →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
