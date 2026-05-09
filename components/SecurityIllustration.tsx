"use client";

import { motion } from "framer-motion";

export default function SecurityIllustration() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative w-full h-full flex items-center justify-center"
    >
      <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-w-[500px]">
        {/* Background Grid Lines (Subtle) */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D32F2F" strokeWidth="0.5" strokeOpacity="0.1"/>
          </pattern>
        </defs>
        <rect width="800" height="600" fill="url(#grid)" />

        {/* Central Shield/Gateway */}
        <motion.g
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, type: "spring" }}
        >
          {/* Main Shield Shape */}
          <path 
            d="M400 150L550 200V350C550 450 400 500 400 500C400 500 250 450 250 350V200L400 150Z" 
            fill="white" 
            stroke="#D32F2F" 
            strokeWidth="4" 
          />
          
          {/* Glowing Aura */}
          <motion.path 
            d="M400 170L530 215V345C530 430 400 475 400 475C400 475 270 430 270 345V215L400 170Z" 
            fill="#D32F2F" 
            fillOpacity="0.05"
            animate={{ fillOpacity: [0.05, 0.1, 0.05] }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          {/* Lock Icon */}
          <motion.g
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="360" y="300" width="80" height="60" rx="10" fill="#D32F2F" />
            <path d="M375 300V270C375 256.193 386.193 245 400 245C413.807 245 425 256.193 425 270V300" stroke="#D32F2F" strokeWidth="8" strokeLinecap="round" />
            <circle cx="400" cy="330" r="8" fill="white" />
          </motion.g>
        </motion.g>

        {/* Data Stream Lines */}
        {[
          { d: "M100 300 H200", delay: 0 },
          { d: "M600 300 H700", delay: 0.2 },
          { d: "M400 50 V100", delay: 0.4 },
          { d: "M400 550 V580", delay: 0.6 },
        ].map((line, i) => (
          <motion.path
            key={i}
            d={line.d}
            stroke="#D32F2F"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: line.delay }}
          />
        ))}

        {/* Pulsing Nodes */}
        <motion.circle 
          cx="400" cy="150" r="10" fill="#D32F2F"
          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </svg>
    </motion.div>
  );
}
