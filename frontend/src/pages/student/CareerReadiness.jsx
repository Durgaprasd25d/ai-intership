
import React from "react"
import { useState } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { Award } from "lucide-react"

export default function CareerReadiness() {
  const [readinessData] = useState([
    { category: "Technical Skills", score: 78 },
    { category: "Communication", score: 85 },
    { category: "Problem Solving", score: 72 },
    { category: "Leadership", score: 68 },
    { category: "Teamwork", score: 82 },
  ])

  const [progressData] = useState([
    { month: "Jan", score: 60 },
    { month: "Feb", score: 65 },
    { month: "Mar", score: 70 },
    { month: "Apr", score: 75 },
    { month: "May", score: 78 },
  ])

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Career Readiness Score</h1>
          <p className="text-neutral-600 text-lg">Track your progress and improve your career readiness</p>
        </div>

        {/* Overall Score */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8 animate-scale-in">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-neutral-600 text-sm font-medium mb-2">Overall Career Readiness</p>
              <p className="text-5xl font-bold text-blue-600">78%</p>
            </div>
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white">
              <div className="text-center">
                <Award size={40} className="mx-auto mb-2" />
                <p className="text-sm font-semibold">Good</p>
              </div>
            </div>
          </div>
          <div className="w-full bg-neutral-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-blue-600 to-indigo-600 h-3 rounded-full"
              style={{ width: "78%" }}
            ></div>
          </div>
        </div>

        {/* Skills Breakdown */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Skills Breakdown</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={readinessData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="score" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Progress Over Time */}
        <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Progress Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} dot={{ fill: "#3b82f6", r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
