import { type NextRequest, NextResponse } from "next/server"
import { generateLearningMapWithGemini } from "@/lib/gemini"

interface GenerateMapRequest {
  topic: string
  depth: "beginner" | "intermediate" | "advanced"
}

interface TopicNode {
  id: string
  label: string
  description?: string
  level: "main" | "sub" | "detail"
  children?: string[]
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateMapRequest = await request.json()
    const { topic, depth } = body

    if (!topic || !topic.trim()) {
      return NextResponse.json({ error: "Topic is required" }, { status: 400 })
    }

    // Validate depth parameter
    if (!["beginner", "intermediate", "advanced"].includes(depth)) {
      return NextResponse.json({ error: "Invalid depth level" }, { status: 400 })
    }

    // Call Gemini API to generate learning map structure
    const learningMap = await generateLearningMapWithGemini(topic, depth)

    return NextResponse.json({
      success: true,
      data: learningMap,
      topic,
      depth,
      generatedAt: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error in generate-map route:", error)
    return NextResponse.json({ error: "Failed to generate learning map" }, { status: 500 })
  }
}
