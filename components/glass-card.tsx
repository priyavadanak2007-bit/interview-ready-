"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  glow?: "blue" | "purple" | "cyan" | "none"
}

export function GlassCard({ 
  children, 
  className, 
  hover = true,
  glow = "none" 
}: GlassCardProps) {
  const glowStyles = {
    blue: "hover:shadow-[0_0_40px_oklch(0.65_0.22_250_/_0.2)]",
    purple: "hover:shadow-[0_0_40px_oklch(0.55_0.25_300_/_0.2)]",
    cyan: "hover:shadow-[0_0_40px_oklch(0.75_0.15_195_/_0.2)]",
    none: "",
  }

  return (
    <motion.div
      className={cn(
        "glass-panel rounded-2xl p-6",
        hover && "transition-all duration-500",
        hover && glowStyles[glow],
        className
      )}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  )
}
