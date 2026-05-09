"use client";

import { motion } from "framer-motion";

export default function LibraryIllustration() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative w-full h-full flex items-center justify-center"
    >
      <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-w-[500px]">
        {/* Background Decorative Elements */}
        <circle cx="400" cy="300" r="250" fill="url(#grad1)" fillOpacity="0.05" />
        
        {/* Floating Abstract Shapes */}
        <motion.circle 
          cx="600" cy="150" r="80" fill="#D32F2F" fillOpacity="0.05" 
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.rect
          x="100" y="100" width="40" height="40" rx="10" fill="#D32F2F" fillOpacity="0.1"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />

        {/* The Reader Figure (Stylized) */}
        <motion.g
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {/* Stylized Body */}
          <path d="M350 450C350 400 380 370 400 370C420 370 450 400 450 450H350Z" fill="#D32F2F" />
          <circle cx="400" cy="340" r="25" fill="#D32F2F" />
          {/* Book in hands */}
          <motion.path 
            d="M380 390L400 400L420 390V420L400 430L380 420V390Z" 
            fill="white" 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.g>

        {/* Floating Knowledge Nodes */}
        {[
          { cx: 300, cy: 300, r: 15, delay: 0 },
          { cx: 500, cy: 300, r: 20, delay: 0.2 },
          { cx: 400, cy: 250, r: 12, delay: 0.4 },
          { cx: 350, cy: 200, r: 18, delay: 0.6 },
          { cx: 450, cy: 200, r: 15, delay: 0.8 },
        ].map((node, i) => (
          <motion.g key={i}>
            <motion.line
              x1="400" y1="340" x2={node.cx} y2={node.cy}
              stroke="#D32F2F" strokeWidth="1" strokeOpacity="0.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: node.delay }}
            />
            <motion.circle
              cx={node.cx} cy={node.cy} r={node.r}
              fill="white" stroke="#D32F2F" strokeWidth="2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: node.delay + 0.5 }}
            />
          </motion.g>
        ))}

        {/* Gradients */}
        <defs>
          <linearGradient id="grad1" x1="400" y1="50" x2="400" y2="550" gradientUnits="userSpaceOnUse">
            <stop stopColor="#D32F2F" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] -z-10"></div>
    </motion.div>
  );
}
