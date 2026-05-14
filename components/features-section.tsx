"use client"

import { motion } from "framer-motion"
import { 
  Brain, 
  FileSearch, 
  Target, 
  Sparkles, 
  LineChart, 
  Users,
  Zap,
  Shield
} from "lucide-react"
import { GlassCard } from "./glass-card"

const features = [
  {
    icon: Brain,
    title: "AI Career Intelligence",
    description: "Advanced algorithms analyze your complete profile to identify hidden strengths and improvement areas.",
    gradient: "from-primary to-secondary",
    span: "col-span-1 row-span-1",
  },
  {
    icon: FileSearch,
    title: "Smart Resume Analysis",
    description: "ATS-optimized scanning reveals keyword gaps, formatting issues, and impact score with actionable suggestions.",
    gradient: "from-secondary to-accent",
    span: "col-span-1 row-span-1 md:col-span-2",
  },
  {
    icon: Target,
    title: "Company Match Engine",
    description: "See your compatibility with top companies like Google, Amazon, Microsoft, and emerging startups.",
    gradient: "from-accent to-primary",
    span: "col-span-1 row-span-1",
  },
  {
    icon: Sparkles,
    title: "Real-time Skill Mapping",
    description: "Interactive visualization of your technical depth, soft skills balance, and industry-relevant expertise.",
    gradient: "from-primary to-accent",
    span: "col-span-1 row-span-1 md:col-span-2",
  },
  {
    icon: LineChart,
    title: "Personalized Roadmaps",
    description: "Get 7-day and 30-day actionable plans with project recommendations and skill-building tasks.",
    gradient: "from-secondary to-primary",
    span: "col-span-1 row-span-1",
  },
  {
    icon: Users,
    title: "Recruiter Simulation",
    description: "Understand how recruiters perceive your profile with detailed perception analysis.",
    gradient: "from-accent to-secondary",
    span: "col-span-1 row-span-1",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export function FeaturesSection() {
  return (
    <section id="features" className="relative px-6 py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary">Powerful Features</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Everything You Need to{" "}
            <span className="text-gradient">Land Your Dream Job</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            Our AI-powered platform provides comprehensive analysis and actionable insights 
            to maximize your interview success rate.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          className="grid gap-6 md:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={feature.span}
              variants={itemVariants}
            >
              <GlassCard 
                className="h-full" 
                glow={index % 3 === 0 ? "blue" : index % 3 === 1 ? "purple" : "cyan"}
              >
                <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r ${feature.gradient}`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
                
                {/* Decorative element for larger cards */}
                {feature.span.includes("col-span-2") && (
                  <div className="mt-6 flex gap-4">
                    <div className="h-2 flex-1 rounded-full bg-gradient-to-r from-primary/20 to-primary/5" />
                    <div className="h-2 flex-1 rounded-full bg-gradient-to-r from-secondary/20 to-secondary/5" />
                    <div className="h-2 flex-1 rounded-full bg-gradient-to-r from-accent/20 to-accent/5" />
                  </div>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-8 text-sm uppercase tracking-widest text-muted-foreground">
            Trusted by students from
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-60">
            {["MIT", "Stanford", "IIT", "Harvard", "Cambridge", "Oxford"].map((uni, index) => (
              <motion.span
                key={index}
                className="text-xl font-semibold tracking-tight"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                {uni}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
