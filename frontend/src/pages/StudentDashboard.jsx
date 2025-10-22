
import React from "react"
import { useEffect, useState } from "react"
import { Link } from "react-router"
import { TrendingUp, Briefcase, BookOpen, Award } from "lucide-react"

export default function StudentDashboard({ user }) {
  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await fetch(`${import.meta.env.VITE_API_URL}/student/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await response.json()
        setStudent(data.student)
      } catch (error) {
        console.error("Error fetching student:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchStudent()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Welcome Section */}
      <div className="mb-12 animate-fade-in">
        <h1 className="text-4xl font-bold text-neutral-900 mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-lg text-neutral-600">Here's your career journey overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          {
            icon: TrendingUp,
            label: "Career Readiness",
            value: `${student?.careerReadinessScore || 0}%`,
            color: "blue",
          },
          {
            icon: Briefcase,
            label: "Jobs Applied",
            value: student?.appliedJobs?.length || 0,
            color: "green",
          },
          {
            icon: BookOpen,
            label: "Certifications",
            value: student?.certifications?.length || 0,
            color: "purple",
          },
          {
            icon: Award,
            label: "Projects",
            value: student?.projects?.length || 0,
            color: "orange",
          },
        ].map((stat, index) => (
          <div
            key={index}
            className={`p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-smooth animate-slide-in-left`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center mb-4`}>
              <stat.icon className={`text-${stat.color}-600`} size={24} />
            </div>
            <p className="text-neutral-600 text-sm mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-neutral-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Link
          to="/recommendations"
          className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200 hover:shadow-lg transition-smooth group animate-fade-in"
        >
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-smooth">
            <TrendingUp size={24} />
          </div>
          <h3 className="text-xl font-bold text-neutral-900 mb-2">Get Recommendations</h3>
          <p className="text-neutral-600">Discover personalized career paths based on your profile</p>
        </Link>

        <Link
          to="/jobs"
          className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200 hover:shadow-lg transition-smooth group animate-fade-in"
          style={{ animationDelay: "100ms" }}
        >
          <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-smooth">
            <Briefcase size={24} />
          </div>
          <h3 className="text-xl font-bold text-neutral-900 mb-2">Browse Jobs</h3>
          <p className="text-neutral-600">Explore internships and job opportunities</p>
        </Link>

        <Link
          to="/profile"
          className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200 hover:shadow-lg transition-smooth group animate-fade-in"
          style={{ animationDelay: "200ms" }}
        >
          <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-smooth">
            <Award size={24} />
          </div>
          <h3 className="text-xl font-bold text-neutral-900 mb-2">Update Profile</h3>
          <p className="text-neutral-600">Add skills, projects, and certifications</p>
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
        <h2 className="text-2xl font-bold text-neutral-900 mb-6">Your Profile Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold text-neutral-900 mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {student?.skills?.length > 0 ? (
                student.skills.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-neutral-500">No skills added yet</p>
              )}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-neutral-900 mb-4">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {student?.interests?.length > 0 ? (
                student.interests.map((interest, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
                  >
                    {interest}
                  </span>
                ))
              ) : (
                <p className="text-neutral-500">No interests added yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
