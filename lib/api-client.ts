const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

export async function generateLearningMap(topic: string, depth: "beginner" | "intermediate" | "advanced") {
  const response = await fetch(`${API_BASE_URL}/api/generate-map`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ topic, depth }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "Failed to generate learning map")
  }

  return response.json()
}

export async function saveLearningMap(topic: string, depth: string, mapData: unknown, userId?: string) {
  const response = await fetch(`${API_BASE_URL}/api/save-map`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ topic, depth, mapData, userId }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "Failed to save learning map")
  }

  return response.json()
}

export async function getLearningMap(mapId: string | null, topic: string | null) {
  const params = new URLSearchParams()
  if (mapId) params.append("mapId", mapId)
  if (topic) params.append("topic", topic)

  const response = await fetch(`${API_BASE_URL}/api/get-map?${params}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "Failed to retrieve learning map")
  }

  return response.json()
}
