import { motion } from "framer-motion";

interface Props {
  label?: string;
}

export default function SectionDivider({ label }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="relative flex items-center justify-center py-0"
      aria-hidden
    >
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.07) 30%, rgba(255,255,255,0.07) 70%, transparent 100%)" }} />
      {label && (
        <span
          className="relative z-10 px-4 text-[10px] font-bold uppercase tracking-[0.3em]"
          style={{ background: "var(--background, #030303)", color: "rgba(255,255,255,0.18)" }}
        >
          {label}
        </span>
      )}
    </motion.div>
  );
}
