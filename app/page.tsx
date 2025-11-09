"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Sparkles, BookOpen, Zap } from "lucide-react"
import { generateLearningMap } from "@/lib/api-client"

export default function Home() {
  const [topic, setTopic] = useState("")
  const [depth, setDepth] = useState<"beginner" | "intermediate" | "advanced">("intermediate")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleGenerateMap = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!topic.trim()) return

    setIsLoading(true)
    setError(null)

    try {
      const response = await generateLearningMap(topic, depth)

      if (response.success) {
        // Navigate to the map page with the generated data
        const mapData = encodeURIComponent(JSON.stringify(response.data))
        router.push(`/map?data=${mapData}&topic=${encodeURIComponent(topic)}&depth=${depth}`)
      } else {
        setError("Failed to generate learning map. Please try again.")
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An error occurred"
      setError(errorMessage)
      console.error("Error generating map:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              <Sparkles className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-foreground">LearnMap</h1>
          </div>
          <div className="hidden md:flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition">
              Features
            </a>
            <a href="#" className="hover:text-foreground transition">
              How it works
            </a>
            <a href="#" className="hover:text-foreground transition">
              About
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-full bg-secondary/50 border border-border">
                <span className="text-sm font-medium text-primary">✨ AI-Powered Learning</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Visualize Your{" "}
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Learning Journey
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-md">
                Transform any topic into an interactive mind map. Understand complex subjects faster with AI-generated
                visual guides.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <BookOpen className="w-3 h-3 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Smart Breakdown</h3>
                  <p className="text-sm text-muted-foreground">AI organizes concepts hierarchically</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Zap className="w-3 h-3 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Interactive Visualization</h3>
                  <p className="text-sm text-muted-foreground">Explore relationships between topics</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Sparkles className="w-3 h-3 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Instant Results</h3>
                  <p className="text-sm text-muted-foreground">Generate maps in seconds</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Form Card */}
          <div className="md:sticky md:top-32">
            <Card className="p-8 shadow-xl border-border/80 backdrop-blur-sm bg-card/95">
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Create Your Map</h2>
                  <p className="text-sm text-muted-foreground">Enter any topic to get started</p>
                </div>

                {error && (
                  <div className="p-3 rounded-md bg-destructive/10 border border-destructive/30 text-destructive text-sm">
                    {error}
                  </div>
                )}

                <form onSubmit={handleGenerateMap} className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="topic" className="text-sm font-medium text-foreground">
                      What do you want to learn?
                    </label>
                    <Input
                      id="topic"
                      placeholder="e.g., Machine Learning, Photosynthesis, Ancient Rome..."
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="h-12 text-base border-border/50 bg-background/50 focus:bg-background"
                      disabled={isLoading}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="depth" className="text-sm font-medium text-foreground">
                      Learning Depth
                    </label>
                    <select
                      id="depth"
                      value={depth}
                      onChange={(e) => setDepth(e.target.value as "beginner" | "intermediate" | "advanced")}
                      className="w-full h-10 px-3 rounded-md border border-border/50 bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                      disabled={isLoading}
                    >
                      <option value="beginner">Beginner - Simple concepts</option>
                      <option value="intermediate">Intermediate - Balanced depth</option>
                      <option value="advanced">Advanced - Technical details</option>
                    </select>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
                    disabled={isLoading || !topic.trim()}
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-2" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Generate Map
                      </>
                    )}
                  </Button>
                </form>

                <div className="pt-4 border-t border-border/30">
                  <p className="text-xs text-muted-foreground text-center">
                    ✓ No credit card required • Instant results • Start learning now
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Sample Topics */}
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wide">Popular Topics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {["Quantum Physics", "Web Development", "Biology", "History"].map((item) => (
                <button
                  key={item}
                  onClick={() => setTopic(item)}
                  className="p-3 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-secondary/30 text-sm font-medium text-foreground transition"
                  disabled={isLoading}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© 2025 LearnMap. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition">
                Privacy
              </a>
              <a href="#" className="hover:text-foreground transition">
                Terms
              </a>
              <a href="#" className="hover:text-foreground transition">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
