"use client"

import { motion } from "framer-motion"
import { 
  Sparkles, 
  Bell, 
  Settings,
  Target,
  TrendingUp,
  Building2,
  Lightbulb,
  Calendar,
  FileText,
  Award,
  Zap,
  ChevronRight,
  ArrowUpRight,
  Star,
  Clock,
  BookOpen
} from "lucide-react"
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  BarChart,
  Bar,
} from "recharts"
import { GlassCard } from "@/components/glass-card"
import { AnimatedButton } from "@/components/animated-button"

const skillData = [
  { skill: "React", value: 92, fullMark: 100 },
  { skill: "Node.js", value: 85, fullMark: 100 },
  { skill: "TypeScript", value: 88, fullMark: 100 },
  { skill: "System Design", value: 78, fullMark: 100 },
  { skill: "DSA", value: 82, fullMark: 100 },
  { skill: "Communication", value: 90, fullMark: 100 },
]

const progressData = [
  { day: "Week 1", score: 65 },
  { day: "Week 2", score: 72 },
  { day: "Week 3", score: 78 },
  { day: "Week 4", score: 85 },
  { day: "Week 5", score: 88 },
]

const companies = [
  { name: "Google", match: 87, logo: "G", color: "from-blue-500 to-green-500" },
  { name: "Amazon", match: 82, logo: "A", color: "from-orange-500 to-yellow-500" },
  { name: "Microsoft", match: 89, logo: "M", color: "from-blue-500 to-cyan-500" },
  { name: "Meta", match: 78, logo: "M", color: "from-blue-500 to-purple-500" },
  { name: "Apple", match: 84, logo: "A", color: "from-gray-500 to-gray-700" },
  { name: "Netflix", match: 76, logo: "N", color: "from-red-500 to-red-700" },
]

const insights = [
  { type: "strength", text: "Strong frontend expertise - top 15% of candidates" },
  { type: "improvement", text: "System design needs improvement for senior roles" },
  { type: "strength", text: "Communication skills above 90th percentile" },
  { type: "improvement", text: "Consider adding more backend/cloud projects" },
  { type: "tip", text: "Focus on LeetCode medium problems for next 2 weeks" },
]

const roadmapTasks = [
  { task: "Complete 10 medium DSA problems", dueIn: "3 days", progress: 40, category: "Technical" },
  { task: "Add system design project to portfolio", dueIn: "7 days", progress: 20, category: "Portfolio" },
  { task: "Practice mock interviews", dueIn: "5 days", progress: 60, category: "Communication" },
  { task: "Update resume with recent project", dueIn: "2 days", progress: 80, category: "Resume" },
]

const resumeMetrics = [
  { metric: "ATS Score", value: 87, max: 100 },
  { metric: "Impact Score", value: 72, max: 100 },
  { metric: "Keywords", value: 23, max: 30 },
  { metric: "Readability", value: 91, max: 100 },
]

export default function DashboardPage() {
  return (
    <div className="aurora-bg min-h-screen">
      {/* Navigation */}
      <nav className="glass-panel sticky top-0 z-50 border-b border-border/50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              NexHire<span className="text-gradient">AI</span>
            </span>
          </a>
          <div className="flex items-center gap-4">
            <button className="rounded-xl bg-muted p-2 text-muted-foreground hover:text-foreground" aria-label="Notifications">
              <Bell className="h-5 w-5" />
            </button>
            <button className="rounded-xl bg-muted p-2 text-muted-foreground hover:text-foreground" aria-label="Settings">
              <Settings className="h-5 w-5" />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary">
              <span className="text-sm font-semibold text-white">JD</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold">Welcome back, John!</h1>
          <p className="mt-1 text-muted-foreground">
            Your interview readiness has improved by 12% this week.
          </p>
        </motion.div>

        {/* Dashboard Grid */}
        <div className="grid gap-6 lg:grid-cols-4">
          {/* Main Score Card */}
          <motion.div
            className="lg:col-span-2 lg:row-span-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard className="h-full" glow="blue">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">Overall Readiness</h2>
                  <p className="text-sm text-muted-foreground">Real-time AI analysis</p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-green-500/20 px-3 py-1">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                  <span className="text-xs text-green-400">Live</span>
                </div>
              </div>

              {/* Main Score */}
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
                    stroke="url(#mainGradient)"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={264}
                    initial={{ strokeDashoffset: 264 }}
                    animate={{ strokeDashoffset: 264 * 0.12 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient id="mainGradient" x1="0%" y1="0%" x2="100%" y2="0%">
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
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    88%
                  </motion.span>
                  <span className="text-sm text-muted-foreground">Interview Ready</span>
                  <div className="mt-2 flex items-center gap-1 text-green-400">
                    <ArrowUpRight className="h-4 w-4" />
                    <span className="text-sm">+12% this week</span>
                  </div>
                </div>
              </div>

              {/* Sub Scores */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Technical", value: 92, icon: Zap, color: "text-primary" },
                  { label: "Resume", value: 87, icon: FileText, color: "text-secondary" },
                  { label: "Soft Skills", value: 85, icon: Award, color: "text-accent" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="rounded-xl bg-muted/50 p-4 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    <item.icon className={`mx-auto mb-2 h-5 w-5 ${item.color}`} />
                    <div className={`text-2xl font-bold ${item.color}`}>{item.value}%</div>
                    <div className="text-xs text-muted-foreground">{item.label}</div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Skill Radar */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="h-full" glow="purple">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-secondary" />
                  <h3 className="font-semibold">Skill Intelligence</h3>
                </div>
                <button className="text-xs text-primary hover:underline">View Details</button>
              </div>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={skillData}>
                    <PolarGrid stroke="oklch(0.25 0.03 270)" />
                    <PolarAngleAxis
                      dataKey="skill"
                      tick={{ fill: "oklch(0.65 0.02 270)", fontSize: 11 }}
                    />
                    <Radar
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
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard className="h-full" glow="cyan">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold">Progress Tracking</h3>
                </div>
                <span className="text-sm text-green-400">+23 points</span>
              </div>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={progressData}>
                    <defs>
                      <linearGradient id="progressGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="oklch(0.75 0.15 195)" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="oklch(0.75 0.15 195)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "oklch(0.65 0.02 270)", fontSize: 11 }}
                    />
                    <YAxis hide domain={[50, 100]} />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="oklch(0.75 0.15 195)"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#progressGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </motion.div>

          {/* Company Match */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <GlassCard className="h-full" glow="blue">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Company Match</h3>
                </div>
                <button className="text-xs text-primary hover:underline">See All</button>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {companies.map((company, index) => (
                  <motion.div
                    key={index}
                    className="group relative flex flex-col items-center rounded-xl bg-muted/50 p-4 transition-all hover:bg-muted"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    whileHover={{ y: -4 }}
                  >
                    <div className={`mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${company.color}`}>
                      <span className="text-lg font-bold text-white">{company.logo}</span>
                    </div>
                    <span className="text-sm font-medium">{company.name}</span>
                    <span className="text-lg font-bold text-primary">{company.match}%</span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* AI Insights */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <GlassCard className="h-full" glow="purple">
              <div className="mb-4 flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-secondary" />
                <h3 className="font-semibold">AI Insights</h3>
              </div>
              <div className="space-y-3">
                {insights.map((insight, index) => (
                  <motion.div
                    key={index}
                    className={`flex items-start gap-3 rounded-lg p-3 ${
                      insight.type === "strength"
                        ? "bg-green-500/10"
                        : insight.type === "improvement"
                        ? "bg-orange-500/10"
                        : "bg-blue-500/10"
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    {insight.type === "strength" ? (
                      <Star className="h-4 w-4 shrink-0 text-green-400" />
                    ) : insight.type === "improvement" ? (
                      <TrendingUp className="h-4 w-4 shrink-0 text-orange-400" />
                    ) : (
                      <Sparkles className="h-4 w-4 shrink-0 text-blue-400" />
                    )}
                    <span className="text-sm">{insight.text}</span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Resume Metrics */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <GlassCard className="h-full" glow="cyan">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold">Resume Analysis</h3>
                </div>
                <button className="text-xs text-primary hover:underline">Update Resume</button>
              </div>
              <div className="space-y-4">
                {resumeMetrics.map((metric, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                  >
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span>{metric.metric}</span>
                      <span className="font-medium">
                        {metric.value}/{metric.max}
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                        initial={{ width: 0 }}
                        animate={{ width: `${(metric.value / metric.max) * 100}%` }}
                        transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Roadmap */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <GlassCard className="h-full" glow="blue">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">7-Day Roadmap</h3>
                </div>
                <button className="text-xs text-primary hover:underline">View Full Plan</button>
              </div>
              <div className="space-y-3">
                {roadmapTasks.map((task, index) => (
                  <motion.div
                    key={index}
                    className="rounded-xl bg-muted/50 p-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    <div className="mb-2 flex items-start justify-between">
                      <div>
                        <span className="text-sm font-medium">{task.task}</span>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="rounded-full bg-primary/20 px-2 py-0.5 text-xs text-primary">
                            {task.category}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {task.dueIn}
                          </span>
                        </div>
                      </div>
                      <span className="text-sm font-semibold">{task.progress}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        className="h-full rounded-full bg-primary"
                        initial={{ width: 0 }}
                        animate={{ width: `${task.progress}%` }}
                        transition={{ duration: 1, delay: 0.9 + index * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <GlassCard>
              <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                <div>
                  <h3 className="text-lg font-semibold">Ready for your next step?</h3>
                  <p className="text-sm text-muted-foreground">
                    Continue improving your profile or practice with mock interviews.
                  </p>
                </div>
                <div className="flex gap-3">
                  <AnimatedButton variant="outline">
                    <BookOpen className="h-4 w-4" />
                    Study Resources
                  </AnimatedButton>
                  <AnimatedButton variant="primary">
                    Start Mock Interview
                    <ChevronRight className="h-4 w-4" />
                  </AnimatedButton>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
