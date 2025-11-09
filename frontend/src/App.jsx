"use client"

import { useState, useEffect } from "react"
import SearchForm from "./components/SearchForm"
import MapVisualization from "./components/MapVisualization"
import HistoryPanel from "./components/HistoryPanel"
import NodeCard from "./components/NodeCard"
import { API_BASE_URL } from "./utils/apiClient"

function App() {
  const [currentMap, setCurrentMap] = useState(null)
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selectedNode, setSelectedNode] = useState(null)
  const [showHistory, setShowHistory] = useState(true)

  // Fetch recent maps on mount
  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/history/recent`)
      if (response.ok) {
        const data = await response.json()
        setHistory(data)
      }
    } catch (err) {
      console.error("Failed to fetch history:", err)
    }
  }

  const handleGenerateMap = async (topic, level) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/api/generate-map`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, level }),
      })

      if (!response.ok) throw new Error("Failed to generate map")

      const data = await response.json()
      setCurrentMap(data)
      setShowHistory(false)
      await fetchHistory()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleLoadMap = async (mapId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/map/${mapId}`)
      if (response.ok) {
        const data = await response.json()
        setCurrentMap(data)
        setShowHistory(false)
      }
    } catch (err) {
      setError("Failed to load map")
    }
  }

  const handleNodeClick = (node) => {
    setSelectedNode(node)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="flex flex-col lg:flex-row h-screen">
        {/* Sidebar */}
        <div
          className={`w-full lg:w-80 bg-slate-950 border-r border-slate-700 transition-all duration-300 ${
            showHistory ? "lg:block" : "hidden lg:block"
          }`}
        >
          <HistoryPanel history={history} onSelectMap={handleLoadMap} onNewMap={() => setShowHistory(true)} />
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="border-b border-slate-700 bg-slate-950/50 backdrop-blur p-4 lg:p-6">
            <div className="max-w-2xl">
              <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">Learning Map Generator</h1>
              <p className="text-slate-400 text-sm lg:text-base">Generate interactive learning paths powered by AI</p>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-auto">
            {!currentMap || showHistory ? (
              <div className="p-4 lg:p-6 max-w-2xl">
                <SearchForm onSubmit={handleGenerateMap} loading={loading} />
                {error && (
                  <div className="mt-4 p-4 bg-red-900/20 border border-red-800 rounded-lg text-red-200">{error}</div>
                )}
              </div>
            ) : (
              <div className="p-4 lg:p-6 h-full">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl lg:text-2xl font-bold text-white">{currentMap.topic}</h2>
                    <p className="text-slate-400 text-sm capitalize">Level: {currentMap.level}</p>
                  </div>
                  <button
                    onClick={() => setShowHistory(true)}
                    className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition"
                  >
                    New Map
                  </button>
                </div>
                <MapVisualization
                  nodes={currentMap.nodes}
                  connections={currentMap.connections}
                  onNodeClick={handleNodeClick}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Node Details Modal */}
      {selectedNode && <NodeCard node={selectedNode} onClose={() => setSelectedNode(null)} />}
    </div>
  )
}

export default App
