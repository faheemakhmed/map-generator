"use client"
import { X, BookOpen, Link } from "lucide-react"

function NodeCard({ node, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 border border-slate-700 rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 p-6 flex items-start justify-between border-b border-slate-700">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white">{node.title}</h2>
            <span className="inline-block mt-2 px-3 py-1 bg-blue-800 text-blue-100 rounded-full text-xs font-semibold capitalize">
              {node.level}
            </span>
          </div>
          <button onClick={onClose} className="text-white hover:bg-white/20 p-1 rounded transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Overview
            </h3>
            <p className="text-slate-200 text-sm leading-relaxed">{node.description}</p>
          </div>

          {/* Resources */}
          {node.resources && node.resources.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                <Link className="w-4 h-4" />
                Learning Resources
              </h3>
              <div className="space-y-2">
                {node.resources.map((resource, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-700 rounded-lg text-sm text-slate-200 hover:bg-slate-600 transition"
                  >
                    {resource}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-700 p-4 bg-slate-900/50">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default NodeCard
