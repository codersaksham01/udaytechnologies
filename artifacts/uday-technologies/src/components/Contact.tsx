import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle, Globe, ArrowRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const WA = "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20a%20free%20consultation.";

type FormState = "idle" | "sending" | "success" | "error";

const inputClass =
  "h-12 w-full rounded-xl border border-white/10 bg-black/25 px-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-white/25 focus:border-white/25 transition-all duration-300 text-sm hover:border-white/16 hover:bg-black/30";

const quickLinks = [
  {
    icon: Phone,
    label: "Call or WhatsApp",
    value: "+91 89628 90425",
    href: "tel:+918962890425",
    accent: "rgba(120,80,255,0.5)",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info.udaytechnologies@gmail.com",
    href: "mailto:info.udaytechnologies@gmail.com",
    accent: "rgba(80,140,255,0.5)",
  },
  {
    icon: Globe,
    label: "Website",
    value: "udaytechnologies.store",
    href: "https://udaytechnologies.store",
    accent: "rgba(60,180,255,0.5)",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Howrah, West Bengal, India",
    href: "#",
    accent: "rgba(180,100,255,0.5)",
  },
];

export default function Contact() {
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch("https://formspree.io/f/mvzwlodb", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) { setState("success"); form.reset(); }
      else setState("error");
    } catch { setState("error"); }
  }

  return (
    <section className="py-14 md:py-24 relative overflow-hidden bg-background">
      {/* Blobs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.04, 0.08, 0.04] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 -m-40 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(120,80,255,0.8), transparent)", filter: "blur(100px)" }}
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute bottom-0 left-0 -m-40 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(40,80,200,0.6), transparent)", filter: "blur(100px)" }}
      />

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/40 mb-4">Contact</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-white">
            Let's build together.
          </h2>
          <p className="mt-4 text-white/40 text-base leading-relaxed">
            Most clients start with a quick WhatsApp message. Saksham replies within 2 hours.
          </p>
        </motion.div>

        {/* ── Primary WhatsApp CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease, delay: 0.05 }}
          className="max-w-2xl mx-auto mb-8"
        >
          <motion.a
            href={WA}
            target="_blank"
            rel="noreferrer"
            className="group relative flex items-center justify-between gap-4 w-full p-6 sm:p-7 rounded-2xl overflow-hidden transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, rgba(100,60,220,0.18) 0%, rgba(60,100,220,0.12) 100%)",
              border: "1px solid rgba(120,80,255,0.28)",
            }}
            whileHover={{
              scale: 1.015,
              boxShadow: "0 0 50px rgba(100,60,220,0.2), inset 0 0 30px rgba(120,80,255,0.05)",
            }}
            whileTap={{ scale: 0.99 }}
            data-testid="button-whatsapp-contact"
          >
            {/* Animated top border */}
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(120,80,255,0.8), transparent)" }} />

            <div className="flex items-center gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                style={{ background: "rgba(120,80,255,0.15)", border: "1px solid rgba(120,80,255,0.25)" }}
              >
                <MessageCircle size={22} style={{ color: "rgba(180,140,255,1)" }} />
              </div>
              <div>
                <p className="font-bold text-white text-base">Message on WhatsApp</p>
                <p className="text-sm text-white/40 mt-0.5">Fastest way to reach us · Typically replies in &lt;2 hrs</p>
              </div>
            </div>

            <motion.div
              className="shrink-0 text-white/40 group-hover:text-white/70 transition-colors"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowRight size={20} />
            </motion.div>
          </motion.a>
        </motion.div>

        {/* ── Quick contact cards ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.12 }}
          className="max-w-2xl mx-auto grid grid-cols-2 gap-3 mb-14"
        >
          {quickLinks.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.07, duration: 0.55, ease }}
              whileHover={{ y: -2, borderColor: item.accent }}
              className="flex items-start gap-3 p-4 rounded-xl border border-white/8 transition-all duration-300 group"
              style={{ background: "rgba(255,255,255,0.025)" }}
            >
              <div
                className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                style={{ background: `${item.accent}18`, border: `1px solid ${item.accent}30` }}
              >
                <item.icon size={14} style={{ color: item.accent }} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/30 mb-1">{item.label}</p>
                <p className="text-xs text-white/55 group-hover:text-white/75 transition-colors truncate leading-relaxed">{item.value}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* ── Divider ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto flex items-center gap-4 mb-12"
        >
          <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.07)" }} />
          <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-white/25">or send a message</span>
          <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.07)" }} />
        </motion.div>

        {/* ── Contact form ── */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
          className="max-w-2xl mx-auto flex flex-col gap-5 rounded-2xl border border-white/10 p-6 sm:p-8"
          style={{ background: "rgba(255,255,255,0.022)", backdropFilter: "blur(20px)" }}
        >
          <div className="flex flex-col sm:flex-row gap-5">
            <div className="grid w-full items-center gap-2">
              <label htmlFor="firstName" className="text-xs text-white/45 ml-1 font-semibold uppercase tracking-wider">First Name</label>
              <input type="text" id="firstName" name="firstName" placeholder="Rahul" required className={inputClass} data-testid="input-firstname" />
            </div>
            <div className="grid w-full items-center gap-2">
              <label htmlFor="lastName" className="text-xs text-white/45 ml-1 font-semibold uppercase tracking-wider">Last Name</label>
              <input type="text" id="lastName" name="lastName" placeholder="Sharma" className={inputClass} data-testid="input-lastname" />
            </div>
          </div>

          <div className="grid w-full items-center gap-2">
            <label htmlFor="email" className="text-xs text-white/45 ml-1 font-semibold uppercase tracking-wider">Email</label>
            <input type="email" id="email" name="email" placeholder="rahul@example.com" required className={inputClass} data-testid="input-email" />
          </div>

          <div className="grid w-full items-center gap-2">
            <label htmlFor="subject" className="text-xs text-white/45 ml-1 font-semibold uppercase tracking-wider">What do you need?</label>
            <input type="text" id="subject" name="subject" placeholder="Website / App / AI automation / Branding…" className={inputClass} data-testid="input-subject" />
          </div>

          <div className="grid w-full gap-2">
            <label htmlFor="message" className="text-xs text-white/45 ml-1 font-semibold uppercase tracking-wider">Message</label>
            <textarea
              id="message" name="message"
              placeholder="Tell us about your business and what you want to build..."
              required rows={4}
              className="w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-white/25 focus:border-white/25 transition-all duration-300 text-sm resize-none hover:border-white/16"
              data-testid="textarea-message"
            />
          </div>

          {state === "success" && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70 text-center"
            >
              ✓ Message sent! We'll reply within 2 hours.
            </motion.p>
          )}
          {state === "error" && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400 text-center"
            >
              Something went wrong. Please try WhatsApp instead.
            </motion.p>
          )}

          <motion.button
            type="submit"
            disabled={state === "sending" || state === "success"}
            className="h-12 w-full text-sm font-semibold bg-white text-black rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.015, boxShadow: "0 0 30px rgba(255,255,255,0.2)" }}
            whileTap={{ scale: 0.99 }}
            data-testid="button-submit-contact"
          >
            {state === "sending" ? "Sending…" : state === "success" ? "Sent ✓" : "Send Message"}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
