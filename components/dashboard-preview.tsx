"use client"

import { motion } from "framer-motion"
import { 
  Radar,
  TrendingUp,
  Building2,
  Lightbulb,
  Calendar,
  User,
  ArrowUpRight,
  Sparkles
} from "lucide-react"
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar as RadarComponent,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
} from "recharts"
import { GlassCard } from "./glass-card"

const skillData = [
  { skill: "React", value: 92 },
  { skill: "Node.js", value: 85 },
  { skill: "TypeScript", value: 88 },
  { skill: "System Design", value: 78 },
  { skill: "DSA", value: 82 },
  { skill: "Communication", value: 90 },
]

const progressData = [
  { day: "Mon", score: 72 },
  { day: "Tue", score: 75 },
  { day: "Wed", score: 78 },
  { day: "Thu", score: 82 },
  { day: "Fri", score: 85 },
  { day: "Sat", score: 88 },
  { day: "Sun", score: 91 },
]

const companies = [
  { name: "Google", match: 87, trend: "+5%" },
  { name: "Amazon", match: 82, trend: "+3%" },
  { name: "Microsoft", match: 89, trend: "+7%" },
  { name: "Meta", match: 78, trend: "+2%" },
]

const insights = [
  "Strong frontend expertise detected",
  "System design needs improvement",
  "Communication skills above average",
  "Add more backend projects",
]

export function DashboardPreview() {
  return (
    <section id="dashboard" className="relative px-6 py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2">
            <Radar className="h-4 w-4 text-accent" />
            <span className="text-sm text-accent">Interactive Dashboard</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Your AI-Powered{" "}
            <span className="text-gradient">Career Command Center</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            A comprehensive dashboard that gives you complete visibility into your 
            interview readiness and career trajectory.
          </p>
        </motion.div>

        {/* Bento Dashboard Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Main Readiness Score - Large Card */}
          <motion.div
            className="md:col-span-2 lg:col-span-2 lg:row-span-2"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="h-full" glow="blue">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold">Overall Readiness</h3>
                  <p className="text-sm text-muted-foreground">Real-time AI analysis</p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-green-500/20 px-3 py-1">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-xs text-green-400">Live</span>
                </div>
              </div>

              {/* Large Circular Progress */}
              <div className="relative mx-auto mb-8 h-56 w-56">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    stroke="currentColor"
                    strokeWidth="6"
                    fill="none"
                    className="text-muted"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="42"
                    stroke="url(#dashGradient)"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={264}
                    initial={{ strokeDashoffset: 264 }}
                    whileInView={{ strokeDashoffset: 264 * 0.12 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient id="dashGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="oklch(0.65 0.22 250)" />
                      <stop offset="50%" stopColor="oklch(0.55 0.25 300)" />
                      <stop offset="100%" stopColor="oklch(0.75 0.15 195)" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.span
                    className="text-5xl font-bold"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 1 }}
                  >
                    88%
                  </motion.span>
                  <span className="text-sm text-muted-foreground">Interview Ready</span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Technical", value: "92%", color: "text-primary" },
                  { label: "Resume", value: "87%", color: "text-secondary" },
                  { label: "Soft Skills", value: "85%", color: "text-accent" },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Skill Radar */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <GlassCard className="h-full" glow="purple">
              <div className="mb-4 flex items-center gap-2">
                <Radar className="h-5 w-5 text-secondary" />
                <h3 className="font-semibold">Skill Intelligence</h3>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={skillData}>
                    <PolarGrid stroke="oklch(0.25 0.03 270)" />
                    <PolarAngleAxis 
                      dataKey="skill" 
                      tick={{ fill: "oklch(0.65 0.02 270)", fontSize: 11 }}
                    />
                    <RadarComponent
                      name="Skills"
                      dataKey="value"
                      stroke="oklch(0.55 0.25 300)"
                      fill="oklch(0.55 0.25 300)"
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </motion.div>

          {/* Progress Chart */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassCard className="h-full" glow="cyan">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold">Weekly Progress</h3>
                </div>
                <span className="text-sm text-green-400">+19% this week</span>
              </div>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={progressData}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="oklch(0.75 0.15 195)" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="oklch(0.75 0.15 195)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="day" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "oklch(0.65 0.02 270)", fontSize: 11 }}
                    />
                    <YAxis hide domain={[60, 100]} />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="oklch(0.75 0.15 195)"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorScore)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </motion.div>

          {/* Company Match */}
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <GlassCard className="h-full" glow="blue">
              <div className="mb-4 flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Company Match</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {companies.map((company, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center justify-between rounded-xl bg-muted/50 p-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  >
                    <span className="text-sm font-medium">{company.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-primary">{company.match}%</span>
                      <span className="text-xs text-green-400">{company.trend}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* AI Insights */}
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <GlassCard className="h-full" glow="purple">
              <div className="mb-4 flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-secondary" />
                <h3 className="font-semibold">AI Insights</h3>
              </div>
              <div className="space-y-2">
                {insights.map((insight, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3 rounded-lg bg-muted/30 px-3 py-2"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  >
                    <Sparkles className="h-4 w-4 shrink-0 text-secondary" />
                    <span className="text-sm text-muted-foreground">{insight}</span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
