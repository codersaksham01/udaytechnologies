import React from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";

export default function Founder() {
  return (
    <section id="founder" className="py-24 relative overflow-hidden bg-card/30">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Meet the <span className="text-gradient">Founder</span>
          </motion.h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-3xl p-1 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="bg-background/80 backdrop-blur-xl rounded-[23px] p-8 md:p-12 relative z-10 flex flex-col md:flex-row gap-10 items-center md:items-start">
              
              {/* Avatar placeholder */}
              <div className="shrink-0 relative">
                <div className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-primary/20 relative shadow-[0_0_30px_rgba(255,143,0,0.2)]">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary opacity-80 mix-blend-overlay" />
                  <div className="w-full h-full bg-card flex items-center justify-center text-6xl font-black text-white/20">
                    SS
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-secondary text-secondary-foreground text-xs font-bold px-4 py-2 rounded-full shadow-lg transform rotate-[-10deg]">
                  Visionary
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <h3 className="text-3xl font-bold mb-1">Saksham Singh</h3>
                <p className="text-primary font-medium text-lg mb-6">Founder & Owner</p>
                
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  Dropshipping expert, Web developer, and AI Tuning & Workflow Specialist. Builds digital solutions to grow brands and optimizes AI processes for better results. Dedicated to pushing the boundaries of what's possible in the digital space.
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                  <a 
                    href="https://www.instagram.com/thesakshxmsingh?igsh=ZzBmeTU2dzVoeWQw" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-full glass-panel hover:bg-white/10 transition-colors"
                  >
                    <SiInstagram className="text-[#E1306C]" size={20} />
                    <span className="font-medium">Instagram</span>
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/saksham-singh-ba591638a?utm_source=share_via&utm_content=profile&utm_medium=member_android" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-full glass-panel hover:bg-white/10 transition-colors"
                  >
                    <FaLinkedinIn className="text-[#0A66C2]" size={20} />
                    <span className="font-medium">LinkedIn</span>
                  </a>
                  <a 
                    href="mailto:sakshamsingh.gj14@gmail.com" 
                    className="flex items-center gap-2 px-6 py-3 rounded-full glass-panel hover:bg-white/10 transition-colors"
                  >
                    <Mail className="text-secondary" size={20} />
                    <span className="font-medium">Email</span>
                  </a>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
