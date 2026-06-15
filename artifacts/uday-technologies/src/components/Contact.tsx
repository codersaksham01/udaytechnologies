import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";

export default function Contact() {
  return (
    <>
      <section id="contact" className="py-24 relative overflow-hidden bg-card/50">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-bold mb-6"
              >
                Let's Start Your <span className="text-gradient">Digital Journey</span>
              </motion.h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Ready to transform your business? Reach out to us today. We're available 24/7 to discuss your next big project. No bots, just real humans ready to help.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Contact Info */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass-panel p-10 rounded-3xl"
              >
                <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0 text-primary">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-white mb-1">Email Us</p>
                      <a href="mailto:info.udaytechnologies@gmail.com" className="text-muted-foreground hover:text-primary transition-colors block mb-1">
                        info.udaytechnologies@gmail.com (Sales)
                      </a>
                      <a href="mailto:deploy.udatechnologies@gmail.com" className="text-muted-foreground hover:text-primary transition-colors block mb-1">
                        deploy.udatechnologies@gmail.com (Support)
                      </a>
                      <a href="mailto:sakshamsingh.gj14@gmail.com" className="text-secondary hover:text-secondary/80 transition-colors block text-sm mt-2">
                        sakshamsingh.gj14@gmail.com (Founder Direct)
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0 text-primary">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-white mb-1">Call / WhatsApp (24/7)</p>
                      <a href="tel:+918962890425" className="text-muted-foreground hover:text-primary transition-colors block">
                        +91 8962890425
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0 text-primary">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-white mb-1">Location</p>
                      <p className="text-muted-foreground">
                        Kamla Iron, Liluah, Howrah,<br />
                        West Bengal, India
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Direct WhatsApp CTA Card */}
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-[#128C7E]/20 to-[#075E54]/40 border border-[#25D366]/30 p-10 rounded-3xl flex flex-col items-center justify-center text-center relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                <SiWhatsapp className="text-[#25D366] text-7xl mb-6 relative z-10" />
                <h3 className="text-3xl font-bold mb-4 relative z-10 text-white">Fastest Response</h3>
                <p className="text-white/80 mb-8 relative z-10">Skip the forms. Message us directly on WhatsApp and let's discuss your requirements instantly.</p>
                <a 
                  href="https://wa.me/918962890425"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 px-8 rounded-full flex items-center gap-3 transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(37,211,102,0.4)] relative z-10"
                >
                  Message on WhatsApp <ArrowRight size={20} />
                </a>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-background py-12 relative z-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Uday Technologies" className="h-8 w-auto grayscale brightness-200" />
              <span className="font-bold text-lg tracking-tight">UDAY TECH</span>
            </div>
            
            <div className="flex gap-6 text-sm font-medium text-muted-foreground">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#services" className="hover:text-white transition-colors">Services</a>
              <a href="#why-us" className="hover:text-white transition-colors">Why Us</a>
            </div>

            <div className="flex gap-4">
              <a href="https://www.instagram.com/thesakshxmsingh?igsh=ZzBmeTU2dzVoeWQw" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-white transition-colors">
                <SiInstagram size={20} />
              </a>
              <a href="https://www.linkedin.com/in/saksham-singh-ba591638a?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-white transition-colors">
                <FaLinkedinIn size={20} />
              </a>
            </div>
          </div>
          
          <div className="text-center text-sm text-muted-foreground pt-8 border-t border-white/5">
            © 2025 Uday Technologies. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
