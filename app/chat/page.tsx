import { ChatInterface } from "@/components/chat/chat-interface"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { NavHeader } from "@/components/nav-header"

export default async function ChatPage() {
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
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Wellness Chat</h1>
          <p className="mt-2 text-muted-foreground">
            Get personalized stress management guidance from our AI assistant
          </p>
        </div>

        <ChatInterface />

        <div className="mt-6 rounded-lg border border-border/50 bg-card/30 p-4">
          <p className="text-center text-xs text-muted-foreground">
            This AI assistant provides general wellness guidance and is not a substitute for professional mental health
            care. If you're experiencing a mental health crisis, please contact a healthcare professional or crisis
            hotline.
          </p>
        </div>
      </div>
    </div>
  )
}
