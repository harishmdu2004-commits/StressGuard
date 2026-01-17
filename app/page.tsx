import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  BrainIcon,
  ChatBotIcon,
  ClipboardCheckIcon,
  HeartPulseIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "@/components/icons"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <BrainIcon className="h-7 w-7 text-primary" />
            <span className="text-lg font-semibold">StressGuard</span>
          </div>
          <nav className="flex items-center gap-4">
            <Button asChild variant="ghost" size="sm">
              <Link href="/auth/login">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/auth/sign-up">Get Started</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <SparklesIcon className="h-4 w-4" />
            AI-Powered Stress Detection
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance">
            Take Control of Your
            <span className="text-primary"> Mental Wellness</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Designed specifically for IT professionals. Our AI-powered system helps you understand and manage workplace
            stress through personalized assessments and guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild size="lg" className="text-base px-8">
              <Link href="/auth/sign-up">Start Free Assessment</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base px-8 bg-transparent">
              <Link href="/auth/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 border-t border-border/50">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our comprehensive approach combines multiple assessment methods for accurate stress detection
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            icon={<ChatBotIcon className="h-8 w-8" />}
            title="AI Assistant"
            description="Get personalized guidance throughout your assessment with our friendly AI chatbot that understands your needs."
          />
          <FeatureCard
            icon={<ClipboardCheckIcon className="h-8 w-8" />}
            title="Smart Questionnaire"
            description="Answer carefully designed questions about your work habits, lifestyle, and emotional state for comprehensive analysis."
          />
          <FeatureCard
            icon={<HeartPulseIcon className="h-8 w-8" />}
            title="Biometric Analysis"
            description="Optional face and voice analysis for deeper insights into your stress levels using advanced ML models."
          />
          <FeatureCard
            icon={<BrainIcon className="h-8 w-8" />}
            title="ML Predictions"
            description="Our machine learning engine combines all data points to provide accurate stress level predictions."
          />
          <FeatureCard
            icon={<ShieldCheckIcon className="h-8 w-8" />}
            title="Private & Secure"
            description="Your data is encrypted and never shared. We prioritize your privacy and mental health safety."
          />
          <FeatureCard
            icon={<SparklesIcon className="h-8 w-8" />}
            title="Actionable Tips"
            description="Receive personalized stress management recommendations including breathing exercises and wellness habits."
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto bg-primary/5 rounded-2xl p-8 md:p-12 text-center border border-primary/10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to understand your stress levels?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Join thousands of IT professionals who are taking proactive steps toward better mental health.
          </p>
          <Button asChild size="lg" className="text-base px-8">
            <Link href="/auth/sign-up">Get Started Free</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <BrainIcon className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">StressGuard</span>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              This tool is for informational purposes only and is not a substitute for professional medical advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="group p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
      <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  )
}
