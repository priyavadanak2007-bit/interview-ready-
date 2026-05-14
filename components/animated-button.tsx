"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedButtonProps {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "outline"
  size?: "sm" | "md" | "lg"
  className?: string
  onClick?: () => void
}

export function AnimatedButton({
  children,
  variant = "primary",
  size = "md",
  className,
  onClick,
}: AnimatedButtonProps) {
  const variants = {
    primary: "bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%] text-primary-foreground",
    secondary: "bg-muted text-foreground border border-border",
    outline: "bg-transparent text-foreground border border-primary/50 hover:border-primary",
  }

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  }

  return (
    <motion.button
      className={cn(
        "relative overflow-hidden rounded-xl font-medium transition-all duration-300",
        variants[variant],
        sizes[size],
        variant === "primary" && "animate-[gradient-shift_3s_ease_infinite]",
        className
      )}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      
      {/* Glow effect */}
      {variant === "primary" && (
        <motion.div
          className="absolute inset-0 opacity-0"
          style={{
            background: "radial-gradient(circle at center, oklch(0.65 0.22 250 / 0.4) 0%, transparent 70%)",
          }}
          whileHover={{ opacity: 1 }}
        />
      )}
    </motion.button>
  )
}
