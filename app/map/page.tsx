"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { ReactFlowProvider } from "reactflow"
import LearningMapVisualizer from "@/components/learning-map-visualizer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, Download, Share2, Save } from "lucide-react"
import Link from "next/link"
import { saveLearningMap } from "@/lib/api-client"

interface TopicNode {
  id: string
  label: string
  description?: string
  level: "main" | "sub" | "detail"
  children?: string[]
}

function MapPageContent() {
  const searchParams = useSearchParams()
  const [learningData, setLearningData] = useState<TopicNode[]>([])
  const [topic, setTopic] = useState("")
  const [depth, setDepth] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<string | null>(null)

  useEffect(() => {
    const dataParam = searchParams.get("data")
    const topicParam = searchParams.get("topic")
    const depthParam = searchParams.get("depth")

    if (dataParam) {
      try {
        const parsedData = JSON.parse(decodeURIComponent(dataParam))
        setLearningData(parsedData)
      } catch (error) {
        console.error("Error parsing learning data:", error)
      }
    }

    if (topicParam) setTopic(decodeURIComponent(topicParam))
    if (depthParam) setDepth(depthParam)
  }, [searchParams])

  const handleSaveMap = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    try {
      const response = await saveLearningMap(topic, depth, learningData)
      setSaveMessage(`Map saved successfully! ID: ${response.mapId}`)
      setTimeout(() => setSaveMessage(null), 3000)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to save map"
      setSaveMessage(`Error: ${errorMessage}`)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDownload = () => {
    const dataStr = JSON.stringify({ topic, depth, mapData: learningData }, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${topic.replace(/\s+/g, "-").toLowerCase()}-map.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="w-full h-screen flex flex-col bg-background">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ChevronLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-foreground">{topic}</h1>
            <p className="text-sm text-muted-foreground capitalize">{depth} level • Interactive learning map</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent" onClick={handleDownload}>
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Download</span>
          </Button>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Share</span>
          </Button>
          <Button size="sm" className="gap-2" onClick={handleSaveMap} disabled={isSaving}>
            <Save className="w-4 h-4" />
            <span className="hidden sm:inline">{isSaving ? "Saving..." : "Save"}</span>
          </Button>
        </div>
      </div>

      {/* Status Messages */}
      {saveMessage && (
        <div
          className={`px-6 py-3 border-b text-sm ${
            saveMessage.startsWith("Error")
              ? "bg-destructive/10 text-destructive border-destructive/30"
              : "bg-primary/10 text-primary border-primary/30"
          }`}
        >
          {saveMessage}
        </div>
      )}

      {/* Visualizer */}
      <div className="flex-1">
        <ReactFlowProvider>
          <LearningMapVisualizer data={learningData} isLoading={learningData.length === 0} />
        </ReactFlowProvider>
      </div>
    </div>
  )
}

export default function MapPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full h-screen flex items-center justify-center bg-background">
          <Card className="p-8">
            <div className="flex flex-col items-center gap-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              <p className="text-foreground font-medium">Loading your learning map...</p>
            </div>
          </Card>
        </div>
      }
    >
      <MapPageContent />
    </Suspense>
  )
}
