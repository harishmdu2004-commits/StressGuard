"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { FaceAnalysis } from "./face-analysis"
import { VoiceAnalysis } from "./voice-analysis"
import { createClient } from "@/lib/supabase/client"
import { Camera, Mic, CheckCircle2, ArrowRight, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface FaceResult {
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

interface VoiceResult {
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

interface BiometricAnalysisProps {
  userId: string
}

export function BiometricAnalysis({ userId }: BiometricAnalysisProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("face")
  const [faceResult, setFaceResult] = useState<FaceResult | null>(null)
  const [voiceResult, setVoiceResult] = useState<VoiceResult | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const hasBothResults = faceResult && voiceResult

  const calculateCombinedScore = () => {
    if (!faceResult || !voiceResult) return null

    // Weighted average: face 40%, voice 60%
    const faceWeight = 0.4
    const voiceWeight = 0.6

    const combinedScore = Math.round(faceResult.stress_score * faceWeight + voiceResult.stress_score * voiceWeight)

    const combinedConfidence = Math.round((faceResult.confidence + voiceResult.confidence) / 2)

    return { score: combinedScore, confidence: combinedConfidence }
  }

  const getStressLevel = (score: number): string => {
    if (score <= 25) return "low"
    if (score <= 50) return "moderate"
    if (score <= 75) return "high"
    return "severe"
  }

  const handleSaveResults = async () => {
    if (!hasBothResults) return

    setIsSaving(true)

    try {
      const combined = calculateCombinedScore()
      if (!combined) return

      const supabase = createClient()

      await supabase.from("stress_results").insert({
        user_id: userId,
        score: combined.score,
        level: getStressLevel(combined.score),
        face_analysis: faceResult,
        voice_analysis: voiceResult,
        category_scores: {
          face: faceResult.stress_score,
          voice: voiceResult.stress_score,
        },
      })

      // Store combined result for results page
      sessionStorage.setItem(
        "biometricResult",
        JSON.stringify({
          face: faceResult,
          voice: voiceResult,
          combined: combined,
          level: getStressLevel(combined.score),
        }),
      )

      router.push("/analysis/results")
    } catch (error) {
      console.error("Error saving results:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const combined = calculateCombinedScore()

  return (
    <div className="space-y-6">
      {/* Progress Indicators */}
      <div className="flex justify-center gap-4">
        <div
          className={cn(
            "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
            faceResult
              ? "bg-green-500/10 text-green-600"
              : activeTab === "face"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground",
          )}
        >
          {faceResult ? <CheckCircle2 className="h-4 w-4" /> : <Camera className="h-4 w-4" />}
          Face Analysis
        </div>
        <div
          className={cn(
            "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
            voiceResult
              ? "bg-green-500/10 text-green-600"
              : activeTab === "voice"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground",
          )}
        >
          {voiceResult ? <CheckCircle2 className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          Voice Analysis
        </div>
      </div>

      {/* Analysis Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="face" className="gap-2">
            <Camera className="h-4 w-4" />
            Face
          </TabsTrigger>
          <TabsTrigger value="voice" className="gap-2">
            <Mic className="h-4 w-4" />
            Voice
          </TabsTrigger>
        </TabsList>
        <TabsContent value="face" className="mt-6">
          <FaceAnalysis
            onAnalysisComplete={(result) => {
              setFaceResult(result)
              if (!voiceResult) {
                setActiveTab("voice")
              }
            }}
          />
        </TabsContent>
        <TabsContent value="voice" className="mt-6">
          <VoiceAnalysis
            onAnalysisComplete={(result) => {
              setVoiceResult(result)
              if (!faceResult) {
                setActiveTab("face")
              }
            }}
          />
        </TabsContent>
      </Tabs>

      {/* Combined Results Preview */}
      {hasBothResults && combined && (
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              Analysis Complete
            </CardTitle>
            <CardDescription>Both facial and voice analyses have been completed</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-lg bg-background/50">
                <p className="text-xs text-muted-foreground mb-1">Face Score</p>
                <p className="text-2xl font-bold text-foreground">{faceResult.stress_score}%</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-background/50">
                <p className="text-xs text-muted-foreground mb-1">Voice Score</p>
                <p className="text-2xl font-bold text-foreground">{voiceResult.stress_score}%</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-primary/10">
                <p className="text-xs text-muted-foreground mb-1">Combined</p>
                <p className="text-2xl font-bold text-primary">{combined.score}%</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Overall Stress Level</span>
                <span
                  className={cn(
                    "font-medium capitalize",
                    combined.score <= 25 && "text-green-500",
                    combined.score > 25 && combined.score <= 50 && "text-yellow-500",
                    combined.score > 50 && combined.score <= 75 && "text-orange-500",
                    combined.score > 75 && "text-red-500",
                  )}
                >
                  {getStressLevel(combined.score)}
                </span>
              </div>
              <Progress
                value={combined.score}
                className={cn(
                  "h-3",
                  combined.score <= 25 && "[&>div]:bg-green-500",
                  combined.score > 25 && combined.score <= 50 && "[&>div]:bg-yellow-500",
                  combined.score > 50 && combined.score <= 75 && "[&>div]:bg-orange-500",
                  combined.score > 75 && "[&>div]:bg-red-500",
                )}
              />
            </div>

            <Button onClick={handleSaveResults} disabled={isSaving} className="w-full gap-2">
              {isSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving Results...
                </>
              ) : (
                <>
                  View Full Results
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
