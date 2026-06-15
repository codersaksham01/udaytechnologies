import { motion } from "framer-motion";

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

const testimonials = [
  {
    text: "Uday Technologies completely transformed our online store. Conversions jumped 3x in the first month — delivered on time with zero drama.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=128&h=128&fit=crop&q=80",
    name: "Sunita Rao",
    role: "Co-Founder, Bloom Studio",
  },
  {
    text: "Our AWS infrastructure was a mess. They cleaned it up, cut our cloud bill by 40%, and gave us auto-scaling we didn't even ask for.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=128&h=128&fit=crop&q=80",
    name: "Rohit Sinha",
    role: "CTO, Prism Analytics",
  },
  {
    text: "The website Saksham built for us is the best investment we've made this year. We started getting leads within the first week of launch.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&q=80",
    name: "Arjun Mehta",
    role: "Founder, GreenLeaf Organics",
  },
  {
    text: "Fast, honest, and genuinely talented. They built our Shopify store from scratch and trained us on managing it. 10/10 would recommend.",
    image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=128&h=128&fit=crop&q=80",
    name: "Priya Sharma",
    role: "Owner, Kaash Boutique",
  },
  {
    text: "The AI automation they built saves us 15 hours of manual work every week. The ROI was visible within the first month.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&h=128&fit=crop&q=80",
    name: "Vikram Nair",
    role: "CEO, LogiTrack India",
  },
  {
    text: "They took our offline bakery business completely online — website, Instagram strategy, Google listing, the works. Sales doubled in 3 months.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=128&h=128&fit=crop&q=80",
    name: "Meera Patel",
    role: "Owner, Sweet Crumbs Bakery",
  },
];

function TestimonialCard({ text, image, name, role }: typeof testimonials[0]) {
  return (
    <div className="p-6 rounded-3xl border border-white/8 shadow-lg max-w-xs w-full" style={{ background: "rgba(255,255,255,0.02)" }}>
      <p className="text-sm text-white/55 leading-relaxed">{text}</p>
      <div className="flex items-center gap-2 mt-5">
        <img width={40} height={40} src={image} alt={`${name}, ${role}`} className="h-10 w-10 rounded-full object-cover" />
        <div className="flex flex-col">
          <div className="font-medium text-white tracking-tight leading-5 text-sm">{name}</div>
          <div className="leading-5 text-white/40 tracking-tight text-xs">{role}</div>
        </div>
      </div>
    </div>
  );
}

function ScrollColumn({ items, duration }: { items: typeof testimonials; duration: number }) {
  const doubled = [...items, ...items, ...items];
  return (
    <div className="flex flex-col gap-6 overflow-hidden" style={{ maxHeight: 740 }}>
      <motion.div
        animate={{ translateY: "-33.33%" }}
        transition={{ duration, repeat: Infinity, ease: "linear", repeatType: "loop" }}
        className="flex flex-col gap-6 pb-6"
      >
        {doubled.map((t, i) => (
          <TestimonialCard key={i} {...t} />
        ))}
      </motion.div>
    </div>
  );
}

export default function Testimonials() {
  const col1 = testimonials.slice(0, 2);
  const col2 = testimonials.slice(2, 4);
  const col3 = testimonials.slice(4, 6);

  return (
    <section id="stories" aria-label="Client Testimonials" className="bg-background my-12 md:my-20 relative">
      <div className="container z-10 mx-auto px-4 sm:px-6">
        <FadeIn className="flex flex-col items-center justify-center max-w-[540px] mx-auto mb-12">
          <div className="border border-white/15 py-1 px-4 rounded-lg text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-5">
            Testimonials
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold tracking-tighter text-center">
            60+ clients. Real results.
          </h2>
          <p className="text-center mt-4 text-sm sm:text-base text-white/45 px-4 leading-relaxed">
            From startups to scaling businesses across 12+ cities in India and beyond.
          </p>
        </FadeIn>

        <div
          className="flex justify-center gap-6 mt-10 overflow-hidden"
          style={{ maskImage: "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)" }}
        >
          <ScrollColumn items={col1} duration={14} />
          <div className="hidden md:block">
            <ScrollColumn items={col2} duration={18} />
          </div>
          <div className="hidden lg:block">
            <ScrollColumn items={col3} duration={16} />
          </div>
        </div>
      </div>
    </section>
  );
}
