"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { QUESTIONS, QUESTIONNAIRE_SECTIONS, calculateStressResult } from "@/lib/questionnaire-data"
import { createClient } from "@/lib/supabase/client"
import { ArrowLeft, ArrowRight, Brain, Briefcase, Heart, Activity, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

const SECTION_ICONS = {
  brain: Brain,
  briefcase: Briefcase,
  heart: Heart,
  activity: Activity,
}

export function QuestionnaireForm() {
  const router = useRouter()
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const currentSection = QUESTIONNAIRE_SECTIONS[currentSectionIndex]
  const sectionQuestions = QUESTIONS.filter((q) => q.category === currentSection.id)
  const currentQuestion = sectionQuestions[currentQuestionIndex]

  const totalQuestions = QUESTIONS.length
  const answeredQuestions = Object.keys(answers).length
  const progress = (answeredQuestions / totalQuestions) * 100

  const isLastQuestion = currentQuestionIndex === sectionQuestions.length - 1
  const isLastSection = currentSectionIndex === QUESTIONNAIRE_SECTIONS.length - 1
  const isComplete = isLastQuestion && isLastSection

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: Number.parseInt(value),
    }))
  }

  const handleNext = () => {
    if (!isLastQuestion) {
      setCurrentQuestionIndex((prev) => prev + 1)
    } else if (!isLastSection) {
      setCurrentSectionIndex((prev) => prev + 1)
      setCurrentQuestionIndex(0)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
    } else if (currentSectionIndex > 0) {
      setCurrentSectionIndex((prev) => prev - 1)
      const prevSectionQuestions = QUESTIONS.filter(
        (q) => q.category === QUESTIONNAIRE_SECTIONS[currentSectionIndex - 1].id,
      )
      setCurrentQuestionIndex(prevSectionQuestions.length - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    try {
      const result = calculateStressResult(answers)
      const supabase = createClient()

      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        const { error } = await supabase.from("stress_results").insert({
          user_id: user.id,
          score: result.score,
          stress_level: result.level,
          questionnaire_data: answers,
          category_scores: result.categoryScores,
        })
        
        if (error) {
          console.error("[v0] Database error:", error)
          throw error
        }
      }

      // Store result in sessionStorage for the results page
      sessionStorage.setItem("stressResult", JSON.stringify(result))
      router.push("/questionnaire/results")
    } catch (error) {
      console.error("[v0] Error submitting questionnaire:", error)
      alert("Failed to save your assessment. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const SectionIcon = SECTION_ICONS[currentSection.icon as keyof typeof SECTION_ICONS]
  const hasAnswered = answers[currentQuestion.id] !== undefined

  return (
    <div className="space-y-6">
      {/* Progress Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Question {answeredQuestions + (hasAnswered ? 0 : 1)} of {totalQuestions}
          </span>
          <span className="font-medium text-foreground">{Math.round(progress)}% complete</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Section Indicators */}
      <div className="flex justify-center gap-2">
        {QUESTIONNAIRE_SECTIONS.map((section, index) => {
          const Icon = SECTION_ICONS[section.icon as keyof typeof SECTION_ICONS]
          const isActive = index === currentSectionIndex
          const isCompleted = index < currentSectionIndex

          return (
            <div
              key={section.id}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                isActive && "bg-primary text-primary-foreground",
                isCompleted && "bg-primary/20 text-primary",
                !isActive && !isCompleted && "bg-muted text-muted-foreground",
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{section.title}</span>
            </div>
          )
        })}
      </div>

      {/* Question Card */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <SectionIcon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base font-medium">{currentSection.title}</CardTitle>
              <CardDescription className="text-xs">{currentSection.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-lg font-medium text-foreground leading-relaxed">{currentQuestion.text}</p>

          <RadioGroup
            value={answers[currentQuestion.id]?.toString()}
            onValueChange={handleAnswer}
            className="space-y-3"
          >
            {currentQuestion.options.map((option) => (
              <div key={option.value} className="flex items-center">
                <RadioGroupItem
                  value={option.value.toString()}
                  id={`${currentQuestion.id}-${option.value}`}
                  className="peer sr-only"
                />
                <Label
                  htmlFor={`${currentQuestion.id}-${option.value}`}
                  className={cn(
                    "flex w-full cursor-pointer items-center rounded-lg border border-border/50 bg-background px-4 py-3 text-sm font-medium transition-all",
                    "hover:border-primary/50 hover:bg-primary/5",
                    "peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 peer-data-[state=checked]:text-primary",
                  )}
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentSectionIndex === 0 && currentQuestionIndex === 0}
          className="gap-2 bg-transparent"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous
        </Button>

        {isComplete ? (
          <Button onClick={handleSubmit} disabled={!hasAnswered || isSubmitting} className="gap-2">
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              "View Results"
            )}
          </Button>
        ) : (
          <Button onClick={handleNext} disabled={!hasAnswered} className="gap-2">
            Next
            <ArrowRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  )
}
