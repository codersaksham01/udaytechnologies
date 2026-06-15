import { motion } from "framer-motion";
import { Globe, Smartphone, ShoppingBag, Palette, Megaphone, Bot } from "lucide-react";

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

const WA = "https://wa.me/918962890425?text=Hi%2C%20I'm%20interested%20in%20your%20services.";

const services = [
  {
    icon: Globe,
    title: "Website Design & Development",
    desc: "Custom React websites — mobile-first, SEO-optimised, built to convert. Includes free domain for 1 year and post-launch support.",
    price: "from ₹7,000",
    wa: "https://wa.me/918962890425?text=Hi%2C%20I%20need%20a%20website%20developed.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "High-performance iOS and Android apps. End-to-end development including App Store and Play Store deployment.",
    price: "from ₹25,000",
    wa: "https://wa.me/918962890425?text=Hi%2C%20I%20need%20a%20mobile%20app%20built.",
  },
  {
    icon: ShoppingBag,
    title: "Shopify Store Management",
    desc: "Complete Shopify setup and ongoing management — products, inventory, theme customisation, integrations, and performance reporting.",
    price: "from ₹2,999/mo",
    wa: "https://wa.me/918962890425?text=Hi%2C%20I%20need%20help%20with%20Shopify.",
  },
  {
    icon: Palette,
    title: "Logo & Brand Design",
    desc: "Memorable, scalable logos that capture your brand essence. Multiple concepts, revisions, final files in PNG, SVG, and PDF.",
    price: "from ₹199",
    wa: "https://wa.me/918962890425?text=Hi%2C%20I%20need%20a%20logo%20designed.",
  },
  {
    icon: Megaphone,
    title: "Meta Ads & Digital Marketing",
    desc: "Data-driven Facebook and Instagram campaigns that deliver measurable ROI. Audience research, creative strategy, and A/B testing.",
    price: "from ₹5,000",
    wa: "https://wa.me/918962890425?text=Hi%2C%20I%20want%20to%20discuss%20Meta%20Ads.",
  },
  {
    icon: Bot,
    title: "AI Automations & Workflows",
    desc: "Custom AI-powered automation — GPT chatbots, WhatsApp/Instagram bots, CRM integration, and workflow orchestration for your business.",
    price: "from ₹12,999",
    wa: "https://wa.me/918962890425?text=Hi%2C%20I%20need%20AI%20automation%20help.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-14 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <FadeIn className="flex flex-col items-center text-center max-w-[540px] mx-auto mb-14">
          <div className="border border-white/15 py-1 px-4 rounded-lg text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-5">
            Services
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold tracking-tighter">
            Everything your brand needs online.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/45 leading-relaxed">
            From a first website to complex AI workflows — we build it, you own it.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <FadeIn key={s.title} delay={0.05 * i}>
                <div className="surface p-6 sm:p-8 flex flex-col h-full hover:border-white/15 transition-colors duration-300" data-testid={`card-service-${i}`}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 mb-5">
                    <Icon size={18} className="text-white/70" />
                  </div>
                  <h3 className="font-semibold text-white tracking-tight mb-2">{s.title}</h3>
                  <p className="text-sm text-white/45 leading-relaxed flex-1">{s.desc}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xs font-bold text-white/30 uppercase tracking-[0.15em]">{s.price}</span>
                    <a
                      href={s.wa}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-white hover:text-white/70 transition-colors border border-white/15 rounded-full px-4 py-1.5 hover:bg-white/5"
                      data-testid={`link-service-wa-${i}`}
                    >
                      Get a quote
                    </a>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.3} className="mt-10 text-center">
          <p className="text-sm text-white/40">
            Need something custom?{" "}
            <a href={WA} target="_blank" rel="noreferrer" className="font-semibold text-white hover:underline">
              Message Saksham
            </a>.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
