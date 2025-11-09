"use client"

import { useState } from "react"
import { Search, Sparkles } from "lucide-react"

function SearchForm({ onSubmit, loading }) {
  const [topic, setTopic] = useState("")
  const [level, setLevel] = useState("beginner")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (topic.trim()) {
      onSubmit(topic, level)
      setTopic("")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-slate-200 mb-3">What do you want to learn?</label>
        <div className="relative">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Machine Learning, Web Development, Quantum Computing..."
            disabled={loading}
            className="w-full px-4 py-3 pl-4 pr-12 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition disabled:opacity-50"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-200 mb-3">Learning Level</label>
        <div className="flex gap-3">
          {["beginner", "intermediate", "advanced"].map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevel(lvl)}
              disabled={loading}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition capitalize ${
                level === lvl ? "bg-blue-600 text-white" : "bg-slate-700 text-slate-200 hover:bg-slate-600"
              } disabled:opacity-50`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || !topic.trim()}
        className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Sparkles className="w-5 h-5" />
        {loading ? "Generating Map..." : "Generate Learning Map"}
      </button>

      {loading && (
        <div className="p-4 bg-blue-900/20 border border-blue-800 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <p className="text-blue-200 text-sm">Creating your personalized learning map...</p>
          </div>
        </div>
      )}
    </form>
  )
}

export default SearchForm
