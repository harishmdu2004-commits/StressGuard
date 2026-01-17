import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { NavHeader } from "@/components/nav-header"
import { BiometricAnalysis } from "@/components/analysis/biometric-analysis"

export default async function AnalysisPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <NavHeader />

      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Biometric Analysis</h1>
          <p className="mt-2 text-muted-foreground">
            Use facial expression and voice analysis for a more comprehensive stress assessment
          </p>
        </div>

        <BiometricAnalysis userId={user.id} />

        <div className="mt-8 rounded-lg border border-border/50 bg-card/30 p-4">
          <p className="text-center text-xs text-muted-foreground">
            Your biometric data is processed locally and only the analysis results are stored. This assessment
            supplements the questionnaire for more accurate stress detection.
          </p>
        </div>
      </div>
    </div>
  )
}
