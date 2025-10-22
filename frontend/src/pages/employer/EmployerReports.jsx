
import React from "react"
import { useState } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Download } from "lucide-react"

export default function EmployerReports() {
  const [applicationData] = useState([
    { month: "Jan", applications: 5, interviews: 2, offers: 1 },
    { month: "Feb", applications: 8, interviews: 3, offers: 1 },
    { month: "Mar", applications: 12, interviews: 5, offers: 2 },
    { month: "Apr", applications: 15, interviews: 6, offers: 3 },
  ])

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold text-neutral-900 mb-2">Hiring Reports</h1>
            <p className="text-neutral-600 text-lg">Track your hiring progress and analytics</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
            <Download size={20} />
            Export
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Application Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={applicationData}>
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
      </div>
    </div>
  )
}
