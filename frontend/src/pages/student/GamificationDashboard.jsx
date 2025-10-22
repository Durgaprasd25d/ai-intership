
import React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { Award, Trophy, Star, TrendingUp } from "lucide-react"

export default function GamificationDashboard() {
  const { user } = useAuth()
  const [progress, setProgress] = useState(null)
  const [badges, setBadges] = useState([])
  const [leaderboard, setLeaderboard] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token")

      const [progressRes, badgesRes, leaderboardRes] = await Promise.all([
        fetch(`${import.meta.env.VITE_API_URL}/gamification/progress`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${import.meta.env.VITE_API_URL}/gamification/my-badges`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${import.meta.env.VITE_API_URL}/gamification/leaderboard`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ])

      const progressData = await progressRes.json()
      const badgesData = await badgesRes.json()
      const leaderboardData = await leaderboardRes.json()

      setProgress(progressData.progress)
      setBadges(badgesData.badges || [])
      setLeaderboard(leaderboardData.leaderboard || [])
      setLoading(false)
    } catch (error) {
      console.error("Error fetching gamification data:", error)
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
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Your Achievement Dashboard</h1>
          <p className="text-neutral-600 text-lg">Track your progress and earn badges</p>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-md p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-neutral-600 font-medium">Total Points</h3>
              <Star className="text-yellow-500" size={24} />
            </div>
            <p className="text-3xl font-bold text-neutral-900">{progress?.totalPoints || 0}</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 animate-fade-in" style={{ animationDelay: "50ms" }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-neutral-600 font-medium">Level</h3>
              <TrendingUp className="text-blue-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-neutral-900">{progress?.level || 1}</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-neutral-600 font-medium">Badges Earned</h3>
              <Award className="text-purple-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-neutral-900">{badges.length}</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 animate-fade-in" style={{ animationDelay: "150ms" }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-neutral-600 font-medium">Profile Complete</h3>
              <Trophy className="text-orange-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-neutral-900">{progress?.profileCompleteness || 0}%</p>
          </div>
        </div>

        {/* Badges Section */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-12 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Your Badges</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {badges.length > 0 ? (
              badges.map((badge, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg hover:shadow-md transition-all"
                >
                  <div className="text-4xl mb-2">{badge.badgeId?.icon || "🏆"}</div>
                  <p className="text-sm font-bold text-center text-neutral-900">{badge.badgeId?.name}</p>
                  <p className="text-xs text-neutral-600 mt-1">+{badge.badgeId?.points} pts</p>
                </div>
              ))
            ) : (
              <p className="col-span-full text-center text-neutral-600">No badges earned yet. Keep working!</p>
            )}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Top Performers</h2>
          <div className="space-y-3">
            {leaderboard.map((entry, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="font-bold text-neutral-900">{entry.studentId?.userId?.name}</p>
                    <p className="text-sm text-neutral-600">Level {entry.level}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-neutral-900">{entry.totalPoints} pts</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
