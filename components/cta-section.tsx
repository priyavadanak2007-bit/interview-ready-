"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles, Check } from "lucide-react"
import { AnimatedButton } from "./animated-button"

const benefits = [
  "Free comprehensive analysis",
  "No credit card required",
  "Instant AI-powered results",
  "Personalized roadmap included",
]

export function CTASection() {
  return (
    <section className="relative overflow-hidden px-6 py-32 lg:px-8">
      {/* Background effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full opacity-20 blur-[100px]"
          style={{
            background: "radial-gradient(circle, oklch(0.65 0.22 250) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full opacity-20 blur-[100px]"
          style={{
            background: "radial-gradient(circle, oklch(0.55 0.25 300) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.25, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        {/* Badge */}
        <motion.div
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm text-primary">Start Your Journey Today</span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Ready to Discover Your{" "}
          <span className="text-gradient">Interview Potential?</span>
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Join thousands of students and professionals who have transformed their 
          career trajectory with AI-powered insights.
        </motion.p>

        {/* Benefits */}
        <motion.div
          className="mx-auto mt-10 flex max-w-lg flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex items-center gap-2 rounded-full bg-muted/50 px-4 py-2"
            >
              <Check className="h-4 w-4 text-green-400" />
              <span className="text-sm">{benefit}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a href="/assess">
            <AnimatedButton variant="primary" size="lg">
              Analyze My Profile Now
              <ArrowRight className="h-5 w-5" />
            </AnimatedButton>
          </a>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          className="mt-12 flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {/* Avatar stack */}
          <div className="flex -space-x-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-background bg-gradient-to-br from-primary/50 to-secondary/50"
              >
                <span className="text-xs font-semibold">{String.fromCharCode(64 + i)}</span>
              </div>
            ))}
          </div>
          <div className="text-left">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg
                  key={i}
                  className="h-4 w-4 fill-yellow-400 text-yellow-400"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Loved by <span className="font-medium text-foreground">10,000+</span> users
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
