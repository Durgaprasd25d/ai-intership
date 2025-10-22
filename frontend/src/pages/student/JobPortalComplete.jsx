
import React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { Search, MapPin, Briefcase, DollarSign, Heart } from "lucide-react"
import { Link } from "react-router"

export default function JobPortalComplete() {
  const { user } = useAuth()
  const [jobs, setJobs] = useState([])
  const [filteredJobs, setFilteredJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filters, setFilters] = useState({
    jobType: "",
    department: "",
    minCGPA: "",
  })
  const [savedJobs, setSavedJobs] = useState([])

  useEffect(() => {
    fetchJobs()
  }, [])

  useEffect(() => {
    filterJobs()
  }, [jobs, searchTerm, filters])

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/jobs`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      setJobs(data.jobs || [])
      setLoading(false)
    } catch (error) {
      console.error("Error fetching jobs:", error)
      setLoading(false)
    }
  }

  const filterJobs = () => {
    let filtered = jobs

    if (searchTerm) {
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.company.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (filters.jobType) {
      filtered = filtered.filter((job) => job.jobType === filters.jobType)
    }

    if (filters.department) {
      filtered = filtered.filter((job) => job.department?.includes(filters.department))
    }

    if (filters.minCGPA) {
      filtered = filtered.filter((job) => !job.minCGPA || job.minCGPA <= Number.parseFloat(filters.minCGPA))
    }

    setFilteredJobs(filtered)
  }

  const applyJob = async (jobId) => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/jobs/${jobId}/apply`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      if (data.success) {
        alert("Application submitted successfully!")
      }
    } catch (error) {
      console.error("Error applying for job:", error)
    }
  }

  const toggleSaveJob = (jobId) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter((id) => id !== jobId))
    } else {
      setSavedJobs([...savedJobs, jobId])
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Job & Internship Portal</h1>
          <p className="text-neutral-600 text-lg">Discover opportunities matched to your profile</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8 animate-fade-in">
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-neutral-400" size={20} />
              <input
                type="text"
                placeholder="Search jobs by title or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select
              value={filters.jobType}
              onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Job Types</option>
              <option value="internship">Internship</option>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
            </select>

            <select
              value={filters.department}
              onChange={(e) => setFilters({ ...filters, department: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Departments</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="ME">ME</option>
              <option value="CE">CE</option>
            </select>

            <input
              type="number"
              placeholder="Min CGPA"
              value={filters.minCGPA}
              onChange={(e) => setFilters({ ...filters, minCGPA: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Jobs Grid */}
        <div className="space-y-4">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job, idx) => (
              <div
                key={job._id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-fade-in"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-neutral-900">{job.title}</h3>
                    <p className="text-neutral-600">{job.company}</p>
                  </div>
                  <button
                    onClick={() => toggleSaveJob(job._id)}
                    className={`p-2 rounded-lg transition-colors ${
                      savedJobs.includes(job._id) ? "bg-red-100 text-red-600" : "bg-neutral-100 text-neutral-600"
                    }`}
                  >
                    <Heart size={20} fill={savedJobs.includes(job._id) ? "currentColor" : "none"} />
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-neutral-600">
                    <Briefcase size={18} />
                    <span className="text-sm">{job.jobType}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600">
                    <MapPin size={18} />
                    <span className="text-sm">{job.location}</span>
                  </div>
                  {job.salary?.min && (
                    <div className="flex items-center gap-2 text-neutral-600">
                      <DollarSign size={18} />
                      <span className="text-sm">
                        {job.salary.min} - {job.salary.max}
                      </span>
                    </div>
                  )}
                  <div className="text-sm text-neutral-600">
                    {job.duration && <span>Duration: {job.duration}</span>}
                  </div>
                </div>

                <p className="text-neutral-700 mb-4">{job.description?.substring(0, 150)}...</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.requiredSkills?.slice(0, 3).map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {skill}
                    </span>
                  ))}
                  {job.requiredSkills?.length > 3 && (
                    <span className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs font-medium">
                      +{job.requiredSkills.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex gap-3">
                  <Link
                    to={`/job/${job._id}`}
                    className="flex-1 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-center font-medium"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={() => applyJob(job._id)}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-neutral-600 text-lg">No jobs found matching your criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
