"use client"

import { useEffect } from "react"
import {
  ReactFlow,
  type Node,
  type Edge,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap,
  useReactFlow,
} from "reactflow"
import "reactflow/dist/style.css"
import { Card } from "@/components/ui/card"
import CustomNode from "./custom-node"

interface LearningTopic {
  id: string
  label: string
  description?: string
  level: "main" | "sub" | "detail"
  children?: string[]
}

interface LearningMapVisualizerProps {
  data?: LearningTopic[]
  isLoading?: boolean
}

export default function LearningMapVisualizer({ data, isLoading = false }: LearningMapVisualizerProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const { fitView } = useReactFlow()

  useEffect(() => {
    if (!data || data.length === 0) {
      setNodes([])
      setEdges([])
      return
    }

    const newNodes: Node[] = []
    const newEdges: Edge[] = []
    const processedIds = new Set<string>()

    // Build nodes and edges from hierarchical data
    const buildGraph = (topic: LearningTopic, parentId: string | null = null, xOffset = 0, yOffset = 0) => {
      if (processedIds.has(topic.id)) return

      processedIds.add(topic.id)

      const node: Node = {
        id: topic.id,
        data: {
          label: topic.label,
          description: topic.description,
          level: topic.level,
        },
        position: { x: xOffset, y: yOffset },
        type: "custom",
      }

      newNodes.push(node)

      if (parentId) {
        newEdges.push({
          id: `${parentId}-${topic.id}`,
          source: parentId,
          target: topic.id,
          animated: true,
        })
      }

      // Process children
      if (topic.children && topic.children.length > 0) {
        const childSpacing = 250
        const childYOffset = yOffset + 150

        topic.children.forEach((childId, index) => {
          const childTopic = data.find((t) => t.id === childId)
          if (childTopic && !processedIds.has(childId)) {
            const childXOffset = xOffset + (index - (topic.children!.length - 1) / 2) * childSpacing
            buildGraph(childTopic, topic.id, childXOffset, childYOffset)
          }
        })
      }
    }

    // Start with the main topic
    const mainTopic = data.find((t) => t.level === "main")
    if (mainTopic) {
      buildGraph(mainTopic, null, 0, 0)
    }

    setNodes(newNodes)
    setEdges(newEdges)

    // Auto-fit view after a short delay to ensure layout is ready
    setTimeout(() => fitView(), 100)
  }, [data, setNodes, setEdges, fitView])

  if (isLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-background">
        <Card className="p-8">
          <div className="flex flex-col items-center gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-foreground font-medium">Generating your learning map...</p>
          </div>
        </Card>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-background">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Enter a topic to generate a learning map</p>
        </Card>
      </div>
    )
  }

  return (
    <div className="w-full h-screen bg-background">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={{ custom: CustomNode }}
        fitView
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  )
}
