
import React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Download, TrendingUp } from "lucide-react"

export default function PlacementReportsComplete() {
  const { user } = useAuth()
  const [reports, setReports] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchReports()
  }, [])

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/placement/reports`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      setReports(data.reports)
      setLoading(false)
    } catch (error) {
      console.error("Error fetching reports:", error)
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

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"]

  const skillGapData = reports?.skillGaps?.slice(0, 10) || []

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Placement Reports</h1>
          <p className="text-neutral-600 text-lg">Analyze placement trends and skill gaps</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-md p-6 animate-fade-in">
            <p className="text-neutral-600 text-sm mb-2">Total Placements</p>
            <p className="text-3xl font-bold text-neutral-900">{reports?.totalPlacements || 0}</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 animate-fade-in" style={{ animationDelay: "50ms" }}>
            <p className="text-neutral-600 text-sm mb-2">Placement Rate</p>
            <p className="text-3xl font-bold text-green-600">
              {reports?.totalPlacements ? ((reports.totalPlacements / 100) * 100).toFixed(1) : 0}%
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
            <p className="text-neutral-600 text-sm mb-2">Skill Gaps Identified</p>
            <p className="text-3xl font-bold text-orange-600">{reports?.skillGaps?.length || 0}</p>
          </div>
        </div>

        {/* Skill Gaps Chart */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-12 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
            <TrendingUp size={24} className="text-blue-600" />
            Top Skill Gaps
          </h2>

          {skillGapData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={skillGapData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="skill" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="gap" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-neutral-600">No skill gap data available</p>
          )}
        </div>

        {/* Recent Placements */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-12 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Recent Placements</h2>

          <div className="space-y-4">
            {reports?.placements?.slice(0, 5).map((placement, idx) => (
              <div key={idx} className="p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-neutral-900">{placement.studentId?.userId?.name}</h3>
                    <p className="text-neutral-600 text-sm">{placement.jobId?.title}</p>
                    <p className="text-neutral-600 text-sm">{placement.jobId?.company}</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">Placed</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Report */}
        <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">Export Report</h2>
          <p className="text-neutral-600 mb-6">Download detailed placement reports for analysis and decision-making</p>
          <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
            <Download size={20} />
            Export as PDF
          </button>
        </div>
      </div>
    </div>
  )
}
