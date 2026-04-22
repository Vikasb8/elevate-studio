import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BootScreen = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let start = null;
    const duration = 2200; // 2.2 seconds to count to 100

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      const currentPercent = Math.min(Math.floor((progress / duration) * 100), 100);
      setPercent(currentPercent);

      if (progress < duration) {
        window.requestAnimationFrame(step);
      } else {
        // When 100 is reached, hold briefly, then trigger the curtain rise
        setTimeout(() => setExiting(true), 400);
        setTimeout(() => onComplete(), 1400); // 1.4s waits for the exit animation to finish
      }
    };

    window.requestAnimationFrame(step);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
          exit={{ y: "-100vh" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} // Premium smooth robust ease out
        >
          {/* Giant Background Number */}
          <motion.div
            className="text-[140px] sm:text-[200px] md:text-[300px] font-black text-white/[0.03] tracking-tighter leading-none absolute select-none pointer-events-none"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            {percent}%
          </motion.div>

          <div className="relative z-10 flex flex-col items-center justify-center h-full w-full">
            {/* Logo Wrapper */}
            <div className="overflow-hidden mb-3">
              <motion.h1
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white flex gap-2"
              >
                Elevate <span className="gradient-text">Studio</span>
              </motion.h1>
            </div>

            {/* Subtext */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="text-white/40 text-[10px] sm:text-[12px] tracking-[5px] uppercase font-mono"
            >
              Creative Digital Agency
            </motion.div>

            {/* Glowing Progress Line */}
            <div className="mt-16 w-[180px] sm:w-[280px] h-[1px] bg-white/10 relative overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 h-full bg-blue-500 shadow-[0_0_15px_#3b82f6]"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BootScreen;
