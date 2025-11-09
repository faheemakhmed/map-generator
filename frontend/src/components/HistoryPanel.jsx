"use client"

import { useState } from "react"
import { Clock, Plus, Search } from "lucide-react"

function HistoryPanel({ history, onSelectMap, onNewMap }) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredHistory = history.filter((map) => map.topic.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-slate-700 p-4">
        <button
          onClick={onNewMap}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
        >
          <Plus className="w-5 h-5" />
          New Map
        </button>
      </div>

      {/* Search */}
      <div className="border-b border-slate-700 p-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search maps..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-2 pl-10 bg-slate-800 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
        </div>
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto">
        {filteredHistory.length === 0 ? (
          <div className="p-4 text-center text-slate-500 text-sm">
            {searchQuery ? "No maps found" : "No history yet"}
          </div>
        ) : (
          <div className="space-y-2 p-4">
            {filteredHistory.map((map) => (
              <button
                key={map._id}
                onClick={() => onSelectMap(map._id)}
                className="w-full text-left p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition group"
              >
                <div className="font-medium text-white text-sm group-hover:text-blue-400 transition truncate">
                  {map.topic}
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-slate-400 capitalize">{map.level}</span>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="w-3 h-3" />
                    {new Date(map.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default HistoryPanel
