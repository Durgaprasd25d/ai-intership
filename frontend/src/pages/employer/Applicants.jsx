
import React from "react"
import { useState, useEffect } from "react"
import { User, Mail, Phone, FileText, CheckCircle, XCircle } from "lucide-react"

export default function Applicants() {
  const [applicants, setApplicants] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await fetch(`${import.meta.env.VITE_API_URL}/applicants`, {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.ok) {
          const data = await response.json()
          setApplicants(data.applicants || [])
        }
      } catch (err) {
        console.error("Failed to fetch applicants:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchApplicants()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading applicants...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Applicants</h1>
          <p className="text-neutral-600 text-lg">Review and manage candidate applications</p>
        </div>

        <div className="space-y-4">
          {applicants.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center animate-fade-in">
              <User size={48} className="mx-auto text-neutral-300 mb-4" />
              <p className="text-neutral-600 text-lg">No applicants yet</p>
            </div>
          ) : (
            applicants.map((applicant, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-scale-in"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900">{applicant.studentName}</h3>
                    <p className="text-neutral-600">{applicant.jobTitle}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-all">
                      <CheckCircle size={20} />
                    </button>
                    <button className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all">
                      <XCircle size={20} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-neutral-600 mb-4">
                  <div className="flex items-center gap-2">
                    <Mail size={16} />
                    {applicant.email}
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={16} />
                    {applicant.phone}
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText size={16} />
                    <a href="#" className="text-blue-600 hover:underline">
                      View Resume
                    </a>
                  </div>
                </div>

                <p className="text-neutral-700 text-sm">{applicant.coverLetter}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
