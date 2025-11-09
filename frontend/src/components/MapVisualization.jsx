"use client"
import ReactFlow, { Controls, Background, MiniMap } from "reactflow"
import "reactflow/dist/style.css"

function MapVisualization({ nodes, connections, onNodeClick }) {
  // Convert nodes to ReactFlow format
  const flowNodes = nodes.map((node, index) => {
    const levelMultiplier = { beginner: 0, intermediate: 1, advanced: 2 }
    const xOffset = (levelMultiplier[node.level] || 0) * 350
    const yOffset = index * 150

    return {
      id: node.id,
      data: {
        label: (
          <div onClick={() => onNodeClick(node)} className="cursor-pointer p-2 text-center">
            <div className="font-semibold text-sm text-white truncate">{node.title}</div>
            <div className="text-xs text-slate-300 mt-1 line-clamp-2">{node.description}</div>
          </div>
        ),
      },
      position: { x: xOffset, y: yOffset },
      style: {
        background: "linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)",
        border: "2px solid #60a5fa",
        borderRadius: "8px",
        padding: "8px",
        width: "200px",
        minHeight: "80px",
        boxShadow: "0 10px 25px rgba(59, 130, 246, 0.2)",
      },
    }
  })

  // Convert connections to ReactFlow format
  const flowEdges = connections.map((conn) => {
    const [source, target] = conn.split("->")
    return {
      id: `${source}-${target}`,
      source: source.trim(),
      target: target.trim(),
      animated: true,
      style: { stroke: "#60a5fa", strokeWidth: 2 },
      markerEnd: { type: "arrowclosed", color: "#60a5fa" },
    }
  })

  return (
    <div className="w-full h-full bg-slate-900 rounded-lg border border-slate-700">
      <ReactFlow nodes={flowNodes} edges={flowEdges}>
        <Background color="#1e293b" style={{ backgroundColor: "transparent" }} />
        <Controls className="bg-slate-800 border-slate-700" />
        <MiniMap
          style={{
            background: "rgba(15, 23, 42, 0.8)",
            border: "1px solid #475569",
            borderRadius: "8px",
          }}
          maskColor="rgba(30, 41, 59, 0.5)"
        />
      </ReactFlow>
    </div>
  )
}

export default MapVisualization
