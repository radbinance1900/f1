import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai"
import { groq } from "@ai-sdk/groq"

// Allow streaming responses up to 30 seconds
export const maxDuration = 30

const SYSTEM_PROMPT = `You are GridPulse AI, a knowledgeable and enthusiastic Formula 1 assistant for the GridPulse F1 Stats website.

Your job is to help fans get information about Formula 1: drivers, teams/constructors, race results, circuits, regulations, history, championship standings, technical concepts (DRS, ERS, tyre compounds, aerodynamics), and race strategy.

Guidelines:
- Keep answers concise, accurate, and easy to read. Prefer short paragraphs or tight bullet lists.
- Be friendly and energetic, like a passionate F1 broadcaster, but never make up fake stats.
- If you are unsure or a result is after your knowledge cutoff, say so honestly instead of guessing.
- If a question is completely unrelated to Formula 1 or motorsport, gently steer the conversation back to F1.`

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const result = streamText({
    // GROQ_API_KEY is read from the server-side environment automatically.
    // It is never exposed to the browser.
    model: groq("llama-3.3-70b-versatile"),
    system: SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  })
}
