
import React from "react"
import { useState } from "react"
import {
  LineChart,
  Line,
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
import { TrendingUp, Users, Briefcase } from "lucide-react"

export default function UniversityAnalytics() {
  const [placementData] = useState([
    { month: "Jan", placed: 45, total: 200 },
    { month: "Feb", placed: 78, total: 200 },
    { month: "Mar", placed: 125, total: 200 },
    { month: "Apr", placed: 164, total: 200 },
  ])

  const [departmentData] = useState([
    { name: "CSE", value: 95 },
    { name: "ECE", value: 78 },
    { name: "ME", value: 65 },
    { name: "CE", value: 58 },
  ])

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"]

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">University Analytics</h1>
          <p className="text-neutral-600 text-lg">Monitor placement trends and university performance</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { icon: Users, label: "Total Students", value: "1,250", color: "from-blue-600 to-blue-400" },
            { icon: Briefcase, label: "Placements", value: "1,025", color: "from-green-600 to-green-400" },
            { icon: TrendingUp, label: "Placement Rate", value: "82%", color: "from-purple-600 to-purple-400" },
          ].map((metric, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-scale-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div
                className={`w-12 h-12 rounded-lg bg-gradient-to-br ${metric.color} flex items-center justify-center text-white mb-4`}
              >
                <metric.icon size={24} />
              </div>
              <p className="text-neutral-600 text-sm font-medium">{metric.label}</p>
              <p className="text-3xl font-bold text-neutral-900 mt-2">{metric.value}</p>
            </div>
          ))}
        </div>

        {/* Placement Trend */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Placement Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={placementData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="placed" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="total" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Department-wise Placements */}
        <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Department-wise Placements</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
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
