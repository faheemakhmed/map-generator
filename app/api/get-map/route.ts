import { type NextRequest, NextResponse } from "next/server"
import { getLearningMapById, getLearningMapsByTopic, incrementMapViews } from "@/lib/models/learning-map"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const mapId = searchParams.get("mapId")
    const topic = searchParams.get("topic")

    if (!mapId && !topic) {
      return NextResponse.json({ error: "Either mapId or topic is required" }, { status: 400 })
    }

    let learningMap

    if (mapId) {
      learningMap = await getLearningMapById(mapId)
      if (learningMap) {
        await incrementMapViews(mapId)
      }
    } else if (topic) {
      const maps = await getLearningMapsByTopic(topic, 1)
      learningMap = maps[0] || null
    }

    if (!learningMap) {
      return NextResponse.json({ error: "Learning map not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: learningMap,
    })
  } catch (error) {
    console.error("Error in get-map route:", error)
    return NextResponse.json({ error: "Failed to retrieve learning map" }, { status: 500 })
  }
}
