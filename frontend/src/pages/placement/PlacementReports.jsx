
import React from "react"
import { useState } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Download } from "lucide-react"

export default function PlacementReports() {
  const [placementData] = useState([
    { month: "Jan", placed: 30, total: 200 },
    { month: "Feb", placed: 65, total: 200 },
    { month: "Mar", placed: 110, total: 200 },
    { month: "Apr", placed: 164, total: 200 },
  ])

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold text-neutral-900 mb-2">Placement Reports</h1>
            <p className="text-neutral-600 text-lg">Track placement statistics and trends</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
            <Download size={20} />
            Export
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Placement Progress</h2>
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
      </div>
    </div>
  )
}
