
import React from "react"
import { useState, useEffect } from "react"
import { CheckCircle, XCircle, Mail, Building2 } from "lucide-react"

export default function EmployerManagement() {
  const [employers, setEmployers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEmployers = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await fetch(`${import.meta.env.VITE_API_URL}/employers`, {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.ok) {
          const data = await response.json()
          setEmployers(data.employers || [])
        }
      } catch (err) {
        console.error("Failed to fetch employers:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchEmployers()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading employers...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Employer Management</h1>
          <p className="text-neutral-600 text-lg">Verify and manage employer accounts</p>
        </div>

        <div className="space-y-4">
          {employers.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center animate-fade-in">
              <Building2 size={48} className="mx-auto text-neutral-300 mb-4" />
              <p className="text-neutral-600 text-lg">No employers to manage</p>
            </div>
          ) : (
            employers.map((employer, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-scale-in"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900">{employer.companyName}</h3>
                    <p className="text-neutral-600">{employer.contactPerson}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${employer.verified ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
                  >
                    {employer.verified ? "Verified" : "Pending"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-neutral-600 mb-4">
                  <div className="flex items-center gap-2">
                    <Mail size={16} />
                    {employer.name}
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 size={16} />
                    {employer.email}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-all">
                    <CheckCircle size={18} />
                    Approve
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all">
                    <XCircle size={18} />
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
