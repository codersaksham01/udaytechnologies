import React from "react";
import { motion } from "framer-motion";

const stats = [
  { value: "50+", label: "Brands Transformed", suffix: "Businesses elevated to their digital potential" },
  { value: "24/7", label: "Dedicated Support", suffix: "Always online, always ready to assist" },
  { value: "3+", label: "Years Experience", suffix: "Mastering the art of digital growth" },
  { value: "AI", label: "First Approach", suffix: "Leveraging cutting-edge automations" },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-64 bg-primary/10 blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Why <span className="text-gradient">Choose Us?</span>
            </h2>
            <div className="h-1 w-20 bg-secondary mb-8 rounded-full" />
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              In a crowded digital landscape, execution is everything. We don't just deliver services; we partner with you to engineer success. Our strategies are rooted in data, accelerated by AI, and brought to life through breathtaking design.
            </p>
            <ul className="space-y-4">
              {[
                "Custom-tailored solutions for your specific niche",
                "Transparent communication with zero technical jargon",
                "Relentless focus on measurable ROI and conversions",
                "Continuous optimization and post-launch support"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-foreground font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel p-8 rounded-3xl border border-white/5 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <div className="text-5xl font-black text-white mb-2 tracking-tight group-hover:scale-105 transition-transform origin-left">
                    {stat.value}
                  </div>
                  <div className="text-lg font-bold text-secondary mb-2">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.suffix}</div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
