"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { STRESS_LEVEL_INFO, QUESTIONNAIRE_SECTIONS, type StressResult } from "@/lib/questionnaire-data"
import {
  ArrowLeft,
  Brain,
  Briefcase,
  Heart,
  Activity,
  MessageCircle,
  RefreshCw,
  Home,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react"
import { cn } from "@/lib/utils"

const SECTION_ICONS = {
  pss: Brain,
  workplace: Briefcase,
  lifestyle: Heart,
  physical: Activity,
}

const MAX_CATEGORY_SCORES = {
  pss: 20,
  workplace: 20,
  lifestyle: 16,
  physical: 16,
}

export default function ResultsPage() {
  const router = useRouter()
  const [result, setResult] = useState<StressResult | null>(null)

  useEffect(() => {
    const storedResult = sessionStorage.getItem("stressResult")
    if (storedResult) {
      setResult(JSON.parse(storedResult))
    } else {
      router.push("/questionnaire")
    }
  }, [router])

  if (!result) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading results...</div>
      </div>
    )
  }

  const levelInfo = STRESS_LEVEL_INFO[result.level]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
        </div>

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Your Results</h1>
          <p className="mt-2 text-muted-foreground">Based on your questionnaire responses</p>
        </div>

        {/* Main Score Card */}
        <Card className="mb-6 border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
          <div
            className={cn(
              "h-2",
              result.level === "low" && "bg-green-500",
              result.level === "moderate" && "bg-yellow-500",
              result.level === "high" && "bg-orange-500",
              result.level === "severe" && "bg-red-500",
            )}
          />
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <span className="text-3xl font-bold text-primary">{result.percentage}%</span>
            </div>
            <CardTitle className={cn("text-2xl", levelInfo.color)}>{levelInfo.title}</CardTitle>
            <CardDescription className="max-w-md mx-auto mt-2">{levelInfo.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <span>
                Score: {result.score} / {result.maxScore}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card className="mb-6 border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg">Category Breakdown</CardTitle>
            <CardDescription>How you scored in each area</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {QUESTIONNAIRE_SECTIONS.map((section) => {
              const Icon = SECTION_ICONS[section.id as keyof typeof SECTION_ICONS]
              const score = result.categoryScores[section.id as keyof typeof result.categoryScores]
              const maxScore = MAX_CATEGORY_SCORES[section.id as keyof typeof MAX_CATEGORY_SCORES]
              const percentage = Math.round((score / maxScore) * 100)

              return (
                <div key={section.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{section.title}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {score}/{maxScore}
                    </span>
                  </div>
                  <Progress
                    value={percentage}
                    className={cn(
                      "h-2",
                      percentage <= 25 && "[&>div]:bg-green-500",
                      percentage > 25 && percentage <= 50 && "[&>div]:bg-yellow-500",
                      percentage > 50 && percentage <= 75 && "[&>div]:bg-orange-500",
                      percentage > 75 && "[&>div]:bg-red-500",
                    )}
                  />
                </div>
              )
            })}
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card className="mb-6 border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              {result.level === "low" || result.level === "moderate" ? (
                <CheckCircle2 className="h-5 w-5 text-green-500" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-orange-500" />
              )}
              Recommendations
            </CardTitle>
            <CardDescription>Steps you can take to manage your stress</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {levelInfo.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span className="text-sm text-muted-foreground">{rec}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button asChild className="flex-1 gap-2">
            <Link href="/chat">
              <MessageCircle className="h-4 w-4" />
              Chat with AI Assistant
            </Link>
          </Button>
          <Button asChild variant="outline" className="flex-1 gap-2 bg-transparent">
            <Link href="/questionnaire">
              <RefreshCw className="h-4 w-4" />
              Retake Assessment
            </Link>
          </Button>
          <Button asChild variant="outline" className="flex-1 gap-2 bg-transparent">
            <Link href="/dashboard">
              <Home className="h-4 w-4" />
              Go to Dashboard
            </Link>
          </Button>
        </div>

        <div className="mt-8 rounded-lg border border-border/50 bg-card/30 p-4">
          <p className="text-center text-xs text-muted-foreground">
            This assessment provides general guidance and is not a medical diagnosis. If you're experiencing severe
            stress or mental health concerns, please consult a healthcare professional.
          </p>
        </div>
      </div>
    </div>
  )
}
