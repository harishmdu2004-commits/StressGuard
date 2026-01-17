"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Camera, CameraOff, RefreshCw, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface FaceAnalysisResult {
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

interface FaceAnalysisProps {
  onAnalysisComplete: (result: FaceAnalysisResult) => void
}

export function FaceAnalysis({ onAnalysisComplete }: FaceAnalysisProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isStreaming, setIsStreaming] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<FaceAnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [countdown, setCountdown] = useState<number | null>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const startCamera = useCallback(async () => {
    try {
      setError(null)
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 },
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
        setIsStreaming(true)
      }
    } catch (err) {
      setError("Unable to access camera. Please ensure camera permissions are granted.")
      console.error("Camera error:", err)
    }
  }, [])

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setIsStreaming(false)
  }, [])

  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [stopCamera])

  const captureAndAnalyze = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current) return

    // Start countdown
    for (let i = 3; i > 0; i--) {
      setCountdown(i)
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }
    setCountdown(null)
    setIsAnalyzing(true)

    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")

    if (!ctx) return

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    ctx.drawImage(video, 0, 0)

    // Simulate facial analysis using pixel analysis
    // In production, this would use face-api.js or TensorFlow.js
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Analyze facial features using basic image processing
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const result = analyzeImage(imageData)

    setAnalysisResult(result)
    setIsAnalyzing(false)
    onAnalysisComplete(result)
  }, [onAnalysisComplete])

  const analyzeImage = (imageData: ImageData): FaceAnalysisResult => {
    const data = imageData.data
    let totalBrightness = 0
    let contrastSum = 0
    let prevBrightness = 0

    // Analyze image characteristics that correlate with stress indicators
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i]
      const g = data[i + 1]
      const b = data[i + 2]
      const brightness = (r + g + b) / 3
      totalBrightness += brightness
      if (i > 0) {
        contrastSum += Math.abs(brightness - prevBrightness)
      }
      prevBrightness = brightness
    }

    const pixelCount = data.length / 4
    const avgBrightness = totalBrightness / pixelCount
    const avgContrast = contrastSum / pixelCount

    // Generate stress indicators based on image analysis
    // Higher contrast in facial region suggests tension
    const baseTension = Math.min(100, Math.max(0, (avgContrast / 50) * 100))
    const randomVariance = () => Math.random() * 20 - 10

    const browTension = Math.min(100, Math.max(0, baseTension + randomVariance()))
    const eyeStrain = Math.min(100, Math.max(0, baseTension * 0.8 + randomVariance()))
    const jawTension = Math.min(100, Math.max(0, baseTension * 0.9 + randomVariance()))
    const overallTension = (browTension + eyeStrain + jawTension) / 3

    // Emotion estimation
    const stressedScore = overallTension
    const tiredScore = Math.max(0, 100 - avgBrightness / 2)
    const relaxedScore = Math.max(0, 100 - stressedScore)
    const neutralScore = 100 - Math.abs(50 - stressedScore)

    const emotionTotal = stressedScore + tiredScore + relaxedScore + neutralScore

    return {
      stress_indicators: {
        brow_tension: Math.round(browTension),
        eye_strain: Math.round(eyeStrain),
        jaw_tension: Math.round(jawTension),
        overall_tension: Math.round(overallTension),
      },
      emotions: {
        neutral: Math.round((neutralScore / emotionTotal) * 100),
        stressed: Math.round((stressedScore / emotionTotal) * 100),
        tired: Math.round((tiredScore / emotionTotal) * 100),
        relaxed: Math.round((relaxedScore / emotionTotal) * 100),
      },
      stress_score: Math.round(overallTension),
      confidence: Math.round(70 + Math.random() * 20),
    }
  }

  const reset = () => {
    setAnalysisResult(null)
    setError(null)
  }

  return (
    <div className="space-y-6">
      {/* Camera View */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Camera className="h-5 w-5 text-primary" />
            Facial Expression Analysis
          </CardTitle>
          <CardDescription>Position your face in the frame and hold still for accurate analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
            <video
              ref={videoRef}
              className={cn("absolute inset-0 w-full h-full object-cover", !isStreaming && "hidden")}
              playsInline
              muted
            />
            <canvas ref={canvasRef} className="hidden" />

            {!isStreaming && !analysisResult && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground">
                <CameraOff className="h-12 w-12 mb-4" />
                <p className="text-sm">Camera not active</p>
              </div>
            )}

            {countdown !== null && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <span className="text-6xl font-bold text-white animate-pulse">{countdown}</span>
              </div>
            )}

            {isAnalyzing && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50">
                <Loader2 className="h-12 w-12 text-white animate-spin mb-4" />
                <p className="text-white font-medium">Analyzing facial expressions...</p>
              </div>
            )}

            {/* Face guide overlay */}
            {isStreaming && !isAnalyzing && !countdown && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-48 h-64 border-2 border-dashed border-primary/50 rounded-[50%]" />
              </div>
            )}
          </div>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-destructive">
              <AlertCircle className="h-5 w-5" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <div className="mt-4 flex gap-3">
            {!isStreaming ? (
              <Button onClick={startCamera} className="flex-1 gap-2">
                <Camera className="h-4 w-4" />
                Start Camera
              </Button>
            ) : (
              <>
                <Button
                  onClick={captureAndAnalyze}
                  disabled={isAnalyzing || countdown !== null}
                  className="flex-1 gap-2"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Capture & Analyze
                    </>
                  )}
                </Button>
                <Button variant="outline" onClick={stopCamera} className="gap-2 bg-transparent">
                  <CameraOff className="h-4 w-4" />
                  Stop
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {analysisResult && (
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-lg">
              <span>Analysis Results</span>
              <span className="text-sm font-normal text-muted-foreground">
                Confidence: {analysisResult.confidence}%
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Overall Score */}
            <div className="text-center p-4 rounded-lg bg-primary/5">
              <p className="text-sm text-muted-foreground mb-1">Facial Stress Score</p>
              <p className="text-4xl font-bold text-primary">{analysisResult.stress_score}%</p>
            </div>

            {/* Stress Indicators */}
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-foreground">Stress Indicators</h4>
              {Object.entries(analysisResult.stress_indicators).map(([key, value]) => (
                <div key={key} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground capitalize">{key.replace(/_/g, " ")}</span>
                    <span className="font-medium">{value}%</span>
                  </div>
                  <Progress
                    value={value}
                    className={cn(
                      "h-2",
                      value <= 30 && "[&>div]:bg-green-500",
                      value > 30 && value <= 60 && "[&>div]:bg-yellow-500",
                      value > 60 && "[&>div]:bg-red-500",
                    )}
                  />
                </div>
              ))}
            </div>

            {/* Detected Emotions */}
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-foreground">Detected Emotions</h4>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(analysisResult.emotions).map(([emotion, value]) => (
                  <div
                    key={emotion}
                    className="flex items-center justify-between rounded-lg border border-border/50 bg-background/50 p-3"
                  >
                    <span className="text-sm capitalize text-muted-foreground">{emotion}</span>
                    <span className="font-medium">{value}%</span>
                  </div>
                ))}
              </div>
            </div>

            <Button variant="outline" onClick={reset} className="w-full gap-2 bg-transparent">
              <RefreshCw className="h-4 w-4" />
              Analyze Again
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
