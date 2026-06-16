import { motion } from "framer-motion";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiTypescript,
  SiPostgresql, SiMongodb, SiWordpress, SiShopify,
  SiFlutter, SiFirebase, SiTailwindcss, SiFigma,
  SiPython, SiVercel, SiSupabase, SiGraphql,
} from "react-icons/si";

const ease = [0.16, 1, 0.3, 1] as const;

const row1 = [
  { Icon: SiReact,       label: "React",       color: "#61DAFB" },
  { Icon: SiNextdotjs,   label: "Next.js",     color: "#ffffff" },
  { Icon: SiNodedotjs,   label: "Node.js",     color: "#339933" },
  { Icon: SiTypescript,  label: "TypeScript",  color: "#3178C6" },
  { Icon: SiTailwindcss, label: "Tailwind",    color: "#06B6D4" },
  { Icon: SiVercel,      label: "Vercel",      color: "#ffffff" },
  { Icon: SiShopify,     label: "Shopify",     color: "#96BF48" },
  { Icon: SiWordpress,   label: "WordPress",   color: "#21759B" },
];

const row2 = [
  { Icon: SiFlutter,    label: "Flutter",     color: "#02569B" },
  { Icon: SiFirebase,   label: "Firebase",    color: "#FFCA28" },
  { Icon: SiPostgresql, label: "PostgreSQL",  color: "#336791" },
  { Icon: SiMongodb,    label: "MongoDB",     color: "#47A248" },
  { Icon: SiSupabase,   label: "Supabase",    color: "#3ECF8E" },
  { Icon: SiFigma,      label: "Figma",       color: "#F24E1E" },
  { Icon: SiPython,     label: "Python",      color: "#3776AB" },
  { Icon: SiGraphql,    label: "GraphQL",     color: "#E10098" },
];

function MarqueeRow({ items, reverse = false }: { items: typeof row1; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)" }}>
      <motion.div
        className="flex gap-3 w-max"
        animate={{ x: reverse ? ["0%", "50%"] : ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        style={{ willChange: "transform" }}
      >
        {doubled.map(({ Icon, label, color }, i) => (
          <div
            key={`${label}-${i}`}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-full border shrink-0"
            style={{
              background: "rgba(255,255,255,0.03)",
              borderColor: "rgba(255,255,255,0.07)",
            }}
          >
            <Icon size={15} style={{ color }} />
            <span className="text-xs font-medium text-white/45 whitespace-nowrap">{label}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section className="py-10 md:py-14 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 mb-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="text-center text-[11px] font-bold uppercase tracking-[0.28em] text-white/25"
        >
          Technologies we work with
        </motion.p>
      </div>

      <div className="flex flex-col gap-3">
        <MarqueeRow items={row1} />
        <MarqueeRow items={row2} reverse />
      </div>
    </section>
  );
}
