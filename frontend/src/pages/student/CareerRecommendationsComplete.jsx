
import React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { TrendingUp, Target, BookOpen, Clock } from "lucide-react"

export default function CareerRecommendationsComplete() {
  const { user } = useAuth()
  const [recommendations, setRecommendations] = useState(null)
  const [loading, setLoading] = useState(true)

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
      setRecommendations(data.recommendations)
      setLoading(false)
    } catch (error) {
      console.error("Error fetching recommendations:", error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">AI Career Recommendations</h1>
          <p className="text-neutral-600 text-lg">Personalized career paths based on your profile and market demand</p>
        </div>

        {/* Career Paths */}
        <div className="space-y-6 mb-12">
          {recommendations?.careerPaths?.map((path, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-all animate-fade-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-neutral-900">{path.path}</h3>
                  <p className="text-neutral-600 mt-1">{path.reasoning}</p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold text-blue-600">{path.matchPercentage}%</div>
                  <p className="text-neutral-600 text-sm">Match Score</p>
                </div>
              </div>

              {/* Match Progress Bar */}
              <div className="mb-6">
                <div className="w-full bg-neutral-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all"
                    style={{ width: `${path.matchPercentage}%` }}
                  ></div>
                </div>
              </div>

              {/* Required Skills */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
                    <Target size={20} className="text-green-600" />
                    Required Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {path.requiredSkills?.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skill Gaps */}
                <div>
                  <h4 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
                    <TrendingUp size={20} className="text-orange-600" />
                    Skill Gaps
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {path.skillGaps?.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recommended Courses */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
                  <BookOpen size={20} className="text-blue-600" />
                  Recommended Courses
                </h4>
                <ul className="space-y-2">
                  {path.recommendedCourses?.map((course, i) => (
                    <li key={i} className="text-neutral-700 flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      {course}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Timeline */}
              <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                <p className="text-neutral-900 font-medium flex items-center gap-2">
                  <Clock size={20} className="text-purple-600" />
                  Estimated Time to Ready: {path.estimatedTimeToReady}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Improvement Roadmap */}
        <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Your Improvement Roadmap</h2>

          <div className="space-y-6">
            {recommendations?.improvementRoadmap?.map((phase, idx) => (
              <div key={idx} className="relative pl-8 pb-6 border-l-2 border-blue-600">
                <div className="absolute -left-3 top-0 w-4 h-4 bg-blue-600 rounded-full"></div>
                <h3 className="text-lg font-bold text-neutral-900">{phase.phase}</h3>
                <p className="text-neutral-600 text-sm mt-1">Duration: {phase.duration}</p>
                <div className="mt-3 space-y-2">
                  {phase.actions?.map((action, i) => (
                    <p key={i} className="text-neutral-700 flex items-start gap-2">
                      <span className="text-blue-600 mt-1">✓</span>
                      {action}
                    </p>
                  ))}
                </div>
                <p className="text-neutral-600 text-sm mt-3 italic">Expected Outcome: {phase.expectedOutcome}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
