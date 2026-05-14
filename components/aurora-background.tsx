"use client"

import { motion } from "framer-motion"

export function AuroraBackground({ children }: { children?: React.ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      {/* Base gradient layer */}
      <div className="aurora-bg absolute inset-0" />
      
      {/* Animated orbs */}
      <motion.div
        className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full opacity-30 blur-[100px]"
        style={{
          background: "radial-gradient(circle, oklch(0.65 0.22 250) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute -right-40 top-1/4 h-[600px] w-[600px] rounded-full opacity-25 blur-[120px]"
        style={{
          background: "radial-gradient(circle, oklch(0.55 0.25 300) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, -80, 0],
          y: [0, 100, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full opacity-20 blur-[80px]"
        style={{
          background: "radial-gradient(circle, oklch(0.75 0.15 195) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, 60, 0],
          y: [0, -50, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(oklch(0.98 0 0 / 0.1) 1px, transparent 1px),
            linear-gradient(90deg, oklch(0.98 0 0 / 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "100px 100px",
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
