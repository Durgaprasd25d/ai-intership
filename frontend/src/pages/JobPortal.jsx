
import React from "react"
import { useState, useEffect } from "react"
import { Link } from "react-router"
import { Search, Filter, Briefcase, MapPin, DollarSign } from "lucide-react"

export default function JobPortal() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("")
  const [filterDept, setFilterDept] = useState("")

  useEffect(() => {
    fetchJobs()
  }, [searchTerm, filterType, filterDept])

  const fetchJobs = async () => {
    try {
      const params = new URLSearchParams()
      if (searchTerm) params.append("search", searchTerm)
      if (filterType) params.append("jobType", filterType)
      if (filterDept) params.append("department", filterDept)

      const response = await fetch(`${import.meta.env.VITE_API_URL}/jobs?${params}`)
      const data = await response.json()
      setJobs(data.jobs || [])
    } catch (error) {
      console.error("Error fetching jobs:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="animate-fade-in">
        <h1 className="text-4xl font-bold text-neutral-900 mb-2">Job Portal</h1>
        <p className="text-lg text-neutral-600 mb-8">Discover internships and job opportunities</p>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-neutral-400" size={20} />
              <input
                type="text"
                placeholder="Search jobs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-smooth"
              />
            </div>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-smooth"
            >
              <option value="">All Types</option>
              <option value="internship">Internship</option>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
            </select>

            <select
              value={filterDept}
              onChange={(e) => setFilterDept(e.target.value)}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-smooth"
            >
              <option value="">All Departments</option>
              <option value="CSE">Computer Science</option>
              <option value="ECE">Electronics</option>
              <option value="ME">Mechanical</option>
              <option value="CE">Civil</option>
            </select>

            <button
              onClick={fetchJobs}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth font-semibold flex items-center justify-center gap-2"
            >
              <Filter size={20} />
              Apply
            </button>
          </div>
        </div>

        {/* Jobs List */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600 font-medium">Loading jobs...</p>
            </div>
          </div>
        ) : jobs.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <Briefcase className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-neutral-900 mb-2">No Jobs Found</h2>
            <p className="text-neutral-600">Try adjusting your search filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {jobs.map((job, index) => (
              <Link
                key={job._id}
                to={`/jobs/${job._id}`}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-smooth animate-slide-in-left group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-neutral-900 group-hover:text-blue-600 transition-smooth mb-2">
                      {job.title}
                    </h3>
                    <p className="text-neutral-600 font-semibold mb-3">{job.company}</p>

                    <div className="flex flex-wrap gap-4 text-sm text-neutral-600 mb-4">
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase size={16} />
                        {job.jobType}
                      </div>
                      {job.salary?.min && (
                        <div className="flex items-center gap-1">
                          <DollarSign size={16} />
                          {job.salary.min} - {job.salary.max}
                        </div>
                      )}
                    </div>

                    <p className="text-neutral-600 line-clamp-2 mb-4">{job.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {job.requiredSkills.slice(0, 3).map((skill, i) => (
                        <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                          {skill}
                        </span>
                      ))}
                      {job.requiredSkills.length > 3 && (
                        <span className="px-2 py-1 bg-neutral-100 text-neutral-700 rounded text-xs font-medium">
                          +{job.requiredSkills.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-semibold text-sm">
                      View Details
                    </span>
                    <p className="text-xs text-neutral-500">Deadline: {new Date(job.deadline).toLocaleDateString()}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
