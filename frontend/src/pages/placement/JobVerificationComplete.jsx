
import React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { CheckCircle, AlertCircle } from "lucide-react"

export default function JobVerificationComplete() {
  const { user } = useAuth()
  const [verifications, setVerifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedVerification, setSelectedVerification] = useState(null)

  useEffect(() => {
    fetchVerifications()
  }, [])

  const fetchVerifications = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/placement/verifications`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      setVerifications(data.verifications || [])
      setLoading(false)
    } catch (error) {
      console.error("Error fetching verifications:", error)
      setLoading(false)
    }
  }

  const approveVerification = async (verificationId) => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/placement/verify-placement/${verificationId}/approve`,
        {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
        },
      )
      const data = await response.json()
      if (data.success) {
        fetchVerifications()
        setSelectedVerification(null)
      }
    } catch (error) {
      console.error("Error approving verification:", error)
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
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Job Verification</h1>
          <p className="text-neutral-600">Verify and approve student placements</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Verification List */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {verifications.length > 0 ? (
                verifications.map((verification, idx) => (
                  <div
                    key={verification._id}
                    className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all cursor-pointer animate-fade-in"
                    style={{ animationDelay: `${idx * 50}ms` }}
                    onClick={() => setSelectedVerification(verification)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-neutral-900">{verification.studentId?.userId?.name}</h3>
                        <p className="text-neutral-600 text-sm">{verification.jobId?.title}</p>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          verification.status === "verified"
                            ? "bg-green-100 text-green-700"
                            : verification.status === "rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {verification.status}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-neutral-600">
                      <span>Roll: {verification.studentId?.rollNumber}</span>
                      <span>Dept: {verification.studentId?.department}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-white rounded-xl">
                  <p className="text-neutral-600">No verifications pending</p>
                </div>
              )}
            </div>
          </div>

          {/* Verification Details */}
          {selectedVerification && (
            <div className="bg-white rounded-xl shadow-md p-6 animate-fade-in">
              <h3 className="text-xl font-bold text-neutral-900 mb-6">Verification Details</h3>

              <div className="space-y-4 mb-6 pb-6 border-b border-neutral-200">
                <div>
                  <p className="text-neutral-600 text-sm">Student Name</p>
                  <p className="text-neutral-900 font-bold">{selectedVerification.studentId?.userId?.name}</p>
                </div>

                <div>
                  <p className="text-neutral-600 text-sm">Job Title</p>
                  <p className="text-neutral-900 font-bold">{selectedVerification.jobId?.title}</p>
                </div>

                <div>
                  <p className="text-neutral-600 text-sm">Company</p>
                  <p className="text-neutral-900 font-bold">{selectedVerification.jobId?.company}</p>
                </div>

                <div>
                  <p className="text-neutral-600 text-sm">Status</p>
                  <p
                    className={`font-bold ${
                      selectedVerification.status === "verified"
                        ? "text-green-600"
                        : selectedVerification.status === "rejected"
                          ? "text-red-600"
                          : "text-yellow-600"
                    }`}
                  >
                    {selectedVerification.status}
                  </p>
                </div>
              </div>

              {selectedVerification.status === "pending" && (
                <div className="space-y-3">
                  <button
                    onClick={() => approveVerification(selectedVerification._id)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                  >
                    <CheckCircle size={20} />
                    Approve Verification
                  </button>
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium">
                    <AlertCircle size={20} />
                    Reject
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
