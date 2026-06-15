import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Globe, Code2, Megaphone, PenTool, ShoppingBag, Bot, Smartphone, Store } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Complete Website Development Package",
    icon: <Globe size={32} />,
    description: "End-to-end website development with custom design, responsive layouts, SEO optimization, and performance tuning. Includes free domain for 1 year, SSL certificate, hosting setup, and post-launch support. Your brand, perfectly built.",
    price: "₹7,000",
    buttonText: "Get Started",
    whatsappText: "Hi, I'm interested in the Complete Website Development Package"
  },
  {
    title: "Custom Website Design",
    icon: <Code2 size={32} />,
    description: "Bespoke UI/UX design crafted to reflect your brand personality. Pixel-perfect Figma to code implementation, mobile-first approach, and conversion-optimized layouts.",
    price: "Custom",
    buttonText: "WhatsApp Us",
    whatsappText: "Hi, I'm interested in Custom Website Design"
  },
  {
    title: "Meta Ads (Facebook & Instagram)",
    icon: <Megaphone size={32} />,
    description: "Data-driven Meta advertising campaigns that deliver measurable ROI. From audience research and creative strategy to A/B testing and performance optimization — we make every rupee count.",
    price: "Starting from ₹5,000",
    buttonText: "Discuss Pricing on WhatsApp",
    whatsappText: "Hi, I want to discuss Meta Ads pricing"
  },
  {
    title: "Logo Designing",
    icon: <PenTool size={32} />,
    description: "Memorable, scalable logos that capture your brand essence. Includes multiple concepts, revisions, and final files in all formats (PNG, SVG, PDF). Your identity, crafted to last.",
    price: "Starting ₹199",
    buttonText: "Design My Logo",
    whatsappText: "Hi, I need a Logo Design"
  },
  {
    title: "Shopify Store Management",
    icon: <ShoppingBag size={32} />,
    description: "Complete Shopify store setup and ongoing management — product listings, inventory, theme customization, app integrations, and performance reporting.",
    price: "₹2,999/month onwards",
    buttonText: "Manage My Store",
    whatsappText: "Hi, I need help with Shopify Store Management"
  },
  {
    title: "AI Automations & Workflows",
    icon: <Bot size={32} />,
    description: "Custom AI-powered automation solutions that eliminate repetitive tasks and supercharge your operations. From chatbots to workflow orchestration, we tune AI to work exactly the way your business needs.",
    price: "₹12,999 onwards",
    buttonText: "Automate My Business",
    whatsappText: "Hi, I want to learn about AI Automations"
  },
  {
    title: "Mobile App Development",
    icon: <Smartphone size={32} />,
    description: "Native and cross-platform mobile apps built for performance, scalability, and beautiful UX. iOS & Android development with ongoing support and App Store/Play Store deployment.",
    price: "₹25,000 onwards",
    buttonText: "Build My App",
    whatsappText: "Hi, I'm looking for Mobile App Development"
  },
  {
    title: "Complete Offline to Online Business Transformation",
    icon: <Store size={32} />,
    description: "Your full digital debut — from strategy and branding to website, social media setup, Google Business listing, and digital marketing launch. Transform your brick-and-mortar presence into a thriving online business.",
    price: "₹10,000 onwards",
    buttonText: "Transform My Business",
    whatsappText: "Hi, I'm ready for the Offline to Online Business Transformation"
  }
];

function TiltCard({ service, index }: { service: any; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateXValue = ((y - centerY) / centerY) * -10;
    const rotateYValue = ((x - centerX) / centerX) * 10;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const handleCTA = () => {
    window.open(`https://wa.me/918962890425?text=${encodeURIComponent(service.whatsappText)}`, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="perspective-1000 h-full"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX, rotateY }}
        transition={{ type: "spring", stiffness: 300, damping: 30, mass: 15 }}
        style={{ transformStyle: "preserve-3d" }}
        className="h-full glass-panel rounded-3xl p-8 flex flex-col relative group border border-white/5 hover:border-primary/50 transition-colors"
      >
        <div 
          className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
          style={{ transform: "translateZ(-1px)" }}
        />
        
        <div 
          className="w-14 h-14 rounded-2xl bg-primary/20 text-primary flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(2,136,209,0.3)] group-hover:scale-110 transition-transform duration-300"
          style={{ transform: "translateZ(30px)" }}
        >
          {service.icon}
        </div>
        
        <h3 
          className="text-2xl font-bold mb-4 text-foreground"
          style={{ transform: "translateZ(40px)" }}
        >
          {service.title}
        </h3>
        
        <p 
          className="text-muted-foreground mb-8 flex-grow leading-relaxed"
          style={{ transform: "translateZ(20px)" }}
        >
          {service.description}
        </p>
        
        <div 
          className="mt-auto pt-6 border-t border-white/10"
          style={{ transform: "translateZ(30px)" }}
        >
          <div className="flex flex-col gap-4">
            <div className="text-xl font-bold text-secondary">{service.price}</div>
            <Button 
              onClick={handleCTA}
              className="w-full bg-white/10 hover:bg-primary text-white border-0 transition-colors group-hover:shadow-[0_0_20px_rgba(2,136,209,0.4)]"
            >
              {service.buttonText}
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Our <span className="text-gradient">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Comprehensive digital solutions designed to elevate your brand, streamline your operations, and drive explosive growth.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <TiltCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
