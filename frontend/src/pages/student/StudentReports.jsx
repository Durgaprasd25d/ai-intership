
import React from "react"
import { useState } from "react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Download } from "lucide-react"

export default function StudentReports() {
  const [placementData] = useState([
    { month: "Jan", applications: 2, interviews: 1, offers: 0 },
    { month: "Feb", applications: 5, interviews: 2, offers: 1 },
    { month: "Mar", applications: 8, interviews: 3, offers: 1 },
    { month: "Apr", applications: 12, interviews: 5, offers: 2 },
  ])

  const [skillsData] = useState([
    { name: "Technical", value: 78 },
    { name: "Communication", value: 85 },
    { name: "Leadership", value: 68 },
    { name: "Problem Solving", value: 72 },
  ])

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"]

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold text-neutral-900 mb-2">Your Reports</h1>
            <p className="text-neutral-600 text-lg">Track your placement journey and progress</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
            <Download size={20} />
            Export Report
          </button>
        </div>

        {/* Placement Activity */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Placement Activity</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={placementData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="applications" fill="#3b82f6" />
              <Bar dataKey="interviews" fill="#10b981" />
              <Bar dataKey="offers" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Skills Distribution */}
        <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Skills Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={skillsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {skillsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
