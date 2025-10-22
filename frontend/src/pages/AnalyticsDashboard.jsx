
import React from "react"
import { useState, useEffect } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, Users, Briefcase, Award } from "lucide-react"

export default function AnalyticsDashboard() {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/analytics/dashboard`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      setAnalytics(data.analytics)
    } catch (error) {
      console.error("Error fetching analytics:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading analytics...</p>
        </div>
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <p className="text-neutral-600">No analytics data available</p>
        </div>
      </div>
    )
  }

  const COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981"]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="animate-fade-in">
        <h1 className="text-4xl font-bold text-neutral-900 mb-2">Analytics Dashboard</h1>
        <p className="text-lg text-neutral-600 mb-8">University-level employability insights</p>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            {
              icon: Users,
              label: "Total Students",
              value: analytics.totalStudents,
              color: "blue",
            },
            {
              icon: Briefcase,
              label: "Placed Students",
              value: analytics.placedStudents,
              color: "green",
            },
            {
              icon: Award,
              label: "Internships",
              value: analytics.internshipStudents,
              color: "purple",
            },
            {
              icon: TrendingUp,
              label: "Placement %",
              value: `${analytics.placementPercentage}%`,
              color: "orange",
            },
          ].map((metric, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-smooth animate-slide-in-left"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-12 h-12 bg-${metric.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                <metric.icon className={`text-${metric.color}-600`} size={24} />
              </div>
              <p className="text-neutral-600 text-sm mb-1">{metric.label}</p>
              <p className="text-3xl font-bold text-neutral-900">{metric.value}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Top Skills */}
          <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
            <h2 className="text-xl font-bold text-neutral-900 mb-6">Top Skills in Demand</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics.topSkills}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="skill" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Skill Gaps */}
          <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in" style={{ animationDelay: "100ms" }}>
            <h2 className="text-xl font-bold text-neutral-900 mb-6">Skill Gaps to Address</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics.skillGaps}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="skill" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="demandCount" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Stats */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8 animate-fade-in">
          <h2 className="text-xl font-bold text-neutral-900 mb-6">Department-wise Statistics</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="text-left py-3 px-4 font-semibold text-neutral-900">Department</th>
                  <th className="text-left py-3 px-4 font-semibold text-neutral-900">Total Students</th>
                  <th className="text-left py-3 px-4 font-semibold text-neutral-900">Placed</th>
                  <th className="text-left py-3 px-4 font-semibold text-neutral-900">Internships</th>
                  <th className="text-left py-3 px-4 font-semibold text-neutral-900">Placement %</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(analytics.departmentStats).map(([dept, stats], index) => (
                  <tr key={index} className="border-b border-neutral-100 hover:bg-neutral-50 transition-smooth">
                    <td className="py-3 px-4 font-medium text-neutral-900">{dept}</td>
                    <td className="py-3 px-4 text-neutral-600">{stats.total}</td>
                    <td className="py-3 px-4 text-neutral-600">{stats.placed}</td>
                    <td className="py-3 px-4 text-neutral-600">{stats.internships}</td>
                    <td className="py-3 px-4 font-semibold text-green-600">
                      {((stats.placed / stats.total) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200 animate-fade-in">
            <p className="text-neutral-600 text-sm mb-2">Average CGPA</p>
            <p className="text-3xl font-bold text-blue-600">{analytics.averageCGPA}</p>
          </div>
          <div
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200 animate-fade-in"
            style={{ animationDelay: "100ms" }}
          >
            <p className="text-neutral-600 text-sm mb-2">Avg Career Readiness</p>
            <p className="text-3xl font-bold text-purple-600">{analytics.averageCareerReadinessScore}%</p>
          </div>
          <div
            className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 animate-fade-in"
            style={{ animationDelay: "200ms" }}
          >
            <p className="text-neutral-600 text-sm mb-2">Active Job Postings</p>
            <p className="text-3xl font-bold text-green-600">{analytics.activeJobs}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
