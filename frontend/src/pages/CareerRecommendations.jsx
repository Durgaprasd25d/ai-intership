
import React from "react"
import { useState, useEffect } from "react"
import { AlertCircle, Zap, TrendingUp, BookOpen } from "lucide-react"

export default function CareerRecommendations() {
  const [recommendation, setRecommendation] = useState(null)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchRecommendations()
  }, [])

  const fetchRecommendations = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/recommendations`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      if (data.recommendation) {
        setRecommendation(data.recommendation)
      }
    } catch (error) {
      console.error("Error fetching recommendations:", error)
    } finally {
      setLoading(false)
    }
  }

  const generateRecommendations = async () => {
    setGenerating(true)
    setError("")

    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/recommendations/generate`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to generate recommendations")
      }

      setRecommendation(data.recommendation)
    } catch (err) {
      setError(err.message)
    } finally {
      setGenerating(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading recommendations...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="animate-fade-in">
        <h1 className="text-4xl font-bold text-neutral-900 mb-2">Career Recommendations</h1>
        <p className="text-lg text-neutral-600 mb-8">AI-powered personalized career paths for your future</p>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 animate-fade-in">
            <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {!recommendation ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <Zap className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">No Recommendations Yet</h2>
            <p className="text-neutral-600 mb-8 max-w-md mx-auto">
              Let our AI analyze your profile and generate personalized career recommendations tailored to your skills
              and interests.
            </p>
            <button
              onClick={generateRecommendations}
              disabled={generating}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-smooth font-semibold disabled:opacity-50"
            >
              {generating ? "Generating..." : "Generate Recommendations"}
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Career Paths */}
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">Recommended Career Paths</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendation.careerPaths.map((path, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-smooth animate-slide-in-left"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-bold text-neutral-900">{path.path}</h3>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                        {path.matchPercentage}%
                      </span>
                    </div>
                    <p className="text-neutral-600 text-sm mb-4">{path.reasoning}</p>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-neutral-900 mb-2 text-sm">Required Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {path.requiredSkills.map((skill, i) => (
                            <span key={i} className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-neutral-900 mb-2 text-sm">Skill Gaps</h4>
                        <div className="flex flex-wrap gap-2">
                          {path.skillGaps.map((gap, i) => (
                            <span key={i} className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">
                              {gap}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-neutral-900 mb-2 text-sm">Time to Ready</h4>
                        <p className="text-neutral-600 text-sm">{path.estimatedTimeToReady}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skill Gap Analysis */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                <TrendingUp className="text-blue-600" size={28} />
                Skill Gap Analysis
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-4">Current Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {recommendation.skillGapAnalysis.currentSkills.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-4">Missing Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {recommendation.skillGapAnalysis.missingSkills.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-4">Priority Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {recommendation.skillGapAnalysis.prioritySkills.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Improvement Roadmap */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                <BookOpen className="text-purple-600" size={28} />
                Your Improvement Roadmap
              </h2>
              <div className="space-y-6">
                {recommendation.improvementRoadmap.map((phase, index) => (
                  <div
                    key={index}
                    className="border-l-4 border-blue-600 pl-6 py-2 animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <h3 className="text-lg font-bold text-neutral-900 mb-2">{phase.phase}</h3>
                    <p className="text-sm text-neutral-600 mb-3">Duration: {phase.duration}</p>
                    <div className="mb-3">
                      <p className="text-sm font-semibold text-neutral-700 mb-2">Actions:</p>
                      <ul className="list-disc list-inside space-y-1">
                        {phase.actions.map((action, i) => (
                          <li key={i} className="text-sm text-neutral-600">
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="text-sm text-green-700 font-semibold">Expected Outcome: {phase.expectedOutcome}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={generateRecommendations}
              disabled={generating}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-smooth font-semibold disabled:opacity-50"
            >
              {generating ? "Regenerating..." : "Regenerate Recommendations"}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
