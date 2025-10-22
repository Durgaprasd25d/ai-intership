
import React from "react"
import { useState } from "react"
import { useParams, useNavigate } from "react-router"
import { ArrowLeft, MapPin, DollarSign, Calendar, Users, AlertCircle } from "lucide-react"

export default function JobDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [job] = useState({
    _id: id,
    title: "Senior React Developer",
    company: "Tech Company",
    description: "We are looking for an experienced React developer to join our team...",
    requirements: "5+ years of experience with React, Node.js, and MongoDB",
    location: "Bangalore, India",
    salary: "8-12 LPA",
    type: "Full-time",
    postedDate: "2024-01-15",
    deadline: "2024-02-15",
    applicants: 45,
  })
  const [applied, setApplied] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleApply = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/jobs/${id}/apply`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        setApplied(true)
      }
    } catch (err) {
      console.error("Failed to apply:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate("/jobs")}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8 animate-fade-in"
        >
          <ArrowLeft size={20} />
          Back to Jobs
        </button>

        <div className="bg-white rounded-xl shadow-md p-8 animate-scale-in">
          <div className="mb-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-4xl font-bold text-neutral-900 mb-2">{job.title}</h1>
                <p className="text-xl text-neutral-600">{job.company}</p>
              </div>
              <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-medium">{job.type}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-neutral-600 mb-8">
              <div className="flex items-center gap-2">
                <MapPin size={20} />
                {job.location}
              </div>
              <div className="flex items-center gap-2">
                <DollarSign size={20} />
                {job.salary}
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={20} />
                Posted: {job.postedDate}
              </div>
              <div className="flex items-center gap-2">
                <Users size={20} />
                {job.applicants} applicants
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-200 pt-8 mb-8">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">About the Role</h2>
            <p className="text-neutral-700 leading-relaxed mb-6">{job.description}</p>

            <h3 className="text-xl font-bold text-neutral-900 mb-3">Requirements</h3>
            <p className="text-neutral-700 leading-relaxed">{job.requirements}</p>
          </div>

          <div className="border-t border-neutral-200 pt-8">
            <div className="flex items-center justify-between mb-4">
              <p className="text-neutral-600">Application Deadline: {job.deadline}</p>
              {applied && (
                <div className="flex items-center gap-2 text-green-600 font-medium">
                  <AlertCircle size={20} />
                  Already Applied
                </div>
              )}
            </div>

            <button
              onClick={handleApply}
              disabled={applied || loading}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold disabled:opacity-50"
            >
              {loading ? "Applying..." : applied ? "Already Applied" : "Apply Now"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
