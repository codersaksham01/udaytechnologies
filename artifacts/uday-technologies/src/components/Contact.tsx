import { useState } from "react";
import { motion } from "framer-motion";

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

type FormState = "idle" | "sending" | "success" | "error";

const inputClass = "h-12 w-full rounded-xl border border-white/10 bg-black/25 px-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-white/25 focus:border-white/25 transition-all duration-300 text-sm hover:border-white/16 hover:bg-black/30";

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

  const details = [
    { label: "P", text: "+91 89628 90425", href: "tel:+918962890425" },
    { label: "E", text: "info.udaytechnologies@gmail.com", href: "mailto:info.udaytechnologies@gmail.com" },
    { label: "W", text: "udaytechnologies.store", href: "https://udaytechnologies.store" },
    { label: "L", text: "Kamla Iron, Liluah, Howrah, West Bengal", href: "#" },
  ];

  return (
    <section className="py-14 md:py-24 relative overflow-hidden bg-background">
      {/* Animated blobs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.04, 0.08, 0.04] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 -m-40 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.8), transparent)", filter: "blur(100px)" }}
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute bottom-0 left-0 -m-40 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(100,80,255,0.8), transparent)", filter: "blur(100px)" }}
      />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="mx-auto flex max-w-screen-xl flex-col justify-between gap-12 lg:flex-row lg:gap-24">
          <FadeIn className="mx-auto flex max-w-sm flex-col justify-between gap-10 pt-4">
            <div className="text-center lg:text-left">
              <h1 className="mb-4 text-3xl sm:text-4xl font-bold tracking-tight lg:text-5xl bg-gradient-to-br from-white to-white/55 bg-clip-text text-transparent">
                Let's build together.
              </h1>
              <p className="text-lg text-white/40 leading-relaxed">
                Have a project in mind? Message us on WhatsApp for the fastest reply — or fill in the form and we'll get back within 2 hours.
              </p>
            </div>

            <div className="mx-auto w-fit lg:mx-0">
              <h3 className="mb-6 text-center text-xl font-semibold lg:text-left text-white">Contact Details</h3>
              <ul className="ml-0 space-y-4 list-none text-white/45">
                {details.map((d, i) => (
                  <motion.li
                    key={d.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.6, ease }}
                    className="flex items-center gap-3 min-w-0"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 border border-white/10 shadow-inner">
                      <span className="font-bold text-white text-sm">{d.label}</span>
                    </div>
                    <a href={d.href} target={d.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="hover:text-white transition-colors break-all text-sm">
                      {d.text}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="mx-auto flex max-w-screen-md w-full">
            <motion.form
              onSubmit={handleSubmit}
              className="w-full flex flex-col gap-6 rounded-2xl sm:rounded-3xl border border-white/10 p-5 sm:p-8 lg:p-12 bg-white/[0.032] backdrop-blur-2xl shadow-2xl"
              whileHover={{ borderColor: "rgba(255,255,255,0.14)", boxShadow: "0 0 60px rgba(255,255,255,0.03), 0 25px 60px rgba(0,0,0,0.4)" }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="grid w-full items-center gap-2">
                  <label htmlFor="firstName" className="text-sm text-white/60 ml-1 font-medium">First Name</label>
                  <input type="text" id="firstName" name="firstName" placeholder="John" required className={inputClass} data-testid="input-firstname" />
                </div>
                <div className="grid w-full items-center gap-2">
                  <label htmlFor="lastName" className="text-sm text-white/60 ml-1 font-medium">Last Name</label>
                  <input type="text" id="lastName" name="lastName" placeholder="Doe" className={inputClass} data-testid="input-lastname" />
                </div>
              </div>

              <div className="grid w-full items-center gap-2">
                <label htmlFor="email" className="text-sm text-white/60 ml-1 font-medium">Email</label>
                <input type="email" id="email" name="email" placeholder="john@example.com" required className={inputClass} data-testid="input-email" />
              </div>

              <div className="grid w-full items-center gap-2">
                <label htmlFor="subject" className="text-sm text-white/60 ml-1 font-medium">Subject</label>
                <input type="text" id="subject" name="subject" placeholder="How can we help?" className={inputClass} data-testid="input-subject" />
              </div>

              <div className="grid w-full gap-2">
                <label htmlFor="message" className="text-sm text-white/60 ml-1 font-medium">Message</label>
                <textarea
                  id="message" name="message" placeholder="Tell us a little more about your inquiry..." required rows={5}
                  className="w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-white/25 focus:border-white/25 transition-all duration-300 text-sm resize-y hover:border-white/16"
                  data-testid="textarea-message"
                />
              </div>

              {state === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70 text-center"
                >
                  ✓ Message sent! We'll reply within 2 hours.
                </motion.p>
              )}
              {state === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400 text-center"
                >
                  Something went wrong. Please try WhatsApp instead.
                </motion.p>
              )}

              <motion.button
                type="submit"
                disabled={state === "sending" || state === "success"}
                className="mt-2 h-12 w-full text-sm font-semibold bg-white text-black rounded-xl disabled:opacity-60 disabled:cursor-not-allowed relative overflow-hidden"
                whileHover={{ scale: 1.015, boxShadow: "0 0 30px rgba(255,255,255,0.2)" }}
                whileTap={{ scale: 0.99 }}
                data-testid="button-submit-contact"
              >
                <span className="relative z-10">
                  {state === "sending" ? "Sending..." : state === "success" ? "Sent!" : "Send Message"}
                </span>
              </motion.button>
            </motion.form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
