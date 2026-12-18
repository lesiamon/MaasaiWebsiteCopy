import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// Maasai beadwork-inspired geometric SVG pattern
function BeadPattern() {
  const colors = ["#dc2626", "#ea580c", "#d97706", "#16a34a", "#1d4ed8", "#ffffff", "#fbbf24"];
  const rings = [
    { r: 110, count: 24, color: colors[0] },
    { r: 90,  count: 20, color: colors[6] },
    { r: 70,  count: 16, color: colors[1] },
    { r: 52,  count: 12, color: colors[4] },
    { r: 36,  count: 8,  color: colors[2] },
    { r: 20,  count: 6,  color: colors[3] },
  ];

  return (
    <svg viewBox="-130 -130 260 260" className="w-64 h-64">
      {rings.map((ring, ri) =>
        Array.from({ length: ring.count }).map((_, i) => {
          const angle = (i / ring.count) * Math.PI * 2;
          const x = Math.cos(angle) * ring.r;
          const y = Math.sin(angle) * ring.r;
          return (
            <motion.circle
              key={`${ri}-${i}`}
              cx={x} cy={y} r={5.5}
              fill={ring.color}
              stroke="rgba(0,0,0,0.3)"
              strokeWidth={0.5}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: ri * 0.1 + i * 0.015,
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
            />
          );
        })
      )}
      {/* Centre bead */}
      <motion.circle cx={0} cy={0} r={10} fill="#dc2626" stroke="#fff" strokeWidth={2}
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8, type: "spring" }} />
    </svg>
  );
}

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + Math.random() * 12;
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => {
        setVisible(false);
        setTimeout(onDone, 600);
      }, 400);
    }
  }, [progress]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-gradient-to-br from-red-950 via-red-900 to-orange-950 flex flex-col items-center justify-center"
        >
          {/* Beadwork spinner */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="mb-8"
          >
            <BeadPattern />
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl text-white mb-2 tracking-wide"
          >
            The Maasai People
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-orange-300 text-lg mb-10 tracking-widest uppercase text-sm"
          >
            Guardians of East African Heritage
          </motion.p>

          {/* Progress bar */}
          <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 rounded-full"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
          <p className="text-white/40 text-xs mt-3 tracking-widest">
            {progress >= 100 ? "Welcome" : "Loading..."}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
