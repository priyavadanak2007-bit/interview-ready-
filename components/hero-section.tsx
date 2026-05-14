"use client"

import { motion } from "framer-motion"
import { ArrowRight, Play, Zap, Shield, Target, TrendingUp } from "lucide-react"
import { AnimatedButton } from "./animated-button"

const stats = [
  { value: "2M+", label: "Profiles Analyzed" },
  { value: "94%", label: "Accuracy Rate" },
  { value: "< 2min", label: "Analysis Time" },
  { value: "500+", label: "Companies" },
]

const floatingCards = [
  { icon: Zap, label: "Technical Skills", value: "92%", color: "from-primary to-secondary" },
  { icon: Shield, label: "Resume Score", value: "87%", color: "from-secondary to-accent" },
  { icon: Target, label: "Interview Ready", value: "85%", color: "from-accent to-primary" },
  { icon: TrendingUp, label: "Career Match", value: "91%", color: "from-primary to-accent" },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden px-6 pt-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Content */}
          <div className="relative z-10">
            {/* Badge */}
            <motion.div
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="text-sm text-primary">AI-Powered Career Intelligence</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Know If You&apos;re{" "}
              <span className="text-gradient">Interview-Ready</span>{" "}
              Before Recruiters Do.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              AI-powered career intelligence that identifies your strengths, weaknesses, 
              and placement potential in under 2 minutes.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <a href="/assess">
                <AnimatedButton variant="primary" size="lg">
                  Analyze My Profile
                  <ArrowRight className="h-5 w-5" />
                </AnimatedButton>
              </a>
              <a href="/dashboard">
                <AnimatedButton variant="secondary" size="lg">
                  <Play className="h-5 w-5" />
                  View Demo Dashboard
                </AnimatedButton>
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className="text-2xl font-bold text-gradient sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Floating Dashboard */}
          <div className="relative hidden lg:block">
            {/* Main Dashboard Card */}
            <motion.div
              className="glass-panel glow-border relative rounded-3xl p-8"
              initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {/* Dashboard Header */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Readiness Score</h3>
                  <p className="text-sm text-muted-foreground">Real-time analysis</p>
                </div>
                <div className="flex h-3 w-3 rounded-full bg-green-500">
                  <span className="inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                </div>
              </div>

              {/* Circular Progress */}
              <div className="relative mx-auto mb-8 h-48 w-48">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-muted"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={283}
                    initial={{ strokeDashoffset: 283 }}
                    animate={{ strokeDashoffset: 283 * 0.12 }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="oklch(0.65 0.22 250)" />
                      <stop offset="50%" stopColor="oklch(0.55 0.25 300)" />
                      <stop offset="100%" stopColor="oklch(0.75 0.15 195)" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.span
                    className="text-4xl font-bold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 1 }}
                  >
                    88%
                  </motion.span>
                  <span className="text-sm text-muted-foreground">Overall Score</span>
                </div>
              </div>

              {/* Mini Stats */}
              <div className="grid grid-cols-2 gap-4">
                {floatingCards.slice(0, 2).map((card, index) => (
                  <motion.div
                    key={index}
                    className="rounded-xl bg-muted/50 p-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r ${card.color}`}>
                        <card.icon className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <div className="text-lg font-semibold">{card.value}</div>
                        <div className="text-xs text-muted-foreground">{card.label}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Floating Cards */}
            {floatingCards.slice(2).map((card, index) => (
              <motion.div
                key={index}
                className="glass-panel absolute rounded-2xl p-4"
                style={{
                  top: index === 0 ? "10%" : "auto",
                  bottom: index === 1 ? "5%" : "auto",
                  right: index === 0 ? "-20%" : "-15%",
                  left: index === 1 ? "-10%" : "auto",
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 0.6,
                  delay: 1 + index * 0.2,
                  y: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5,
                  },
                }}
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r ${card.color}`}>
                    <card.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xl font-bold">{card.value}</div>
                    <div className="text-xs text-muted-foreground">{card.label}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
