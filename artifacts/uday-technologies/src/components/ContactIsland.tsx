import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SiWhatsapp } from "react-icons/si";
import { Phone, Mail, X, MessageCircle } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const contacts = [
  {
    Icon: SiWhatsapp as React.ElementType,
    label: "WhatsApp",
    sublabel: "Fastest response · <2 hrs",
    href: "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20a%20free%20consultation.",
    accent: "#25D366",
    bg: "rgba(37,211,102,0.12)",
    border: "rgba(37,211,102,0.25)",
  },
  {
    Icon: Phone,
    label: "Call us",
    sublabel: "+91 89628 90425",
    href: "tel:+918962890425",
    accent: "rgba(140,180,255,1)",
    bg: "rgba(80,130,255,0.10)",
    border: "rgba(80,130,255,0.25)",
  },
  {
    Icon: Mail,
    label: "Email",
    sublabel: "udaytechnologies@gmail.com",
    href: "mailto:udaytechnologies@gmail.com",
    accent: "rgba(255,190,80,1)",
    bg: "rgba(255,160,50,0.10)",
    border: "rgba(255,160,50,0.25)",
  },
];

export default function ContactIsland() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2.5">
      {/* Contact options — slide in/out */}
      <AnimatePresence>
        {open &&
          contacts.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, x: 16, y: 8, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 16, y: 6, scale: 0.92 }}
              transition={{ delay: i * 0.055, duration: 0.32, ease }}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl border cursor-pointer no-underline"
              style={{
                background: "rgba(8,6,18,0.92)",
                backdropFilter: "blur(24px)",
                borderColor: c.border,
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}
              whileHover={{ scale: 1.03, x: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              <div
                className="flex h-8 w-8 items-center justify-center rounded-xl shrink-0"
                style={{ background: c.bg, border: `1px solid ${c.border}` }}
              >
                <c.Icon size={15} style={{ color: c.accent }} />
              </div>
              <div>
                <div className="text-xs font-semibold text-white leading-tight">{c.label}</div>
                <div className="text-[10px] text-white/38 mt-0.5">{c.sublabel}</div>
              </div>
            </motion.a>
          ))}
      </AnimatePresence>

      {/* Toggle pill button */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2.5 h-14 rounded-full shadow-2xl border cursor-pointer"
        style={{
          background: open ? "rgba(14,10,30,0.95)" : "#25D366",
          borderColor: open ? "rgba(255,255,255,0.12)" : "transparent",
          backdropFilter: open ? "blur(24px)" : undefined,
          paddingLeft: open ? "1.1rem" : "1rem",
          paddingRight: open ? "1.1rem" : "1rem",
          boxShadow: open ? "0 8px 32px rgba(0,0,0,0.5)" : "0 4px 24px rgba(37,211,102,0.35)",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 220, damping: 18 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        aria-label={open ? "Close contact options" : "Contact us"}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div
              key="close"
              initial={{ rotate: -80, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 80, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.22 }}
              className="flex items-center gap-2"
            >
              <X size={18} color="white" />
              <span className="text-xs font-semibold text-white">Close</span>
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 80, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -80, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.22 }}
              className="flex items-center gap-2.5"
            >
              <MessageCircle size={20} color="white" />
              <span className="text-xs font-semibold text-white pr-0.5">Let's talk</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
