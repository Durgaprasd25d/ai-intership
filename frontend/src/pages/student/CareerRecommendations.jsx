
import React from "react"
import { useState, useEffect } from "react"
import { Sparkles, TrendingUp, AlertCircle } from "lucide-react"

export default function CareerRecommendations() {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await fetch(`${import.meta.env.VITE_API_URL}/recommendations`, {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.ok) {
          const data = await response.json()
          setRecommendations(data.recommendations || [])
        } else {
          setError("Failed to fetch recommendations")
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchRecommendations()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading recommendations...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 animate-fade-in">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="text-blue-600" size={32} />
            <h1 className="text-4xl font-bold text-neutral-900">AI Career Recommendations</h1>
          </div>
          <p className="text-neutral-600 text-lg">Personalized career paths powered by AI</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 animate-fade-in">
            <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {recommendations.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center animate-fade-in">
            <Sparkles size={48} className="mx-auto text-neutral-300 mb-4" />
            <p className="text-neutral-600 text-lg">
              No recommendations yet. Complete your profile to get AI-powered recommendations.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendations.map((rec, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-scale-in"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900">{rec.careerPath}</h3>
                    <p className="text-neutral-600 text-sm mt-1">Match Score: {rec.matchScore}%</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                    <TrendingUp className="text-blue-600" size={24} />
                  </div>
                </div>
                <p className="text-neutral-700 mb-4">{rec.description}</p>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-neutral-900">Recommended Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {rec.recommendedSkills?.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
