import { motion, useAnimationFrame } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";

function FloatingOrb({ size, color, x, y, duration, delay }: {
  size: number; color: string; x: string; y: string; duration: number; delay: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full blur-3xl opacity-30"
      style={{ width: size, height: size, background: color, left: x, top: y }}
      animate={{ y: [0, -30, 0], x: [0, 15, 0], scale: [1, 1.1, 1] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function RotatingRing({ size, borderColor, duration, delay, tiltX, tiltY }: {
  size: number; borderColor: string; duration: number; delay: number; tiltX: number; tiltY: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full border-2 opacity-40"
      style={{
        width: size, height: size,
        borderColor,
        left: "50%", top: "50%",
        marginLeft: -size / 2, marginTop: -size / 2,
        transformStyle: "preserve-3d",
        rotateX: tiltX, rotateY: tiltY,
      }}
      animate={{ rotate: 360 }}
      transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
    />
  );
}

function Particle({ x, y, size, duration, delay }: {
  x: string; y: string; size: number; duration: number; delay: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full bg-white"
      style={{ width: size, height: size, left: x, top: y, opacity: 0 }}
      animate={{ opacity: [0, 0.8, 0], y: [0, -60, -120], scale: [0.5, 1, 0.3] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeOut" }}
    />
  );
}

function CentralOrb() {
  const [rotate, setRotate] = useState(0);
  useAnimationFrame((t) => setRotate(t * 0.03));

  return (
    <div className="relative" style={{ width: 320, height: 320, perspective: "800px" }}>
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle at 35% 35%, #4FC3F7, #0288D1 40%, #01579B 70%, #003366 100%)",
          boxShadow: "0 0 80px 20px rgba(2, 136, 209, 0.5), inset 0 0 60px rgba(255,255,255,0.1)",
          rotateX: Math.sin(rotate * 0.7) * 15,
          rotateY: rotate % 360,
        }}
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.35) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: "30%", height: "20%", top: "18%", left: "20%",
            background: "rgba(255,255,255,0.25)",
            filter: "blur(8px)",
            borderRadius: "50%",
            transform: "rotate(-30deg)",
          }}
        />
      </motion.div>

      <RotatingRing size={360} borderColor="#FF8F00" duration={8} delay={0} tiltX={70} tiltY={0} />
      <RotatingRing size={420} borderColor="#0288D1" duration={12} delay={-3} tiltX={40} tiltY={30} />
      <RotatingRing size={480} borderColor="#FF6F00" duration={18} delay={-6} tiltX={70} tiltY={60} />

      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-white"
          style={{
            left: "50%", top: "50%",
            boxShadow: "0 0 6px 2px rgba(255,255,255,0.8)",
          }}
          animate={{
            x: Math.cos((i / 12) * Math.PI * 2) * 180,
            y: Math.sin((i / 12) * Math.PI * 2) * 180,
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            x: { duration: 8, repeat: Infinity, ease: "linear", delay: -(i / 12) * 8 },
            y: { duration: 8, repeat: Infinity, ease: "linear", delay: -(i / 12) * 8 },
            opacity: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: -(i / 12) * 2 },
          }}
        />
      ))}
    </div>
  );
}

const particles = Array.from({ length: 40 }, (_, i) => ({
  x: `${Math.random() * 100}%`,
  y: `${Math.random() * 100}%`,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 4 + 3,
  delay: Math.random() * 5,
}));

export default function Hero() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToServices = () => {
    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0" style={{ background: "radial-gradient(ellipse at 50% 50%, #001a3a 0%, #000814 100%)" }}>
        <FloatingOrb size={600} color="radial-gradient(circle, #0288D1, transparent)" x="-10%" y="-20%" duration={8} delay={0} />
        <FloatingOrb size={500} color="radial-gradient(circle, #FF6F00, transparent)" x="60%" y="40%" duration={10} delay={-3} />
        <FloatingOrb size={400} color="radial-gradient(circle, #01579B, transparent)" x="20%" y="60%" duration={12} delay={-6} />

        {particles.map((p, i) => (
          <Particle key={i} x={p.x} y={p.y} size={p.size} duration={p.duration} delay={p.delay} />
        ))}

        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(2,136,209,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(2,136,209,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-background/30 to-background pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col lg:flex-row items-center gap-16 min-h-screen py-32">
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium mb-8"
            style={{ background: "rgba(2,136,209,0.15)", border: "1px solid rgba(2,136,209,0.4)", color: "#4FC3F7" }}
          >
            <span className="flex h-2 w-2 rounded-full mr-2 animate-pulse" style={{ background: "#FF8F00" }}></span>
            Digital Transformation Agency — Howrah, West Bengal
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-7xl font-black tracking-tighter mb-6"
            style={{ lineHeight: 1.05 }}
          >
            Rise Above
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #FF8F00 0%, #FF6F00 30%, #0288D1 60%, #4FC3F7 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              the Digital
            </span>
            <br />
            Horizon
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl max-w-xl mb-10"
            style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.7 }}
          >
            We build digital ecosystems that grow with your brand. From immersive web experiences to AI-powered automations, we turn possibilities into reality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <Button
              size="lg"
              onClick={scrollToServices}
              data-testid="button-explore-services"
              className="h-14 px-8 text-base font-semibold rounded-full text-white"
              style={{ background: "linear-gradient(135deg, #0288D1, #01579B)", boxShadow: "0 0 40px rgba(2,136,209,0.4)" }}
            >
              Explore Services
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToContact}
              data-testid="button-lets-talk"
              className="h-14 px-8 text-base font-semibold rounded-full"
              style={{ borderColor: "rgba(255,255,255,0.2)", color: "white", background: "rgba(255,255,255,0.05)" }}
            >
              Let's Talk
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex items-center gap-8 mt-14 justify-center lg:justify-start"
          >
            {[["50+", "Brands Transformed"], ["24/7", "Support"], ["100%", "Satisfaction"]].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-black" style={{ color: "#FF8F00" }}>{num}</div>
                <div className="text-xs font-medium mt-1" style={{ color: "rgba(255,255,255,0.5)" }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="flex-shrink-0 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <CentralOrb />
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-xs font-medium tracking-widest" style={{ color: "rgba(255,255,255,0.4)" }}>SCROLL</span>
        <motion.div
          className="w-px h-12"
          style={{ background: "linear-gradient(to bottom, rgba(2,136,209,0.8), transparent)" }}
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
