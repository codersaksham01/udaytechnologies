import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: Props) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "done" | "exit">("loading");

  useEffect(() => {
    let raf: number;
    let start: number | null = null;
    const duration = 1800;

    function tick(ts: number) {
      if (!start) start = ts;
      const elapsed = ts - start;
      const raw = Math.min(elapsed / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - raw, 3);
      setProgress(Math.round(eased * 100));

      if (raw < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setPhase("done");
        setTimeout(() => {
          setPhase("exit");
          setTimeout(onComplete, 700);
        }, 350);
      }
    }

    const timer = setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, 200);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [onComplete]);

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <AnimatePresence>
      {phase !== "exit" && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
          transition={{ duration: 0.7, ease }}
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "#050505" }}
        >
          {/* Background blobs */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden>
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.04, 0.08, 0.04] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(120,80,255,0.8), transparent)",
                filter: "blur(80px)",
              }}
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.06, 0.03] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(60,120,255,0.6), transparent)",
                filter: "blur(60px)",
              }}
            />
          </div>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(12px)", scale: 0.9 }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
            transition={{ duration: 0.9, ease }}
            className="flex flex-col items-center gap-5 mb-14"
          >
            {/* UT monogram — animated glow ring */}
            <motion.div
              className="relative flex items-center justify-center"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Outer glow ring */}
              <motion.div
                className="absolute rounded-[20px]"
                animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.12, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  inset: -6,
                  background: "transparent",
                  border: "1px solid rgba(120,80,255,0.4)",
                  filter: "blur(2px)",
                }}
              />
              {/* Badge */}
              <div
                className="relative h-20 w-20 rounded-[18px] flex items-center justify-center overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, rgba(100,60,220,0.95) 0%, rgba(50,100,240,0.95) 100%)",
                  boxShadow: "0 0 40px rgba(100,60,220,0.35), inset 0 1px 0 rgba(255,255,255,0.2)",
                }}
              >
                <div
                  className="absolute inset-0 opacity-30"
                  style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 60%)" }}
                />
                <span
                  className="relative z-10 text-3xl font-black tracking-[-0.04em] text-white"
                  style={{ textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}
                >
                  UT
                </span>
              </div>
            </motion.div>

            <div className="flex items-center gap-2">
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6, ease }}
                className="text-2xl font-bold tracking-tight"
                style={{
                  background: "linear-gradient(135deg, white 30%, rgba(255,255,255,0.75) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Uday
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.6, ease }}
                className="text-2xl font-semibold tracking-tight text-white/35"
              >
                Technologies
              </motion.span>
            </div>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 160 }}
            transition={{ delay: 0.4, duration: 0.5, ease }}
            className="relative"
          >
            <div className="w-40 h-px rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
              <motion.div
                className="h-full rounded-full"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, rgba(120,80,255,0.8), white)",
                  transition: "width 0.05s linear",
                  boxShadow: "0 0 8px rgba(255,255,255,0.4)",
                }}
              />
            </div>
            <motion.p
              className="mt-3 text-center text-[10px] tracking-[0.28em] uppercase"
              style={{ color: "rgba(255,255,255,0.25)" }}
            >
              {phase === "done" ? "Welcome" : `${progress}%`}
            </motion.p>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="absolute bottom-10 text-xs tracking-[0.2em] uppercase"
            style={{ color: "rgba(255,255,255,0.15)" }}
          >
            Build digital experiences that convert.
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
