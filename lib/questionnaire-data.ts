export interface Question {
  id: string
  text: string
  category: "pss" | "workplace" | "lifestyle" | "physical"
  options: {
    value: number
    label: string
  }[]
}

export const QUESTIONNAIRE_SECTIONS = [
  {
    id: "pss",
    title: "Perceived Stress",
    description: "How often have you felt this way in the last month?",
    icon: "brain",
  },
  {
    id: "workplace",
    title: "Work Environment",
    description: "Questions about your work situation",
    icon: "briefcase",
  },
  {
    id: "lifestyle",
    title: "Lifestyle & Habits",
    description: "Your daily habits and routines",
    icon: "heart",
  },
  {
    id: "physical",
    title: "Physical Symptoms",
    description: "Physical signs you may have noticed",
    icon: "activity",
  },
]

export const QUESTIONS: Question[] = [
  // PSS-10 Questions (Perceived Stress Scale)
  {
    id: "pss1",
    text: "In the last month, how often have you been upset because of something that happened unexpectedly?",
    category: "pss",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Almost Never" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Fairly Often" },
      { value: 4, label: "Very Often" },
    ],
  },
  {
    id: "pss2",
    text: "In the last month, how often have you felt that you were unable to control the important things in your life?",
    category: "pss",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Almost Never" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Fairly Often" },
      { value: 4, label: "Very Often" },
    ],
  },
  {
    id: "pss3",
    text: "In the last month, how often have you felt nervous and stressed?",
    category: "pss",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Almost Never" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Fairly Often" },
      { value: 4, label: "Very Often" },
    ],
  },
  {
    id: "pss4",
    text: "In the last month, how often have you felt confident about your ability to handle your personal problems?",
    category: "pss",
    options: [
      { value: 4, label: "Never" },
      { value: 3, label: "Almost Never" },
      { value: 2, label: "Sometimes" },
      { value: 1, label: "Fairly Often" },
      { value: 0, label: "Very Often" },
    ],
  },
  {
    id: "pss5",
    text: "In the last month, how often have you felt that things were going your way?",
    category: "pss",
    options: [
      { value: 4, label: "Never" },
      { value: 3, label: "Almost Never" },
      { value: 2, label: "Sometimes" },
      { value: 1, label: "Fairly Often" },
      { value: 0, label: "Very Often" },
    ],
  },

  // Workplace Questions
  {
    id: "work1",
    text: "How many hours per week do you typically work?",
    category: "workplace",
    options: [
      { value: 0, label: "Less than 40 hours" },
      { value: 1, label: "40-45 hours" },
      { value: 2, label: "45-50 hours" },
      { value: 3, label: "50-60 hours" },
      { value: 4, label: "More than 60 hours" },
    ],
  },
  {
    id: "work2",
    text: "How often do you work on weekends or during your time off?",
    category: "workplace",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Almost Always" },
    ],
  },
  {
    id: "work3",
    text: "How would you rate your current workload?",
    category: "workplace",
    options: [
      { value: 0, label: "Very manageable" },
      { value: 1, label: "Manageable" },
      { value: 2, label: "Moderate" },
      { value: 3, label: "Heavy" },
      { value: 4, label: "Overwhelming" },
    ],
  },
  {
    id: "work4",
    text: "How often do you participate in on-call or emergency rotations?",
    category: "workplace",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Monthly" },
      { value: 3, label: "Weekly" },
      { value: 4, label: "Multiple times per week" },
    ],
  },
  {
    id: "work5",
    text: "How satisfied are you with your work-life balance?",
    category: "workplace",
    options: [
      { value: 0, label: "Very satisfied" },
      { value: 1, label: "Satisfied" },
      { value: 2, label: "Neutral" },
      { value: 3, label: "Dissatisfied" },
      { value: 4, label: "Very dissatisfied" },
    ],
  },

  // Lifestyle Questions
  {
    id: "life1",
    text: "On average, how many hours of sleep do you get per night?",
    category: "lifestyle",
    options: [
      { value: 0, label: "7-9 hours" },
      { value: 1, label: "6-7 hours" },
      { value: 2, label: "5-6 hours" },
      { value: 3, label: "4-5 hours" },
      { value: 4, label: "Less than 4 hours" },
    ],
  },
  {
    id: "life2",
    text: "How often do you exercise or engage in physical activity?",
    category: "lifestyle",
    options: [
      { value: 0, label: "5+ times per week" },
      { value: 1, label: "3-4 times per week" },
      { value: 2, label: "1-2 times per week" },
      { value: 3, label: "A few times per month" },
      { value: 4, label: "Rarely or never" },
    ],
  },
  {
    id: "life3",
    text: "How would you describe your caffeine consumption?",
    category: "lifestyle",
    options: [
      { value: 0, label: "None" },
      { value: 1, label: "1-2 cups per day" },
      { value: 2, label: "3-4 cups per day" },
      { value: 3, label: "5-6 cups per day" },
      { value: 4, label: "More than 6 cups per day" },
    ],
  },
  {
    id: "life4",
    text: "How often do you take breaks during your workday?",
    category: "lifestyle",
    options: [
      { value: 0, label: "Regular breaks every hour" },
      { value: 1, label: "A few breaks throughout the day" },
      { value: 2, label: "Only lunch break" },
      { value: 3, label: "Rarely" },
      { value: 4, label: "Almost never" },
    ],
  },

  // Physical Symptoms
  {
    id: "phys1",
    text: "How often do you experience headaches?",
    category: "physical",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Daily" },
    ],
  },
  {
    id: "phys2",
    text: "How often do you experience muscle tension (neck, shoulders, back)?",
    category: "physical",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Constantly" },
    ],
  },
  {
    id: "phys3",
    text: "How would you rate your overall energy levels?",
    category: "physical",
    options: [
      { value: 0, label: "Very high" },
      { value: 1, label: "High" },
      { value: 2, label: "Moderate" },
      { value: 3, label: "Low" },
      { value: 4, label: "Very low" },
    ],
  },
  {
    id: "phys4",
    text: "How often do you have trouble falling or staying asleep?",
    category: "physical",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Almost every night" },
    ],
  },
]

export type StressLevel = "low" | "moderate" | "high" | "severe"

export interface StressResult {
  score: number
  maxScore: number
  percentage: number
  level: StressLevel
  categoryScores: {
    pss: number
    workplace: number
    lifestyle: number
    physical: number
  }
}

export function calculateStressResult(answers: Record<string, number>): StressResult {
  const categoryScores = {
    pss: 0,
    workplace: 0,
    lifestyle: 0,
    physical: 0,
  }

  let totalScore = 0
  const maxScore = QUESTIONS.length * 4

  QUESTIONS.forEach((question) => {
    const answer = answers[question.id] ?? 0
    totalScore += answer
    categoryScores[question.category] += answer
  })

  const percentage = Math.round((totalScore / maxScore) * 100)

  let level: StressLevel
  if (percentage <= 25) {
    level = "low"
  } else if (percentage <= 50) {
    level = "moderate"
  } else if (percentage <= 75) {
    level = "high"
  } else {
    level = "severe"
  }

  return {
    score: totalScore,
    maxScore,
    percentage,
    level,
    categoryScores,
  }
}

export const STRESS_LEVEL_INFO: Record<
  StressLevel,
  {
    title: string
    description: string
    color: string
    recommendations: string[]
  }
> = {
  low: {
    title: "Low Stress",
    description:
      "Your stress levels appear to be well-managed. Keep up the good work with your current wellness practices.",
    color: "text-green-600",
    recommendations: [
      "Continue your current healthy habits",
      "Practice preventive stress management",
      "Maintain regular sleep schedule",
      "Stay physically active",
    ],
  },
  moderate: {
    title: "Moderate Stress",
    description:
      "You're experiencing some stress that could benefit from attention. Consider implementing stress reduction techniques.",
    color: "text-yellow-600",
    recommendations: [
      "Try daily breathing exercises (5-10 minutes)",
      "Take regular breaks during work",
      "Establish clear work-life boundaries",
      "Consider speaking with a counselor",
    ],
  },
  high: {
    title: "High Stress",
    description: "Your stress levels are elevated and may be affecting your wellbeing. It's important to take action.",
    color: "text-orange-600",
    recommendations: [
      "Prioritize sleep and rest",
      "Reduce caffeine and stimulants",
      "Practice daily meditation or mindfulness",
      "Speak with a mental health professional",
      "Consider discussing workload with your manager",
    ],
  },
  severe: {
    title: "Severe Stress",
    description:
      "Your stress levels are very high. Please consider seeking professional support to help manage your stress.",
    color: "text-red-600",
    recommendations: [
      "Seek professional mental health support",
      "Talk to your doctor about your symptoms",
      "Take time off if possible",
      "Reach out to trusted friends or family",
      "Consider stress leave or workplace accommodations",
    ],
  },
}
