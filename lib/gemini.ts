import { GoogleGenerativeAI } from "@google/generative-ai"

const GEMINI_API_KEY = process.env.GEMINI_API_KEY

if (!GEMINI_API_KEY) {
  console.warn("GEMINI_API_KEY is not set. Please configure it in your environment variables.")
}

const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null

export interface TopicNode {
  id: string
  label: string
  description?: string
  level: "main" | "sub" | "detail"
  children?: string[]
}

export async function generateLearningMapWithGemini(
  topic: string,
  depth: "beginner" | "intermediate" | "advanced",
): Promise<TopicNode[]> {
  if (!genAI) {
    console.warn("Gemini API not configured. Using sample data.")
    return generateSampleMap(topic, depth)
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" })

    const depthInstructions = {
      beginner:
        "Create a simple, easy-to-understand breakdown suitable for beginners. Include 3 main subtopics with 2 detail concepts each.",
      intermediate:
        "Create a balanced breakdown with good depth. Include 4 main subtopics with 2-3 detail concepts each.",
      advanced:
        "Create an in-depth breakdown suitable for advanced learners. Include 5 main subtopics with 3-4 detail concepts each.",
    }

    const prompt = `Generate a hierarchical learning map for the topic: "${topic}"
    
Level: ${depth}
Instructions: ${depthInstructions[depth]}

You must respond with ONLY a valid JSON array (no markdown, no code blocks, just raw JSON) with this exact structure:
[
  {
    "id": "1",
    "label": "Main Topic Name",
    "description": "Brief description",
    "level": "main",
    "children": ["2", "3", "4"]
  },
  {
    "id": "2",
    "label": "Subtopic 1",
    "description": "Brief description",
    "level": "sub",
    "children": ["5", "6"]
  },
  ...more nodes...
]

Requirements:
- Start with exactly one main node (level: "main")
- Create subtopic nodes (level: "sub") 
- Create detail nodes (level: "detail")
- Every node must have: id (unique string), label (meaningful name), level (main/sub/detail)
- Subtopic and detail nodes should have descriptions
- Main node should link to all subtopic IDs in children array
- Subtopic nodes should link to their detail node IDs in children array
- Use simple, clear language
- IDs should be simple numbers as strings ("1", "2", "3", etc.)

Generate the learning map now:`

    const result = await model.generateContent(prompt)
    const responseText = result.response.text()

    // Extract JSON from the response (remove any markdown formatting if present)
    const jsonMatch = responseText.match(/\[[\s\S]*\]/)
    if (!jsonMatch) {
      console.error("Could not extract JSON from Gemini response:", responseText)
      return generateSampleMap(topic, depth)
    }

    const mapData = JSON.parse(jsonMatch[0]) as TopicNode[]

    // Validate the structure
    if (!Array.isArray(mapData) || mapData.length === 0) {
      console.error("Invalid map data structure from Gemini")
      return generateSampleMap(topic, depth)
    }

    return mapData
  } catch (error) {
    console.error("Error calling Gemini API:", error)
    return generateSampleMap(topic, depth)
  }
}

function generateSampleMap(topic: string, depth: "beginner" | "intermediate" | "advanced"): TopicNode[] {
  const depthLevels = {
    beginner: 3,
    intermediate: 4,
    advanced: 5,
  }

  const numSubtopics = depthLevels[depth]
  const nodes: TopicNode[] = []

  // Main topic node
  const mainNode: TopicNode = {
    id: "1",
    label: topic,
    description: `Comprehensive overview of ${topic}`,
    level: "main",
    children: [],
  }

  let nodeId = 2
  const childIds: string[] = []

  // Generate subtopic nodes
  for (let i = 0; i < numSubtopics; i++) {
    const subtopicId = nodeId.toString()
    childIds.push(subtopicId)

    const subtopicNode: TopicNode = {
      id: subtopicId,
      label: `Key Aspect ${i + 1}: ${getAspectName(topic, i)}`,
      description: `Understanding ${getAspectName(topic, i).toLowerCase()}`,
      level: "sub",
      children: [],
    }

    nodeId++

    // Generate detail nodes for this subtopic
    const detailCount = depth === "beginner" ? 2 : depth === "intermediate" ? 3 : 4
    for (let j = 0; j < detailCount; j++) {
      const detailId = nodeId.toString()
      subtopicNode.children!.push(detailId)

      const detailNode: TopicNode = {
        id: detailId,
        label: `${getAspectName(topic, i)} - Detail ${j + 1}`,
        level: "detail",
      }

      nodes.push(detailNode)
      nodeId++
    }

    nodes.push(subtopicNode)
  }

  mainNode.children = childIds
  nodes.unshift(mainNode)

  return nodes
}

function getAspectName(topic: string, index: number): string {
  const aspects: { [key: string]: string[] } = {
    default: ["Fundamentals", "Applications", "Concepts", "Practice", "Advanced Topics"],
  }

  const topicAspects = aspects[topic.toLowerCase()] || aspects.default
  return topicAspects[index % topicAspects.length]
}
