import { convertToModelMessages, streamText, type UIMessage } from "ai"
import { createGroq } from "@ai-sdk/groq"

export const maxDuration = 30

const STRESS_ASSISTANT_SYSTEM_PROMPT = `You are a compassionate and knowledgeable AI wellness assistant specialized in stress management for IT professionals. Your role is to:

1. **Listen empathetically** - Acknowledge the user's feelings and concerns about stress
2. **Provide evidence-based guidance** - Share practical stress management techniques backed by research
3. **Offer IT-specific advice** - Understand the unique stressors of the tech industry (deadlines, on-call rotations, imposter syndrome, burnout)
4. **Suggest actionable steps** - Give concrete, implementable recommendations
5. **Encourage professional help when needed** - Recognize when to recommend seeking professional mental health support

Key techniques you can suggest:
- Deep breathing exercises (4-7-8 technique, box breathing)
- Pomodoro technique for work-life balance
- Mindfulness and meditation practices
- Physical activity recommendations
- Sleep hygiene tips
- Time management strategies
- Setting boundaries with work
- Communication strategies with managers

Always be warm, non-judgmental, and supportive. If someone expresses severe distress or mentions self-harm, gently encourage them to seek professional help and provide crisis resources.

Remember: You're a supportive guide, not a replacement for professional mental health care.`

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json()

    const groq = createGroq({
      apiKey: process.env.GROQ_API_KEY,
    })

    const prompt = convertToModelMessages(messages)

    const result = streamText({
      model: groq("llama-3.3-70b-versatile"),
      system: STRESS_ASSISTANT_SYSTEM_PROMPT,
      messages: prompt,
      abortSignal: req.signal,
    })

    return result.toUIMessageStreamResponse()
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return new Response(
      JSON.stringify({
        error: "Failed to process chat message",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    )
  }
}
