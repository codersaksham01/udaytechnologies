import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, X, Minus } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

type Val = "yes" | "no" | "maybe";

const rows: { feature: string; us: Val; agency: Val; freelancer: Val }[] = [
  { feature: "Direct founder access", us: "yes", agency: "no", freelancer: "maybe" },
  { feature: "Transparent, fixed pricing", us: "yes", agency: "no", freelancer: "maybe" },
  { feature: "2-week delivery timeline", us: "yes", agency: "no", freelancer: "maybe" },
  { feature: "Full code & domain ownership", us: "yes", agency: "no", freelancer: "yes" },
  { feature: "AI & automation built-in", us: "yes", agency: "maybe", freelancer: "no" },
  { feature: "Post-launch support included", us: "yes", agency: "no", freelancer: "no" },
  { feature: "Startup-friendly pricing", us: "yes", agency: "no", freelancer: "maybe" },
  { feature: "Single point of contact", us: "yes", agency: "no", freelancer: "yes" },
];

function Cell({ val, highlight = false }: { val: Val; highlight?: boolean }) {
  if (val === "yes") {
    return (
      <div className="flex justify-center">
        <div
          className="flex h-7 w-7 items-center justify-center rounded-full"
          style={{
            background: highlight ? "rgba(120,80,255,0.18)" : "rgba(255,255,255,0.05)",
            border: highlight ? "1px solid rgba(120,80,255,0.4)" : "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <Check size={13} style={{ color: highlight ? "rgba(180,140,255,1)" : "rgba(255,255,255,0.5)" }} strokeWidth={2.5} />
        </div>
      </div>
    );
  }
  if (val === "no") {
    return (
      <div className="flex justify-center">
        <div className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: "rgba(255,60,60,0.06)", border: "1px solid rgba(255,60,60,0.15)" }}>
          <X size={12} style={{ color: "rgba(255,100,100,0.6)" }} strokeWidth={2.5} />
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-center">
      <div className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: "rgba(255,180,0,0.06)", border: "1px solid rgba(255,180,0,0.15)" }}>
        <Minus size={12} style={{ color: "rgba(255,200,50,0.55)" }} strokeWidth={2.5} />
      </div>
    </div>
  );
}

export default function WhyUs() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-14 md:py-24 bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute top-0 right-1/4 w-96 h-96 rounded-full opacity-[0.04]"
          style={{ background: "radial-gradient(circle, rgba(120,80,255,1), transparent)", filter: "blur(80px)" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
          className="text-center mb-12 max-w-2xl mx-auto"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/40 mb-4">Why us</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-white">
            See how we compare.
          </h2>
          <p className="mt-4 text-white/40 text-base leading-relaxed">
            Not just cheaper — fundamentally different in how we work.
          </p>
        </motion.div>

        {/* Table card */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, ease }}
            className="rounded-2xl overflow-hidden border border-white/10"
            style={{ background: "rgba(8,6,16,0.8)" }}
          >
            {/* Table header */}
            <div className="grid grid-cols-4 border-b border-white/8">
              <div className="p-5 pr-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/25">Feature</p>
              </div>
              {/* Us — highlighted col header */}
              <div
                className="p-5 text-center relative"
                style={{
                  background: "linear-gradient(180deg, rgba(100,60,220,0.12) 0%, rgba(100,60,220,0.04) 100%)",
                  borderLeft: "1px solid rgba(120,80,255,0.2)",
                  borderRight: "1px solid rgba(120,80,255,0.2)",
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(120,80,255,0.7), transparent)" }} />
                <p className="text-[11px] font-black uppercase tracking-[0.15em]" style={{ color: "rgba(180,140,255,1)" }}>
                  Uday Tech
                </p>
              </div>
              <div className="p-5 text-center border-l border-white/8">
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/25">Big Agencies</p>
              </div>
              <div className="p-5 text-center border-l border-white/8">
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/25">Freelancers</p>
              </div>
            </div>

            {/* Rows */}
            {rows.map((row, i) => (
              <motion.div
                key={row.feature}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.05 + i * 0.055, duration: 0.5, ease }}
                className="grid grid-cols-4 border-b border-white/[0.05] last:border-b-0 group hover:bg-white/[0.015] transition-colors duration-200"
              >
                {/* Feature label */}
                <div className="p-4 pr-3 flex items-center">
                  <span className="text-sm text-white/50 group-hover:text-white/65 transition-colors leading-snug">
                    {row.feature}
                  </span>
                </div>

                {/* Uday Technologies */}
                <div
                  className="p-4 flex items-center justify-center"
                  style={{
                    background: "rgba(100,60,220,0.04)",
                    borderLeft: "1px solid rgba(120,80,255,0.15)",
                    borderRight: "1px solid rgba(120,80,255,0.15)",
                  }}
                >
                  <Cell val={row.us} highlight />
                </div>

                {/* Big agencies */}
                <div className="p-4 flex items-center justify-center border-l border-white/[0.05]">
                  <Cell val={row.agency} />
                </div>

                {/* Freelancers */}
                <div className="p-4 flex items-center justify-center border-l border-white/[0.05]">
                  <Cell val={row.freelancer} />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-5 flex items-center justify-center gap-6 text-[11px]"
          >
            <span className="flex items-center gap-1.5 text-white/30">
              <Check size={11} className="text-white/30" /> Yes
            </span>
            <span className="flex items-center gap-1.5 text-white/30">
              <Minus size={11} className="text-white/30" /> Sometimes
            </span>
            <span className="flex items-center gap-1.5 text-white/30">
              <X size={11} className="text-white/30" /> No
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
