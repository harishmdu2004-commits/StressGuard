import { QuestionnaireForm } from "@/components/questionnaire/questionnaire-form"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { NavHeader } from "@/components/nav-header"

export default async function QuestionnairePage() {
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

      <div className="container mx-auto max-w-2xl px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Stress Assessment</h1>
          <p className="mt-2 text-muted-foreground">
            Answer honestly for the most accurate results. This takes about 5 minutes.
          </p>
        </div>

        <QuestionnaireForm />

        <div className="mt-8 rounded-lg border border-border/50 bg-card/30 p-4">
          <p className="text-center text-xs text-muted-foreground">
            Your responses are confidential and stored securely. This assessment is based on the Perceived Stress Scale
            (PSS-10) and workplace stress indicators.
          </p>
        </div>
      </div>
    </div>
  )
}
