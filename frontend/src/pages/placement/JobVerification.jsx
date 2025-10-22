
import React from "react"
import { useState, useEffect } from "react"
import { CheckCircle, XCircle, Briefcase, Calendar } from "lucide-react"

export default function JobVerification() {
  const [placements, setPlacements] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPlacements = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await fetch(`${import.meta.env.VITE_API_URL}/placements`, {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.ok) {
          const data = await response.json()
          setPlacements(data.placements || [])
        }
      } catch (err) {
        console.error("Failed to fetch placements:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchPlacements()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading placements...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Job Verification</h1>
          <p className="text-neutral-600 text-lg">Verify and approve student placements</p>
        </div>

        <div className="space-y-4">
          {placements.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center animate-fade-in">
              <Briefcase size={48} className="mx-auto text-neutral-300 mb-4" />
              <p className="text-neutral-600 text-lg">No placements to verify</p>
            </div>
          ) : (
            placements.map((placement, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-scale-in"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900">{placement.studentName}</h3>
                    <p className="text-neutral-600">
                      {placement.jobTitle} at {placement.company}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${placement.verified ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
                  >
                    {placement.verified ? "Verified" : "Pending"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-neutral-600 mb-4">
                  <div className="flex items-center gap-2">
                    <Briefcase size={16} />
                    {placement.jobType}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    Joined: {placement.joinDate}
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
