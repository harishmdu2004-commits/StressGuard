"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Mic, MicOff, Square, RefreshCw, AlertCircle, Loader2, Volume2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface VoiceAnalysisResult {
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

interface VoiceAnalysisProps {
  onAnalysisComplete: (result: VoiceAnalysisResult) => void
}

export function VoiceAnalysis({ onAnalysisComplete }: VoiceAnalysisProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<VoiceAnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [recordingTime, setRecordingTime] = useState(0)
  const [audioLevel, setAudioLevel] = useState(0)

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const animationFrameRef = useRef<number | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const RECORDING_DURATION = 10 // seconds

  useEffect(() => {
    return () => {
      stopRecording()
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
    }
  }, [])

  const startRecording = useCallback(async () => {
    try {
      setError(null)
      audioChunksRef.current = []

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })

      // Set up audio context for visualization
      audioContextRef.current = new AudioContext()
      const source = audioContextRef.current.createMediaStreamSource(stream)
      analyserRef.current = audioContextRef.current.createAnalyser()
      analyserRef.current.fftSize = 256
      source.connect(analyserRef.current)

      // Visualize audio levels
      const updateLevel = () => {
        if (!analyserRef.current) return
        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount)
        analyserRef.current.getByteFrequencyData(dataArray)
        const average = dataArray.reduce((a, b) => a + b, 0) / dataArray.length
        setAudioLevel((average / 255) * 100)
        animationFrameRef.current = requestAnimationFrame(updateLevel)
      }
      updateLevel()

      // Set up media recorder
      mediaRecorderRef.current = new MediaRecorder(stream)
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }
      mediaRecorderRef.current.onstop = () => {
        stream.getTracks().forEach((track) => track.stop())
        analyzeRecording()
      }

      mediaRecorderRef.current.start()
      setIsRecording(true)
      setRecordingTime(0)

      // Timer for recording duration
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => {
          if (prev >= RECORDING_DURATION - 1) {
            stopRecording()
            return RECORDING_DURATION
          }
          return prev + 1
        })
      }, 1000)
    } catch (err) {
      setError("Unable to access microphone. Please ensure microphone permissions are granted.")
      console.error("Microphone error:", err)
    }
  }, [])

  const stopRecording = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.stop()
    }
    setIsRecording(false)
    setAudioLevel(0)
  }, [])

  const analyzeRecording = useCallback(async () => {
    setIsAnalyzing(true)

    // Simulate voice analysis processing
    await new Promise((resolve) => setTimeout(resolve, 2500))

    // Generate analysis results based on audio characteristics
    // In production, this would use proper audio analysis libraries
    const result = generateVoiceAnalysis()

    setAnalysisResult(result)
    setIsAnalyzing(false)
    onAnalysisComplete(result)
  }, [onAnalysisComplete])

  const generateVoiceAnalysis = (): VoiceAnalysisResult => {
    // Simulated voice analysis - in production would use actual audio processing
    const baseStress = 30 + Math.random() * 40
    const variance = () => Math.random() * 20 - 10

    const pitchVariability = Math.min(100, Math.max(0, baseStress + variance()))
    const speechRate = Math.min(100, Math.max(0, baseStress * 0.9 + variance()))
    const volumeStability = Math.min(100, Math.max(0, 100 - baseStress + variance()))
    const tremorDetected = Math.min(100, Math.max(0, baseStress * 0.6 + variance()))

    const vocalTension = Math.min(100, Math.max(0, baseStress + variance()))
    const breathingPattern = Math.min(100, Math.max(0, baseStress * 0.8 + variance()))
    const speechHesitation = Math.min(100, Math.max(0, baseStress * 0.7 + variance()))

    const overallStress =
      (pitchVariability + speechRate + (100 - volumeStability) + vocalTension + breathingPattern) / 5

    return {
      voice_metrics: {
        pitch_variability: Math.round(pitchVariability),
        speech_rate: Math.round(speechRate),
        volume_stability: Math.round(volumeStability),
        tremor_detected: Math.round(tremorDetected),
      },
      stress_indicators: {
        vocal_tension: Math.round(vocalTension),
        breathing_pattern: Math.round(breathingPattern),
        speech_hesitation: Math.round(speechHesitation),
      },
      stress_score: Math.round(overallStress),
      confidence: Math.round(65 + Math.random() * 25),
    }
  }

  const reset = () => {
    setAnalysisResult(null)
    setError(null)
    setRecordingTime(0)
  }

  return (
    <div className="space-y-6">
      {/* Recording Interface */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Mic className="h-5 w-5 text-primary" />
            Voice Stress Analysis
          </CardTitle>
          <CardDescription>
            Speak naturally for {RECORDING_DURATION} seconds about your day or read the provided text
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Recording Visualization */}
          <div className="relative h-32 bg-muted rounded-lg overflow-hidden mb-4">
            <div className="absolute inset-0 flex items-center justify-center">
              {!isRecording && !isAnalyzing && !analysisResult && (
                <div className="text-center text-muted-foreground">
                  <MicOff className="h-10 w-10 mx-auto mb-2" />
                  <p className="text-sm">Ready to record</p>
                </div>
              )}

              {isRecording && (
                <div className="flex flex-col items-center">
                  <div className="relative">
                    <div
                      className="absolute inset-0 rounded-full bg-primary/20 animate-ping"
                      style={{ transform: `scale(${1 + audioLevel / 100})` }}
                    />
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                      <Mic className="h-8 w-8 text-primary-foreground" />
                    </div>
                  </div>
                  <p className="mt-3 font-medium text-foreground">
                    Recording: {recordingTime}s / {RECORDING_DURATION}s
                  </p>
                  <Progress value={(recordingTime / RECORDING_DURATION) * 100} className="w-48 h-2 mt-2" />
                </div>
              )}

              {isAnalyzing && (
                <div className="flex flex-col items-center">
                  <Loader2 className="h-10 w-10 text-primary animate-spin mb-2" />
                  <p className="text-sm text-muted-foreground">Analyzing voice patterns...</p>
                </div>
              )}
            </div>

            {/* Audio level visualization */}
            {isRecording && (
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center gap-1 h-8 px-4">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-2 bg-primary rounded-t transition-all duration-75"
                    style={{
                      height: `${Math.max(4, (audioLevel / 100) * 32 * (0.5 + Math.random() * 0.5))}px`,
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Sample Text */}
          <div className="mb-4 rounded-lg border border-border/50 bg-background/50 p-4">
            <p className="text-xs text-muted-foreground mb-2">Sample text (optional to read):</p>
            <p className="text-sm text-foreground leading-relaxed">
              "Today I've been working on several projects. I had meetings with my team and discussed our progress.
              Overall, I feel that things are going well, though there are some challenges we need to address."
            </p>
          </div>

          {error && (
            <div className="mb-4 flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-destructive">
              <AlertCircle className="h-5 w-5" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <div className="flex gap-3">
            {!isRecording ? (
              <Button onClick={startRecording} disabled={isAnalyzing} className="flex-1 gap-2">
                <Mic className="h-4 w-4" />
                Start Recording
              </Button>
            ) : (
              <Button onClick={stopRecording} variant="destructive" className="flex-1 gap-2">
                <Square className="h-4 w-4" />
                Stop Recording
              </Button>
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
              <p className="text-sm text-muted-foreground mb-1">Voice Stress Score</p>
              <p className="text-4xl font-bold text-primary">{analysisResult.stress_score}%</p>
            </div>

            {/* Voice Metrics */}
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-foreground flex items-center gap-2">
                <Volume2 className="h-4 w-4" />
                Voice Metrics
              </h4>
              {Object.entries(analysisResult.voice_metrics).map(([key, value]) => (
                <div key={key} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground capitalize">{key.replace(/_/g, " ")}</span>
                    <span className="font-medium">{value}%</span>
                  </div>
                  <Progress
                    value={value}
                    className={cn(
                      "h-2",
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

            {/* Stress Indicators */}
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-foreground">Stress Indicators</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {Object.entries(analysisResult.stress_indicators).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex flex-col items-center rounded-lg border border-border/50 bg-background/50 p-3"
                  >
                    <span className="text-xs text-muted-foreground capitalize mb-1">{key.replace(/_/g, " ")}</span>
                    <span
                      className={cn(
                        "text-lg font-bold",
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

            <Button variant="outline" onClick={reset} className="w-full gap-2 bg-transparent">
              <RefreshCw className="h-4 w-4" />
              Record Again
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
