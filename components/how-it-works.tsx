"use client"

import { motion } from "framer-motion"
import { Upload, Cpu, BarChart3, Rocket, ChevronRight } from "lucide-react"
import { GlassCard } from "./glass-card"

const steps = [
  {
    icon: Upload,
    number: "01",
    title: "Upload Your Profile",
    description: "Share your resume, skills, and career goals. Our AI processes everything in seconds.",
    gradient: "from-primary to-secondary",
  },
  {
    icon: Cpu,
    number: "02", 
    title: "AI Analysis",
    description: "Our advanced AI evaluates your profile against industry standards and recruiter expectations.",
    gradient: "from-secondary to-accent",
  },
  {
    icon: BarChart3,
    number: "03",
    title: "Get Insights",
    description: "Receive detailed analytics, skill gaps, and personalized improvement recommendations.",
    gradient: "from-accent to-primary",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Land Your Job",
    description: "Follow your personalized roadmap and track your progress toward interview readiness.",
    gradient: "from-primary to-accent",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative px-6 py-32 lg:px-8">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10 blur-[100px]"
          style={{
            background: "radial-gradient(circle, oklch(0.55 0.25 300) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-2">
            <Cpu className="h-4 w-4 text-secondary" />
            <span className="text-sm text-secondary">Simple Process</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            How <span className="text-gradient">NexHire AI</span> Works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            Get your interview readiness score in four simple steps. 
            Our AI does the heavy lifting so you can focus on improvement.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-border to-transparent lg:block" />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <GlassCard className="relative text-center" glow={index % 2 === 0 ? "blue" : "purple"}>
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="text-5xl font-bold text-gradient opacity-20">
                      {step.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className={`mx-auto mb-6 mt-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${step.gradient}`}>
                    <step.icon className="h-8 w-8 text-white" />
                  </div>

                  <h3 className="mb-3 text-xl font-semibold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>

                  {/* Arrow for desktop */}
                  {index < steps.length - 1 && (
                    <div className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 lg:block">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-muted-foreground">
            Ready to discover your interview readiness?{" "}
            <a href="#" className="text-primary hover:underline">
              Start your free analysis
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
