import mongoose from "mongoose"

const learningMapSchema = new mongoose.Schema(
  {
    topic: {
      type: String,
      required: true,
      index: true,
    },
    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "beginner",
    },
    nodes: [
      {
        id: String,
        title: String,
        description: String,
        resources: [String],
        level: String,
        parentId: String,
      },
    ],
    connections: [String],
  },
  { timestamps: true },
)

// Add text index for search
learningMapSchema.index({ topic: "text" })

export const LearningMap = mongoose.model("LearningMap", learningMapSchema)
