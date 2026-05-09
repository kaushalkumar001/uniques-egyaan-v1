"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-background"
        >
          <div className="relative flex flex-col items-center">
            {/* Animated Logo Mark */}
            <div className="relative w-24 h-24 mb-8">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ 
                  duration: 1,
                  ease: [0.76, 0, 0.24, 1]
                }}
                className="absolute inset-0 border-4 border-primary rounded-2xl"
              />
              <motion.div
                initial={{ scale: 0, rotate: 180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ 
                  duration: 1,
                  delay: 0.2,
                  ease: [0.76, 0, 0.24, 1]
                }}
                className="absolute inset-0 border-4 border-primary/20 rounded-2xl rotate-45"
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_rgba(211,47,47,0.5)]" />
              </motion.div>
            </div>

            {/* Brand Text */}
            <div className="overflow-hidden h-12 flex items-center">
              <motion.h2
                initial={{ y: 50 }}
                animate={{ y: 0 }}
                transition={{ 
                  duration: 0.8,
                  delay: 0.5,
                  ease: [0.76, 0, 0.24, 1]
                }}
                className="text-2xl font-black tracking-tighter uppercase"
              >
                Unique <span className="text-primary">e-Gyan</span>
              </motion.h2>
            </div>

            {/* Progress Bar */}
            <div className="w-48 h-[2px] bg-muted mt-6 relative overflow-hidden rounded-full">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ 
                  duration: 2,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 bg-primary shadow-[0_0_10px_rgba(211,47,47,0.5)]"
              />
            </div>

            {/* Registry Status */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-4 text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]"
            >
              Initializing Archive Node...
            </motion.p>
          </div>

          {/* Background Detail */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-grid" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
