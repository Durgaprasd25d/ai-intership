
import React from "react"
import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router"
import { MapPin, DollarSign, Briefcase, Calendar, AlertCircle, Bookmark, Send } from "lucide-react"

export default function JobDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [applying, setApplying] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    fetchJobDetails()
  }, [id])

  const fetchJobDetails = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/jobs/${id}`)
      const data = await response.json()
      setJob(data.job)
    } catch (error) {
      setError("Failed to load job details")
    } finally {
      setLoading(false)
    }
  }

  const handleApply = async () => {
    setApplying(true)
    setError("")
    setSuccess("")

    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/jobs/${id}/apply`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to apply")
      }

      setSuccess("Applied successfully!")
      setTimeout(() => navigate("/jobs"), 2000)
    } catch (err) {
      setError(err.message)
    } finally {
      setApplying(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)

    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/jobs/${id}/save`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        setIsSaved(!isSaved)
      }
    } catch (error) {
      console.error("Error saving job:", error)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading job details...</p>
        </div>
      </div>
    )
  }

  if (!job) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <AlertCircle className="w-16 h-16 text-red-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Job Not Found</h2>
          <p className="text-neutral-600">The job you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="animate-fade-in">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 animate-fade-in">
            <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3 animate-fade-in">
            <AlertCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-green-700">{success}</p>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
            <div>
              <h1 className="text-4xl font-bold text-neutral-900 mb-2">{job.title}</h1>
              <p className="text-2xl text-neutral-600 font-semibold mb-4">{job.company}</p>

              <div className="flex flex-wrap gap-6 text-neutral-600">
                <div className="flex items-center gap-2">
                  <MapPin size={20} className="text-blue-600" />
                  {job.location}
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase size={20} className="text-blue-600" />
                  {job.jobType}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={20} className="text-blue-600" />
                  Deadline: {new Date(job.deadline).toLocaleDateString()}
                </div>
                {job.salary?.min && (
                  <div className="flex items-center gap-2">
                    <DollarSign size={20} className="text-blue-600" />
                    {job.salary.min} - {job.salary.max}
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-smooth font-semibold flex items-center gap-2 disabled:opacity-50"
              >
                <Bookmark size={20} />
                {isSaved ? "Saved" : "Save"}
              </button>
              <button
                onClick={handleApply}
                disabled={applying}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-smooth font-semibold flex items-center gap-2 disabled:opacity-50"
              >
                <Send size={20} />
                {applying ? "Applying..." : "Apply Now"}
              </button>
            </div>
          </div>

          <div className="border-t border-neutral-200 pt-8">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">Job Description</h2>
            <p className="text-neutral-600 whitespace-pre-wrap leading-relaxed mb-8">{job.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {job.requiredSkills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4">Qualifications</h3>
                <ul className="space-y-2">
                  {job.requiredQualifications.map((qual, i) => (
                    <li key={i} className="flex items-start gap-2 text-neutral-600">
                      <span className="text-blue-600 font-bold mt-1">•</span>
                      {qual}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {job.minCGPA && (
              <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-neutral-900 font-semibold">
                  Minimum CGPA Required: <span className="text-blue-600">{job.minCGPA}</span>
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/jobs")}
            className="flex-1 px-6 py-3 border-2 border-neutral-300 text-neutral-900 rounded-lg hover:bg-neutral-50 transition-smooth font-semibold"
          >
            Back to Jobs
          </button>
          <button
            onClick={handleApply}
            disabled={applying}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-smooth font-semibold disabled:opacity-50"
          >
            {applying ? "Applying..." : "Apply Now"}
          </button>
        </div>
      </div>
    </div>
  )
}
