import { GoogleGenerativeAI } from "@google/generative-ai"

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

export async function generateLearningMap(topic, level = "beginner") {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" })

  const prompt = `You are an expert educational architect. Create a comprehensive learning map for "${topic}" at ${level} level.

CRITICAL: Return ONLY valid JSON, no other text or explanations.

JSON Structure:
{
  "nodes": [
    {
      "id": "unique_short_id",
      "title": "Clear learning topic",
      "description": "1-2 sentence explanation of importance and scope",
      "resources": ["Book: Relevant Title", "Course: Platform Name", "Video: YouTube Channel", "Article: Website"],
      "level": "${level}",
      "parentId": null
    }
  ],
  "connections": ["source_id->target_id"]
}

Requirements:
- Create 6-10 nodes total
- Structure as a logical learning progression
- Start with fundamentals, build to advanced concepts
- Include both theoretical knowledge and practical skills
- Ensure all parentIds reference valid existing nodes or null
- Make connections show prerequisite relationships
- Include diverse resource types (books, videos, courses, articles)
- Focus on actionable learning resources
- Each node id should be short (3-5 chars)
- Connections format: "id1->id2" where id1 is prerequisite of id2`

  try {
    const result = await model.generateContent(prompt)
    const responseText = result.response.text()

    // Extract JSON from response (handle cases where AI wraps it in markdown)
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error("No valid JSON found in response")
    }

    const mapData = JSON.parse(jsonMatch[0])

    // Validate and sanitize data
    if (!Array.isArray(mapData.nodes) || !Array.isArray(mapData.connections)) {
      throw new Error("Invalid map structure")
    }

    // Assign IDs if missing
    mapData.nodes.forEach((node, idx) => {
      if (!node.id) {
        node.id = `node_${idx}`
      }
      if (!node.resources) {
        node.resources = []
      }
    })

    return mapData
  } catch (error) {
    console.error("Gemini API error:", error)
    throw new Error("Failed to generate learning map: " + error.message)
  }
}
