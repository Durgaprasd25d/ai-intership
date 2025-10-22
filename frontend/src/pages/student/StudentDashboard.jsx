
import React from "react"
import { useState } from "react"
import { Link } from "react-router"
import { TrendingUp, BookOpen, Briefcase, Award, ArrowRight } from "lucide-react"
import { useAuth } from "../../context/AuthContext"

export default function StudentDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    careerReadinessScore: 75,
    applicationsSubmitted: 5,
    jobsMatched: 12,
    skillsCompleted: 8,
  })

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Welcome, {user?.name}!</h1>
          <p className="text-neutral-600 text-lg">Track your career progress and explore opportunities</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            {
              icon: TrendingUp,
              label: "Career Readiness",
              value: `${stats.careerReadinessScore}%`,
              color: "from-blue-600 to-blue-400",
            },
            { icon: Briefcase, label: "Jobs Matched", value: stats.jobsMatched, color: "from-green-600 to-green-400" },
            {
              icon: BookOpen,
              label: "Applications",
              value: stats.applicationsSubmitted,
              color: "from-purple-600 to-purple-400",
            },
            {
              icon: Award,
              label: "Skills Completed",
              value: stats.skillsCompleted,
              color: "from-orange-600 to-orange-400",
            },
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
            to="/recommendations"
            className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl p-8 text-white hover:shadow-xl transition-all group animate-fade-in"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold mb-2">AI Career Recommendations</h3>
                <p className="text-blue-100">Get personalized career paths based on your profile</p>
              </div>
              <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
            </div>
          </Link>

          <Link
            to="/jobs"
            className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl p-8 text-white hover:shadow-xl transition-all group animate-fade-in"
            style={{ animationDelay: "100ms" }}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold mb-2">Browse Opportunities</h3>
                <p className="text-green-100">Explore internships and job openings</p>
              </div>
              <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
            </div>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Quick Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Career Readiness", path: "/career-readiness" },
              { label: "Skill Enhancement", path: "/skill-enhancement" },
              { label: "My Reports", path: "/student-reports" },
              { label: "Edit Profile", path: "/profile" },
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
