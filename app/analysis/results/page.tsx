"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Camera, Mic, MessageCircle, RefreshCw, Home, CheckCircle2, AlertTriangle, Brain, Volume2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface BiometricResult {
  face: {
    stress_indicators: {
      brow_tension: number
      eye_strain: number
      jaw_tension: number
      overall_tension: number
    }
    emotions: {
      neutral: number
      stressed: number
      tired: number
      relaxed: number
    }
    stress_score: number
    confidence: number
  }
  voice: {
    voice_metrics: {
      pitch_variability: number
      speech_rate: number
      volume_stability: number
      tremor_detected: number
    }
    stress_indicators: {
      vocal_tension: number
      breathing_pattern: number
      speech_hesitation: number
    }
    stress_score: number
    confidence: number
  }
  combined: {
    score: number
    confidence: number
  }
  level: string
}

const LEVEL_INFO = {
  low: {
    title: "Low Stress",
    description: "Your biometric indicators suggest you're managing stress well. Keep up the good work!",
    color: "text-green-500",
    recommendations: [
      "Continue your current stress management practices",
      "Maintain regular sleep and exercise routines",
      "Consider sharing your strategies with colleagues",
    ],
  },
  moderate: {
    title: "Moderate Stress",
    description: "You're showing some signs of stress. Consider incorporating more relaxation techniques.",
    color: "text-yellow-500",
    recommendations: [
      "Take regular breaks during work hours",
      "Practice deep breathing exercises",
      "Ensure you're getting adequate sleep",
      "Consider talking to someone about your concerns",
    ],
  },
  high: {
    title: "High Stress",
    description: "Your biometric readings indicate elevated stress levels that need attention.",
    color: "text-orange-500",
    recommendations: [
      "Prioritize stress reduction activities immediately",
      "Speak with a supervisor about workload management",
      "Consider professional counseling support",
      "Implement daily relaxation practices",
    ],
  },
  severe: {
    title: "Severe Stress",
    description: "Your readings indicate very high stress levels. Please seek support.",
    color: "text-red-500",
    recommendations: [
      "Consider speaking with a mental health professional",
      "Discuss immediate workload reduction with management",
      "Implement emergency stress relief techniques",
      "Reach out to support networks - you don't have to face this alone",
    ],
  },
}

export default function BiometricResultsPage() {
  const router = useRouter()
  const [result, setResult] = useState<BiometricResult | null>(null)

  useEffect(() => {
    const storedResult = sessionStorage.getItem("biometricResult")
    if (storedResult) {
      setResult(JSON.parse(storedResult))
    } else {
      router.push("/analysis")
    }
  }, [router])

  if (!result) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading results...</div>
      </div>
    )
  }

  const levelInfo = LEVEL_INFO[result.level as keyof typeof LEVEL_INFO]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Biometric Analysis Results</h1>
          <p className="mt-2 text-muted-foreground">Based on facial expression and voice analysis</p>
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
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
              <span className="text-4xl font-bold text-primary">{result.combined.score}%</span>
            </div>
            <CardTitle className={cn("text-2xl", levelInfo.color)}>{levelInfo.title}</CardTitle>
            <CardDescription className="max-w-md mx-auto mt-2">{levelInfo.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <span>Combined Score: {result.combined.score}%</span>
              <span>•</span>
              <span>Confidence: {result.combined.confidence}%</span>
            </div>
          </CardContent>
        </Card>

        {/* Individual Analysis Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Face Analysis */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Camera className="h-5 w-5 text-primary" />
                Facial Analysis
              </CardTitle>
              <CardDescription>
                Score: {result.face.stress_score}% (Confidence: {result.face.confidence}%)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <h4 className="text-sm font-medium flex items-center gap-2">
                  <Brain className="h-4 w-4" />
                  Stress Indicators
                </h4>
                {Object.entries(result.face.stress_indicators).map(([key, value]) => (
                  <div key={key} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground capitalize">{key.replace(/_/g, " ")}</span>
                      <span>{value}%</span>
                    </div>
                    <Progress
                      value={value}
                      className={cn(
                        "h-1.5",
                        value <= 30 && "[&>div]:bg-green-500",
                        value > 30 && value <= 60 && "[&>div]:bg-yellow-500",
                        value > 60 && "[&>div]:bg-red-500",
                      )}
                    />
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-border/50">
                <h4 className="text-sm font-medium mb-2">Detected Emotions</h4>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(result.face.emotions).map(([emotion, value]) => (
                    <div key={emotion} className="flex justify-between text-xs rounded bg-background/50 px-2 py-1.5">
                      <span className="capitalize text-muted-foreground">{emotion}</span>
                      <span className="font-medium">{value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Voice Analysis */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Mic className="h-5 w-5 text-primary" />
                Voice Analysis
              </CardTitle>
              <CardDescription>
                Score: {result.voice.stress_score}% (Confidence: {result.voice.confidence}%)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <h4 className="text-sm font-medium flex items-center gap-2">
                  <Volume2 className="h-4 w-4" />
                  Voice Metrics
                </h4>
                {Object.entries(result.voice.voice_metrics).map(([key, value]) => (
                  <div key={key} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground capitalize">{key.replace(/_/g, " ")}</span>
                      <span>{value}%</span>
                    </div>
                    <Progress
                      value={value}
                      className={cn(
                        "h-1.5",
                        key === "volume_stability"
                          ? value >= 60
                            ? "[&>div]:bg-green-500"
                            : value >= 30
                              ? "[&>div]:bg-yellow-500"
                              : "[&>div]:bg-red-500"
                          : value <= 30
                            ? "[&>div]:bg-green-500"
                            : value <= 60
                              ? "[&>div]:bg-yellow-500"
                              : "[&>div]:bg-red-500",
                      )}
                    />
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-border/50">
                <h4 className="text-sm font-medium mb-2">Stress Indicators</h4>
                <div className="space-y-2">
                  {Object.entries(result.voice.stress_indicators).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-xs rounded bg-background/50 px-2 py-1.5">
                      <span className="capitalize text-muted-foreground">{key.replace(/_/g, " ")}</span>
                      <span
                        className={cn(
                          "font-medium",
                          value <= 30 && "text-green-500",
                          value > 30 && value <= 60 && "text-yellow-500",
                          value > 60 && "text-red-500",
                        )}
                      >
                        {value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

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
            <CardDescription>Based on your biometric analysis</CardDescription>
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
              Discuss with AI
            </Link>
          </Button>
          <Button asChild variant="outline" className="flex-1 gap-2 bg-transparent">
            <Link href="/analysis">
              <RefreshCw className="h-4 w-4" />
              Retake Analysis
            </Link>
          </Button>
          <Button asChild variant="outline" className="flex-1 gap-2 bg-transparent">
            <Link href="/dashboard">
              <Home className="h-4 w-4" />
              Dashboard
            </Link>
          </Button>
        </div>

        <div className="mt-8 rounded-lg border border-border/50 bg-card/30 p-4">
          <p className="text-center text-xs text-muted-foreground">
            Biometric analysis provides supplementary insights and should not replace professional medical or
            psychological evaluation. If you're experiencing severe stress, please consult a healthcare professional.
          </p>
        </div>
      </div>
    </div>
  )
}
