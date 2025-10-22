
import React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { Search } from "lucide-react"

export default function StudentProfilesComplete() {
  const { user } = useAuth()
  const [students, setStudents] = useState([])
  const [filteredStudents, setFilteredStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("")

  useEffect(() => {
    fetchStudents()
  }, [])

  useEffect(() => {
    filterStudents()
  }, [students, searchTerm, departmentFilter])

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/placement/students`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      setStudents(data.students || [])
      setLoading(false)
    } catch (error) {
      console.error("Error fetching students:", error)
      setLoading(false)
    }
  }

  const filterStudents = () => {
    let filtered = students

    if (searchTerm) {
      filtered = filtered.filter(
        (student) =>
          student.userId?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (departmentFilter) {
      filtered = filtered.filter((student) => student.department === departmentFilter)
    }

    setFilteredStudents(filtered.sort((a, b) => b.careerReadinessScore - a.careerReadinessScore))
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Student Profiles</h1>
          <p className="text-neutral-600">Monitor and verify student placements</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-neutral-400" size={20} />
              <input
                type="text"
                placeholder="Search by name or roll number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Departments</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="ME">ME</option>
              <option value="CE">CE</option>
              <option value="EE">EE</option>
              <option value="IT">IT</option>
            </select>
          </div>
        </div>

        {/* Students Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student, idx) => (
              <div
                key={student._id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-fade-in"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-neutral-900">{student.userId?.name}</h3>
                  <p className="text-neutral-600 text-sm">{student.rollNumber}</p>
                  <p className="text-neutral-600 text-sm">
                    {student.department} - Sem {student.semester}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-neutral-600 text-xs">CGPA</p>
                    <p className="text-lg font-bold text-blue-600">{student.cgpa || "N/A"}</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-neutral-600 text-xs">Readiness</p>
                    <p className="text-lg font-bold text-green-600">{student.careerReadinessScore}%</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-neutral-600 text-xs mb-2">Skills ({student.skills?.length || 0})</p>
                  <div className="flex flex-wrap gap-1">
                    {student.skills?.slice(0, 3).map((skill, i) => (
                      <span key={i} className="px-2 py-1 bg-neutral-100 text-neutral-700 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                    {student.skills?.length > 3 && (
                      <span className="px-2 py-1 bg-neutral-100 text-neutral-700 rounded text-xs">
                        +{student.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm">
                  View Details
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-neutral-600">No students found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
