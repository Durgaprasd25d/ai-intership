
import React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { CheckCircle, Search } from "lucide-react"

export default function EmployerManagementComplete() {
  const { user } = useAuth()
  const [employers, setEmployers] = useState([])
  const [filteredEmployers, setFilteredEmployers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    fetchEmployers()
  }, [])

  useEffect(() => {
    filterEmployers()
  }, [employers, searchTerm])

  const fetchEmployers = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/employers`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      setEmployers(data.employers || [])
      setLoading(false)
    } catch (error) {
      console.error("Error fetching employers:", error)
      setLoading(false)
    }
  }

  const filterEmployers = () => {
    let filtered = employers
    if (searchTerm) {
      filtered = filtered.filter(
        (emp) =>
          emp.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          emp.userId?.email.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }
    setFilteredEmployers(filtered)
  }

  const verifyEmployer = async (employerId) => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/employers/${employerId}/verify`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      if (data.success) {
        fetchEmployers()
      }
    } catch (error) {
      console.error("Error verifying employer:", error)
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
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Employer Management</h1>
          <p className="text-neutral-600">Verify and manage employer accounts</p>
        </div>

        {/* Search */}
        <div className="mb-8 animate-fade-in">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-neutral-400" size={20} />
            <input
              type="text"
              placeholder="Search employers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Employers Table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden animate-fade-in">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-4 text-left text-neutral-700 font-bold">Company</th>
                  <th className="px-6 py-4 text-left text-neutral-700 font-bold">Contact</th>
                  <th className="px-6 py-4 text-left text-neutral-700 font-bold">Industry</th>
                  <th className="px-6 py-4 text-left text-neutral-700 font-bold">Status</th>
                  <th className="px-6 py-4 text-left text-neutral-700 font-bold">Jobs Posted</th>
                  <th className="px-6 py-4 text-left text-neutral-700 font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployers.map((employer, idx) => (
                  <tr key={employer._id} className="border-b border-neutral-200 hover:bg-neutral-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-neutral-900">{employer.companyName}</p>
                        <p className="text-neutral-600 text-sm">{employer.location}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-neutral-900">{employer.userId?.name}</p>
                        <p className="text-neutral-600 text-sm">{employer.userId?.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-neutral-700">{employer.industry || "N/A"}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          employer.isVerified ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {employer.isVerified ? "Verified" : "Pending"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-neutral-900 font-medium">{employer.jobsPosted || 0}</td>
                    <td className="px-6 py-4">
                      {!employer.isVerified && (
                        <button
                          onClick={() => verifyEmployer(employer._id)}
                          className="flex items-center gap-2 px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm font-medium"
                        >
                          <CheckCircle size={16} />
                          Verify
                        </button>
                      )}
                      {employer.isVerified && (
                        <span className="flex items-center gap-2 text-green-700 text-sm font-medium">
                          <CheckCircle size={16} />
                          Verified
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
