
import React from "react"
import { useState } from "react"
import { Link } from "react-router"
import { Briefcase, Users, FileText, TrendingUp, ArrowRight } from "lucide-react"
import { useAuth } from "../../context/AuthContext"

export default function EmployerDashboard() {
  const { user } = useAuth()
  const [stats] = useState({
    activePostings: 3,
    totalApplications: 24,
    shortlistedCandidates: 8,
    hiredCandidates: 2,
  })

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Employer Dashboard</h1>
          <p className="text-neutral-600 text-lg">Manage your job postings and find top talent</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            {
              icon: Briefcase,
              label: "Active Postings",
              value: stats.activePostings,
              color: "from-blue-600 to-blue-400",
            },
            {
              icon: Users,
              label: "Total Applications",
              value: stats.totalApplications,
              color: "from-green-600 to-green-400",
            },
            {
              icon: FileText,
              label: "Shortlisted",
              value: stats.shortlistedCandidates,
              color: "from-purple-600 to-purple-400",
            },
            { icon: TrendingUp, label: "Hired", value: stats.hiredCandidates, color: "from-orange-600 to-orange-400" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-scale-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div
                className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-4`}
              >
                <stat.icon size={24} />
              </div>
              <p className="text-neutral-600 text-sm font-medium">{stat.label}</p>
              <p className="text-3xl font-bold text-neutral-900 mt-2">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Link
            to="/post-job"
            className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl p-8 text-white hover:shadow-xl transition-all group animate-fade-in"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold mb-2">Post New Job</h3>
                <p className="text-blue-100">Create a new job or internship opening</p>
              </div>
              <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
            </div>
          </Link>

          <Link
            to="/applicants"
            className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl p-8 text-white hover:shadow-xl transition-all group animate-fade-in"
            style={{ animationDelay: "100ms" }}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold mb-2">View Applicants</h3>
                <p className="text-green-100">Review and manage candidate applications</p>
              </div>
              <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
            </div>
          </Link>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Quick Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { label: "View Reports", path: "/employer-reports" },
              { label: "Edit Profile", path: "/profile" },
              { label: "Manage Postings", path: "/post-job" },
            ].map((link, idx) => (
              <Link
                key={idx}
                to={link.path}
                className="p-4 border border-neutral-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all text-center"
              >
                <p className="text-neutral-700 font-medium">{link.label}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
