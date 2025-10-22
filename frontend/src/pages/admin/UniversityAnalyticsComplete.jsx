
import React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { Users, Briefcase, TrendingUp, Award } from "lucide-react"

export default function UniversityAnalyticsComplete() {
  const { user } = useAuth()
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/analytics`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      setAnalytics(data.analytics)
      setLoading(false)
    } catch (error) {
      console.error("Error fetching analytics:", error)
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">University Analytics Dashboard</h1>
          <p className="text-neutral-600 text-lg">Monitor placement trends and student employability</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-neutral-600 font-medium">Total Students</h3>
              <Users className="text-blue-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-neutral-900">{analytics?.totalStudents || 0}</p>
          </div>

          <div
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-fade-in"
            style={{ animationDelay: "50ms" }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-neutral-600 font-medium">Total Employers</h3>
              <Briefcase className="text-green-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-neutral-900">{analytics?.totalEmployers || 0}</p>
          </div>

          <div
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-fade-in"
            style={{ animationDelay: "100ms" }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-neutral-600 font-medium">Active Jobs</h3>
              <TrendingUp className="text-purple-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-neutral-900">{analytics?.totalJobs || 0}</p>
          </div>

          <div
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-fade-in"
            style={{ animationDelay: "150ms" }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-neutral-600 font-medium">Placement Rate</h3>
              <Award className="text-orange-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-neutral-900">{analytics?.placementRate || 0}%</p>
          </div>
        </div>

        {/* Detailed Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Applications Overview */}
          <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">Application Overview</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <span className="text-neutral-700 font-medium">Total Applications</span>
                <span className="text-2xl font-bold text-blue-600">{analytics?.totalApplications || 0}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <span className="text-neutral-700 font-medium">Accepted</span>
                <span className="text-2xl font-bold text-green-600">{analytics?.acceptedApplications || 0}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                <span className="text-neutral-700 font-medium">Pending</span>
                <span className="text-2xl font-bold text-purple-600">
                  {(analytics?.totalApplications || 0) - (analytics?.acceptedApplications || 0)}
                </span>
              </div>
            </div>
          </div>

          {/* Placement Statistics */}
          <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in" style={{ animationDelay: "100ms" }}>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">Placement Statistics</h2>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-neutral-700 font-medium">Placement Rate</span>
                  <span className="text-lg font-bold text-neutral-900">{analytics?.placementRate || 0}%</span>
                </div>
                <div className="w-full bg-neutral-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-green-600 to-emerald-600 h-3 rounded-full transition-all"
                    style={{ width: `${analytics?.placementRate || 0}%` }}
                  ></div>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200">
                <p className="text-neutral-600 text-sm mb-3">Key Insights</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-neutral-700">
                    <span className="text-green-600 mt-1">✓</span>
                    {analytics?.acceptedApplications || 0} students successfully placed
                  </li>
                  <li className="flex items-start gap-2 text-neutral-700">
                    <span className="text-blue-600 mt-1">✓</span>
                    {analytics?.totalJobs || 0} active job opportunities
                  </li>
                  <li className="flex items-start gap-2 text-neutral-700">
                    <span className="text-purple-600 mt-1">✓</span>
                    {analytics?.totalEmployers || 0} registered employers
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Export Report */}
        <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Export Analytics</h2>
          <p className="text-neutral-600 mb-6">
            Download detailed analytics reports for policy making and decision support
          </p>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Export as PDF
          </button>
        </div>
      </div>
    </div>
  )
}
