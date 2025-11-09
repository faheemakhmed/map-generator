import type { ObjectId } from "mongodb"
import { getDb } from "@/lib/db"

export interface TopicNode {
  id: string
  label: string
  description?: string
  level: "main" | "sub" | "detail"
  children?: string[]
}

export interface LearningMap {
  _id?: ObjectId
  id: string
  topic: string
  depth: "beginner" | "intermediate" | "advanced"
  mapData: TopicNode[]
  userId?: string
  createdAt: Date
  updatedAt: Date
  views: number
  shared: boolean
}

const COLLECTION_NAME = "learning-maps"

export async function createLearningMap(
  data: Omit<LearningMap, "_id" | "updatedAt" | "views" | "id">,
): Promise<LearningMap> {
  const db = await getDb()
  const collection = db.collection<LearningMap>(COLLECTION_NAME)

  const id = `map_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  const now = new Date()

  const newMap: LearningMap = {
    ...data,
    id,
    updatedAt: now,
    views: 0,
    shared: data.shared || false,
  }

  const result = await collection.insertOne(newMap as any)

  return { ...newMap, _id: result.insertedId }
}

export async function getLearningMapById(id: string): Promise<LearningMap | null> {
  const db = await getDb()
  const collection = db.collection<LearningMap>(COLLECTION_NAME)

  return collection.findOne({ id })
}

export async function getLearningMapsByTopic(topic: string, limit = 10): Promise<LearningMap[]> {
  const db = await getDb()
  const collection = db.collection<LearningMap>(COLLECTION_NAME)

  return collection
    .find({ topic: { $regex: topic, $options: "i" } })
    .sort({ createdAt: -1 })
    .limit(limit)
    .toArray()
}

export async function getLearningMapsByUser(userId: string, limit = 20): Promise<LearningMap[]> {
  const db = await getDb()
  const collection = db.collection<LearningMap>(COLLECTION_NAME)

  return collection.find({ userId }).sort({ createdAt: -1 }).limit(limit).toArray()
}

export async function updateLearningMap(
  id: string,
  updates: Partial<Omit<LearningMap, "_id" | "id" | "createdAt">>,
): Promise<LearningMap | null> {
  const db = await getDb()
  const collection = db.collection<LearningMap>(COLLECTION_NAME)

  const result = await collection.findOneAndUpdate(
    { id },
    {
      $set: {
        ...updates,
        updatedAt: new Date(),
      },
    },
    { returnDocument: "after" },
  )

  return result.value || null
}

export async function deleteLearningMap(id: string): Promise<boolean> {
  const db = await getDb()
  const collection = db.collection<LearningMap>(COLLECTION_NAME)

  const result = await collection.deleteOne({ id })
  return result.deletedCount > 0
}

export async function incrementMapViews(id: string): Promise<LearningMap | null> {
  const db = await getDb()
  const collection = db.collection<LearningMap>(COLLECTION_NAME)

  const result = await collection.findOneAndUpdate({ id }, { $inc: { views: 1 } }, { returnDocument: "after" })

  return result.value || null
}

export async function ensureIndexes(): Promise<void> {
  const db = await getDb()
  const collection = db.collection(COLLECTION_NAME)

  // Create indexes for better query performance
  await collection.createIndex({ topic: 1 })
  await collection.createIndex({ userId: 1 })
  await collection.createIndex({ createdAt: -1 })
  await collection.createIndex({ shared: 1 })
  await collection.createIndex({ id: 1 }, { unique: true })
}
