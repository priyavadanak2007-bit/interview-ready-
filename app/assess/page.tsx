"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AuroraBackground } from "@/components/aurora-background"
import { 
  Target, 
  Code2, 
  FileText, 
  Briefcase, 
  Brain,
  ChevronRight,
  ChevronLeft,
  Check,
  Sparkles,
  Upload,
  X
} from "lucide-react"
import { AnimatedButton } from "@/components/animated-button"
import { GlassCard } from "@/components/glass-card"

const steps = [
  { id: 1, title: "Career Goal", icon: Target },
  { id: 2, title: "Skills", icon: Code2 },
  { id: 3, title: "Resume", icon: FileText },
  { id: 4, title: "Experience", icon: Briefcase },
  { id: 5, title: "AI Analysis", icon: Brain },
]

const careerGoals = [
  { id: "sde", label: "Software Engineer", description: "Build products at scale" },
  { id: "frontend", label: "Frontend Developer", description: "Create beautiful UIs" },
  { id: "backend", label: "Backend Developer", description: "Build robust systems" },
  { id: "fullstack", label: "Full Stack Developer", description: "End-to-end development" },
  { id: "data", label: "Data Scientist", description: "ML & Analytics" },
  { id: "devops", label: "DevOps Engineer", description: "Infrastructure & CI/CD" },
]

const skillCategories = [
  {
    category: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java", "C++", "Go", "Rust"],
  },
  {
    category: "Frontend",
    skills: ["React", "Vue", "Angular", "Next.js", "Tailwind CSS", "HTML/CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express", "Django", "FastAPI", "Spring Boot", "GraphQL"],
  },
  {
    category: "Tools & Cloud",
    skills: ["Git", "Docker", "AWS", "GCP", "Kubernetes", "CI/CD"],
  },
]

const experienceLevels = [
  { id: "student", label: "Student", description: "Currently pursuing degree" },
  { id: "fresher", label: "Fresher", description: "0-1 year experience" },
  { id: "junior", label: "Junior", description: "1-3 years experience" },
  { id: "mid", label: "Mid-Level", description: "3-5 years experience" },
  { id: "senior", label: "Senior", description: "5+ years experience" },
]

export default function AssessPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null)
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [selectedExperience, setSelectedExperience] = useState<string | null>(null)
  const [resumeUploaded, setResumeUploaded] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    )
  }

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
    }
    if (currentStep === 4) {
      setIsAnalyzing(true)
      setTimeout(() => {
        setIsAnalyzing(false)
        setAnalysisComplete(true)
      }, 3000)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return selectedGoal !== null
      case 2:
        return selectedSkills.length >= 3
      case 3:
        return resumeUploaded
      case 4:
        return selectedExperience !== null
      default:
        return true
    }
  }

  return (
    <AuroraBackground>
      <div className="flex min-h-screen flex-col px-6 py-8 lg:px-8">
        {/* Header */}
        <div className="mx-auto w-full max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex items-center justify-between"
          >
            <a href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                NexHire<span className="text-gradient">AI</span>
              </span>
            </a>
            <a href="/" className="text-sm text-muted-foreground hover:text-foreground">
              Exit Assessment
            </a>
          </motion.div>

          {/* Progress Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <motion.div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all ${
                        currentStep >= step.id
                          ? "bg-gradient-to-r from-primary to-secondary text-white"
                          : "bg-muted text-muted-foreground"
                      }`}
                      animate={{
                        scale: currentStep === step.id ? 1.1 : 1,
                      }}
                    >
                      {currentStep > step.id ? (
                        <Check className="h-5 w-5" />
                      ) : (
                        <step.icon className="h-5 w-5" />
                      )}
                    </motion.div>
                    <span className={`mt-2 text-xs ${
                      currentStep >= step.id ? "text-foreground" : "text-muted-foreground"
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`mx-2 h-px w-8 md:w-16 ${
                      currentStep > step.id ? "bg-primary" : "bg-muted"
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Content */}
        <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col">
          <AnimatePresence mode="wait">
            {/* Step 1: Career Goal */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="flex-1"
              >
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-bold">What&apos;s your career goal?</h2>
                  <p className="mt-2 text-muted-foreground">
                    Select the role you&apos;re aiming for
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {careerGoals.map((goal) => (
                    <motion.button
                      key={goal.id}
                      onClick={() => setSelectedGoal(goal.id)}
                      className={`rounded-2xl border-2 p-6 text-left transition-all ${
                        selectedGoal === goal.id
                          ? "border-primary bg-primary/10"
                          : "border-border bg-card hover:border-primary/50"
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <h3 className="font-semibold">{goal.label}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {goal.description}
                      </p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Skills */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="flex-1"
              >
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-bold">Select your skills</h2>
                  <p className="mt-2 text-muted-foreground">
                    Choose at least 3 skills ({selectedSkills.length} selected)
                  </p>
                </div>
                <div className="space-y-6">
                  {skillCategories.map((category) => (
                    <div key={category.category}>
                      <h3 className="mb-3 text-sm font-medium text-muted-foreground">
                        {category.category}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <motion.button
                            key={skill}
                            onClick={() => toggleSkill(skill)}
                            className={`rounded-full px-4 py-2 text-sm transition-all ${
                              selectedSkills.includes(skill)
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-foreground hover:bg-muted/80"
                            }`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            {skill}
                            {selectedSkills.includes(skill) && (
                              <Check className="ml-2 inline h-4 w-4" />
                            )}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3: Resume Upload */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="flex-1"
              >
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-bold">Upload your resume</h2>
                  <p className="mt-2 text-muted-foreground">
                    We&apos;ll analyze it for ATS compatibility
                  </p>
                </div>
                <GlassCard className="mx-auto max-w-xl">
                  {!resumeUploaded ? (
                    <motion.label
                      className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border p-12 transition-colors hover:border-primary/50"
                      whileHover={{ scale: 1.02 }}
                    >
                      <Upload className="mb-4 h-12 w-12 text-muted-foreground" />
                      <span className="text-lg font-medium">
                        Drop your resume here
                      </span>
                      <span className="mt-2 text-sm text-muted-foreground">
                        PDF, DOC, or DOCX (max 5MB)
                      </span>
                      <input
                        type="file"
                        className="hidden"
                        accept=".pdf,.doc,.docx"
                        onChange={() => setResumeUploaded(true)}
                      />
                    </motion.label>
                  ) : (
                    <div className="flex items-center justify-between rounded-xl bg-green-500/10 p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/20">
                          <FileText className="h-5 w-5 text-green-400" />
                        </div>
                        <div>
                          <p className="font-medium">resume.pdf</p>
                          <p className="text-sm text-muted-foreground">
                            Uploaded successfully
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setResumeUploaded(false)}
                        className="rounded-lg p-2 hover:bg-muted"
                      >
                        <X className="h-5 w-5 text-muted-foreground" />
                      </button>
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            )}

            {/* Step 4: Experience */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="flex-1"
              >
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-bold">Your experience level</h2>
                  <p className="mt-2 text-muted-foreground">
                    This helps us calibrate expectations
                  </p>
                </div>
                <div className="mx-auto grid max-w-2xl gap-4">
                  {experienceLevels.map((level) => (
                    <motion.button
                      key={level.id}
                      onClick={() => setSelectedExperience(level.id)}
                      className={`flex items-center justify-between rounded-2xl border-2 p-6 text-left transition-all ${
                        selectedExperience === level.id
                          ? "border-primary bg-primary/10"
                          : "border-border bg-card hover:border-primary/50"
                      }`}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <div>
                        <h3 className="font-semibold">{level.label}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {level.description}
                        </p>
                      </div>
                      {selectedExperience === level.id && (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                          <Check className="h-4 w-4 text-white" />
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 5: AI Analysis */}
            {currentStep === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="flex flex-1 items-center justify-center"
              >
                {isAnalyzing ? (
                  <div className="text-center">
                    <motion.div
                      className="mx-auto mb-8 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 180, 360],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      <Brain className="h-16 w-16 text-white" />
                    </motion.div>
                    <h2 className="text-2xl font-bold">AI is analyzing your profile</h2>
                    <p className="mt-2 text-muted-foreground">
                      This will take just a moment...
                    </p>
                    <div className="mx-auto mt-8 h-2 w-64 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary via-secondary to-accent"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 3, ease: "easeInOut" }}
                      />
                    </div>
                  </div>
                ) : analysisComplete ? (
                  <div className="text-center">
                    <motion.div
                      className="mx-auto mb-8 flex h-32 w-32 items-center justify-center rounded-full bg-green-500/20"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", duration: 0.5 }}
                    >
                      <Check className="h-16 w-16 text-green-400" />
                    </motion.div>
                    <h2 className="text-2xl font-bold">Analysis Complete!</h2>
                    <p className="mt-2 text-muted-foreground">
                      Your interview readiness report is ready
                    </p>
                    <motion.div
                      className="mt-8"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <a href="/dashboard">
                        <AnimatedButton variant="primary" size="lg">
                          View My Dashboard
                          <ChevronRight className="h-5 w-5" />
                        </AnimatedButton>
                      </a>
                    </motion.div>
                  </div>
                ) : null}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          {currentStep < 5 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12 flex justify-between"
            >
              <AnimatedButton
                variant="outline"
                onClick={handleBack}
                className={currentStep === 1 ? "invisible" : ""}
              >
                <ChevronLeft className="h-5 w-5" />
                Back
              </AnimatedButton>
              <AnimatedButton
                variant="primary"
                onClick={handleNext}
                className={!canProceed() ? "opacity-50" : ""}
              >
                {currentStep === 4 ? "Analyze" : "Continue"}
                <ChevronRight className="h-5 w-5" />
              </AnimatedButton>
            </motion.div>
          )}
        </div>
      </div>
    </AuroraBackground>
  )
}
