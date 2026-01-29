import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { NavHeader } from "@/components/nav-header"
import { ClipboardList, MessageCircle, Calendar, Brain, Briefcase, Heart, Activity, Camera, Mic } from "lucide-react"
import { cn } from "@/lib/utils"
import { STRESS_LEVEL_INFO, type StressLevel } from "@/lib/questionnaire-data"

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch recent stress results
  const { data: recentResults, error } = await supabase
    .from("stress_results")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(5)

  if (error) {
    console.error("[v0] Error fetching stress results:", error)
  }

  const latestResult = recentResults?.[0]
  const levelInfo = latestResult ? STRESS_LEVEL_INFO[latestResult.stress_level as StressLevel] : null

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <NavHeader />

      <main className="container mx-auto max-w-6xl px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-foreground">Welcome back</h1>
          <p className="text-muted-foreground">{user.email}</p>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
          <Link href="/questionnaire" className="group">
            <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-lg">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <ClipboardList className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">Take Assessment</CardTitle>
                <CardDescription>Complete the stress questionnaire to get your personalized analysis</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/chat" className="group">
            <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-lg">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">Chat with AI</CardTitle>
                <CardDescription>Get personalized stress management advice from our AI assistant</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/analysis" className="group">
            <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-lg">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <div className="flex gap-1">
                    <Camera className="h-4 w-4" />
                    <Mic className="h-4 w-4" />
                  </div>
                </div>
                <CardTitle className="text-lg">Biometric Analysis</CardTitle>
                <CardDescription>Use facial expression and voice analysis for deeper stress insights</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>

        {/* Latest Result */}
        {latestResult && levelInfo ? (
          <Card className="mb-8 border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
            <div
              className={cn(
                "h-1",
                latestResult.stress_level === "low" && "bg-green-500",
                latestResult.stress_level === "medium" && "bg-yellow-500",
                latestResult.stress_level === "high" && "bg-orange-500",
              )}
            />
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Latest Assessment</span>
                <span className="text-sm font-normal text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {new Date(latestResult.created_at).toLocaleDateString()}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      <span className="text-2xl font-bold text-primary">
                        {latestResult.stress_percentage || Math.round((latestResult.questionnaire_score / 72) * 100)}%
                      </span>
                    </div>
                    <div>
                      <p className={cn("text-lg font-semibold", levelInfo.color)}>{levelInfo.title}</p>
                      <p className="text-sm text-muted-foreground">Score: {latestResult.questionnaire_score} / 72</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{levelInfo.description}</p>
                </div>

                {latestResult.category_scores && (
                  <div className="flex-1 grid grid-cols-2 gap-3">
                    {[
                      { key: "pss", label: "Perceived Stress", icon: Brain, max: 20 },
                      { key: "workplace", label: "Workplace", icon: Briefcase, max: 20 },
                      { key: "lifestyle", label: "Lifestyle", icon: Heart, max: 16 },
                      { key: "physical", label: "Physical", icon: Activity, max: 16 },
                    ].map(({ key, label, icon: Icon, max }) => {
                      const score = (latestResult.category_scores as Record<string, number>)[key] || 0
                      const percentage = Math.round((score / max) * 100)
                      return (
                        <div
                          key={key}
                          className="flex items-center gap-2 rounded-lg border border-border/50 bg-background/50 p-3"
                        >
                          <Icon className="h-4 w-4 text-muted-foreground" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-muted-foreground truncate">{label}</p>
                            <p className="text-sm font-medium">{percentage}%</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-border/50">
                <Link href="/questionnaire">
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <ClipboardList className="h-4 w-4" />
                    Take New Assessment
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="mb-8 border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="py-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <ClipboardList className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">No assessments yet</h3>
              <p className="text-muted-foreground mb-4">
                Take your first stress assessment to get personalized insights
              </p>
              <Link href="/questionnaire">
                <Button className="gap-2">
                  <ClipboardList className="h-4 w-4" />
                  Start Assessment
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {/* Assessment History */}
        {recentResults && recentResults.length > 1 && (
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Recent Assessments</CardTitle>
              <CardDescription>Your stress level history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentResults.slice(1).map((result) => {
                  const info = STRESS_LEVEL_INFO[result.stress_level as StressLevel]
                  return (
                    <div
                      key={result.id}
                      className="flex items-center justify-between rounded-lg border border-border/50 bg-background/50 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "h-3 w-3 rounded-full",
                            result.stress_level === "low" && "bg-green-500",
                            result.stress_level === "medium" && "bg-yellow-500",
                            result.stress_level === "high" && "bg-orange-500",
                          )}
                        />
                        <span className={cn("font-medium", info.color)}>{info.title}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{result.stress_percentage || Math.round((result.questionnaire_score / 72) * 100)}%</span>
                        <span>{new Date(result.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
