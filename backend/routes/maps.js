import express from "express"
import { LearningMap } from "../models/LearningMap.js"
import { generateLearningMap } from "../services/geminiService.js"

const router = express.Router()

// POST /api/generate-map - Generate new learning map
router.post("/generate-map", async (req, res) => {
  try {
    const { topic, level = "beginner" } = req.body

    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return res.status(400).json({ error: "Topic is required" })
    }

    // Generate map using Gemini
    const mapData = await generateLearningMap(topic, level)

    // Save to database
    const learningMap = new LearningMap({
      topic: topic.trim(),
      level,
      nodes: mapData.nodes,
      connections: mapData.connections,
    })

    await learningMap.save()

    res.json({
      _id: learningMap._id,
      topic: learningMap.topic,
      level: learningMap.level,
      nodes: learningMap.nodes,
      connections: learningMap.connections,
      createdAt: learningMap.createdAt,
    })
  } catch (error) {
    console.error("Error generating map:", error)
    res.status(500).json({ error: error.message || "Failed to generate learning map" })
  }
})

// GET /api/map/:id - Get specific map by ID
router.get("/map/:id", async (req, res) => {
  try {
    const map = await LearningMap.findById(req.params.id)
    if (!map) {
      return res.status(404).json({ error: "Map not found" })
    }
    res.json(map)
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch map" })
  }
})

// GET /api/history/recent - Get recent maps (last 10)
router.get("/history/recent", async (req, res) => {
  try {
    const maps = await LearningMap.find().select("topic level createdAt").sort({ createdAt: -1 }).limit(10)

    res.json(maps)
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch history" })
  }
})

// GET /api/history/search - Search maps by topic
router.get("/history/search", async (req, res) => {
  try {
    const { q } = req.query
    if (!q) {
      return res.status(400).json({ error: "Search query required" })
    }

    const maps = await LearningMap.find({ $text: { $search: q } }, { score: { $meta: "textScore" } })
      .select("topic level createdAt")
      .sort({ score: { $meta: "textScore" } })
      .limit(10)

    res.json(maps)
  } catch (error) {
    res.status(500).json({ error: "Search failed" })
  }
})

export default router
