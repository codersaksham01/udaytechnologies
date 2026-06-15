import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Empowering Brands for the <span className="text-gradient">Digital Era</span>
            </h2>
            <div className="h-1 w-20 bg-secondary mb-8 rounded-full" />
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Uday Technologies is a forward-thinking digital agency that bridges the gap between technology and business growth. Founded with a passion to empower brands digitally, we specialize in creating immersive web experiences, AI-powered solutions, and data-driven marketing strategies.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We don't just build websites — we build digital ecosystems that grow with your brand. Our approach combines cutting-edge technology with strategic business insights to deliver measurable results.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square md:aspect-video lg:aspect-square rounded-3xl overflow-hidden glass-panel p-2">
              <div className="w-full h-full rounded-2xl bg-card/50 flex items-center justify-center relative overflow-hidden">
                {/* Abstract visual representing tech/growth */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 mix-blend-overlay" />
                <div className="w-full h-full absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-40 mix-blend-luminosity" />
                
                <div className="relative z-10 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-24 h-24 mb-6 rounded-full bg-background border border-white/10 flex items-center justify-center shadow-[0_0_30px_rgba(2,136,209,0.3)]">
                    <img src="/logo.png" alt="Uday Technologies Logo" className="w-16 h-auto" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">New Beginnings</h3>
                  <p className="text-primary-foreground/80">Growth and Radiance</p>
                </div>
              </div>
            </div>
            
            {/* Floating stats card */}
            <div className="absolute -bottom-8 -left-8 glass-panel p-6 rounded-2xl shadow-2xl animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="text-4xl font-black text-secondary mb-1">100%</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Commitment to Quality</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
