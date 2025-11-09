import { MongoClient, type Db, type MongoClientOptions } from "mongodb"

let cachedClient: MongoClient | null = null
let cachedDb: Db | null = null

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017"
const DATABASE_NAME = "learning-map-generator"

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable")
}

async function connectToDatabase(): Promise<{ client: MongoClient; db: Db }> {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb }
  }

  const opts: MongoClientOptions = {
    maxPoolSize: 10,
  }

  const client = new MongoClient(MONGODB_URI, opts)
  await client.connect()

  const db = client.db(DATABASE_NAME)

  cachedClient = client
  cachedDb = db

  return { client, db }
}

export async function getDb(): Promise<Db> {
  const { db } = await connectToDatabase()
  return db
}

export async function closeDatabase(): Promise<void> {
  if (cachedClient) {
    await cachedClient.close()
    cachedClient = null
    cachedDb = null
  }
}
