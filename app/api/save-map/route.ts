import { type NextRequest, NextResponse } from "next/server"
import { createLearningMap } from "@/lib/models/learning-map"
import type { TopicNode } from "@/lib/models/learning-map"

interface SaveMapRequest {
  topic: string
  depth: "beginner" | "intermediate" | "advanced"
  mapData: TopicNode[]
  userId?: string
}

export async function POST(request: NextRequest) {
  try {
    const body: SaveMapRequest = await request.json()
    const { topic, depth, mapData, userId } = body

    if (!topic || !mapData || mapData.length === 0) {
      return NextResponse.json({ error: "Topic and mapData are required" }, { status: 400 })
    }

    const savedMap = await createLearningMap({
      topic,
      depth,
      mapData,
      userId,
      createdAt: new Date(),
    })

    return NextResponse.json({
      success: true,
      mapId: savedMap.id,
      message: "Learning map saved successfully",
    })
  } catch (error) {
    console.error("Error in save-map route:", error)
    return NextResponse.json({ error: "Failed to save learning map" }, { status: 500 })
  }
}
