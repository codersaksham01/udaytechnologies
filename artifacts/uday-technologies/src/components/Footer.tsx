import { motion } from "framer-motion";
import { SiInstagram, SiWhatsapp } from "react-icons/si";
import { FaLinkedinIn, FaYoutube } from "react-icons/fa";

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

const navGroups = [
  {
    label: "Services",
    links: [
      { title: "Website Development", href: "#services" },
      { title: "Mobile App Dev", href: "#services" },
      { title: "Shopify & E-Commerce", href: "#services" },
      { title: "AI & Automation", href: "#services" },
    ],
  },
  {
    label: "Company",
    links: [
      { title: "About Founder", href: "#founder" },
      { title: "Pricing", href: "#pricing" },
      { title: "Process", href: "#process" },
      { title: "Client Reviews", href: "#stories" },
    ],
  },
  {
    label: "Contact",
    links: [
      { title: "Free Consultation", href: "https://wa.me/918962890425?text=Hi%20Saksham!%20I%20want%20a%20free%20consultation." },
      { title: "+91 89628 90425", href: "tel:+918962890425" },
      { title: "info.udaytechnologies@gmail.com", href: "mailto:info.udaytechnologies@gmail.com" },
      { title: "udaytechnologies.store", href: "https://udaytechnologies.store" },
    ],
  },
  {
    label: "Follow Us",
    links: [
      { title: "WhatsApp", href: "https://wa.me/918962890425", Icon: SiWhatsapp },
      { title: "Instagram", href: "https://www.instagram.com/thesakshxmsingh", Icon: SiInstagram },
      { title: "LinkedIn", href: "https://www.linkedin.com/in/saksham-singh-ba591638a", Icon: FaLinkedinIn },
      { title: "YouTube", href: "#", Icon: FaYoutube },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative w-full max-w-6xl mx-auto flex flex-col items-center justify-center rounded-t-[2rem] md:rounded-t-[3rem] border-t border-white/10 bg-[radial-gradient(35%_128px_at_50%_0%,rgba(255,255,255,0.08),transparent)] px-5 sm:px-6 py-10 lg:py-16">
      <div className="bg-white/20 absolute top-0 right-1/2 left-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur" />

      <div className="grid w-full gap-8 xl:grid-cols-3 xl:gap-8">
        <FadeIn delay={0.1} className="space-y-4">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Uday Technologies" className="h-7 w-7 object-contain" />
            <span className="text-xl font-bold tracking-tight text-white">Uday</span>
            <span className="text-xl font-bold tracking-tight text-white/50">Technologies</span>
          </div>
          <p className="text-white/35 text-sm max-w-xs leading-relaxed">
            Premium websites, apps & software — fast, honest, founder-led. Starting from ₹7,000.
          </p>
          <p className="text-white/20 text-xs">
            © {new Date().getFullYear()} Uday Technologies. All rights reserved.
          </p>
        </FadeIn>

        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 xl:col-span-2 xl:mt-0">
          {navGroups.map((group, gi) => (
            <FadeIn key={group.label} delay={0.1 + gi * 0.1}>
              <div className="mb-10 md:mb-0">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">{group.label}</h3>
                <ul className="text-white/50 mt-4 space-y-2.5 text-sm">
                  {group.links.map((link) => (
                    <li key={link.title} className="min-w-0">
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                        className="hover:text-white inline-flex items-center gap-1.5 transition-colors duration-200 break-all text-xs sm:text-sm"
                        data-testid={`link-footer-${link.title.toLowerCase().replace(/\s/g, "-")}`}
                      >
                        {"Icon" in link && link.Icon && <link.Icon className="shrink-0" size={13} />}
                        {link.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </footer>
  );
}
