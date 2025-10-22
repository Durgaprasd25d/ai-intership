
import React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { CheckCircle, XCircle, Clock, MessageSquare } from "lucide-react"

export default function ApplicantsComplete() {
  const { user } = useAuth()
  const [applicants, setApplicants] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedApplicant, setSelectedApplicant] = useState(null)
  const [feedback, setFeedback] = useState("")
  const [feedbackRating, setFeedbackRating] = useState(5)

  useEffect(() => {
    fetchApplicants()
  }, [])

  const fetchApplicants = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/employer/applicants`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      setApplicants(data.applications || [])
      setLoading(false)
    } catch (error) {
      console.error("Error fetching applicants:", error)
      setLoading(false)
    }
  }

  const updateApplicationStatus = async (applicationId, status) => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/jobs/${applicationId}/status`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      })
      const data = await response.json()
      if (data.success) {
        fetchApplicants()
      }
    } catch (error) {
      console.error("Error updating status:", error)
    }
  }

  const sendFeedback = async () => {
    if (!selectedApplicant || !feedback.trim()) return

    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/employer/feedback`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          toUserId: selectedApplicant.studentId.userId._id,
          jobId: selectedApplicant.jobId._id,
          rating: feedbackRating,
          comment: feedback,
          category: "overall",
        }),
      })
      const data = await response.json()
      if (data.success) {
        alert("Feedback sent successfully!")
        setFeedback("")
        setFeedbackRating(5)
        setSelectedApplicant(null)
      }
    } catch (error) {
      console.error("Error sending feedback:", error)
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
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Applicants</h1>
          <p className="text-neutral-600">Review and manage job applications</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Applicants List */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {applicants.length > 0 ? (
                applicants.map((applicant, idx) => (
                  <div
                    key={applicant._id}
                    className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all cursor-pointer animate-fade-in"
                    style={{ animationDelay: `${idx * 50}ms` }}
                    onClick={() => setSelectedApplicant(applicant)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-neutral-900">{applicant.studentId?.userId?.name}</h3>
                        <p className="text-neutral-600 text-sm">{applicant.jobId?.title}</p>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          applicant.status === "accepted"
                            ? "bg-green-100 text-green-700"
                            : applicant.status === "rejected"
                              ? "bg-red-100 text-red-700"
                              : applicant.status === "shortlisted"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {applicant.status}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-neutral-600 text-sm">Match Score</p>
                        <p className="text-2xl font-bold text-blue-600">{applicant.matchScore}%</p>
                      </div>
                      <div>
                        <p className="text-neutral-600 text-sm">Applied On</p>
                        <p className="text-neutral-900 font-medium">
                          {new Date(applicant.appliedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          updateApplicationStatus(applicant._id, "shortlisted")
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
                      >
                        <Clock size={16} />
                        Shortlist
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          updateApplicationStatus(applicant._id, "accepted")
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm font-medium"
                      >
                        <CheckCircle size={16} />
                        Accept
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          updateApplicationStatus(applicant._id, "rejected")
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium"
                      >
                        <XCircle size={16} />
                        Reject
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-white rounded-xl">
                  <p className="text-neutral-600">No applicants yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Applicant Details & Feedback */}
          {selectedApplicant && (
            <div className="bg-white rounded-xl shadow-md p-6 animate-fade-in">
              <h3 className="text-xl font-bold text-neutral-900 mb-4">Applicant Details</h3>

              <div className="mb-6 pb-6 border-b border-neutral-200">
                <p className="text-neutral-600 text-sm mb-1">Name</p>
                <p className="text-neutral-900 font-bold">{selectedApplicant.studentId?.userId?.name}</p>

                <p className="text-neutral-600 text-sm mb-1 mt-3">Email</p>
                <p className="text-neutral-900">{selectedApplicant.studentId?.userId?.email}</p>

                <p className="text-neutral-600 text-sm mb-1 mt-3">Phone</p>
                <p className="text-neutral-900">{selectedApplicant.studentId?.userId?.phone || "N/A"}</p>

                <p className="text-neutral-600 text-sm mb-1 mt-3">Department</p>
                <p className="text-neutral-900">{selectedApplicant.studentId?.department}</p>

                <p className="text-neutral-600 text-sm mb-1 mt-3">CGPA</p>
                <p className="text-neutral-900">{selectedApplicant.studentId?.cgpa}</p>
              </div>

              {/* Send Feedback */}
              <div>
                <h4 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
                  <MessageSquare size={20} />
                  Send Feedback
                </h4>

                <div className="mb-3">
                  <label className="block text-neutral-700 text-sm font-medium mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setFeedbackRating(star)}
                        className={`text-2xl transition-colors ${
                          star <= feedbackRating ? "text-yellow-400" : "text-neutral-300"
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Write your feedback..."
                  rows="4"
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
                />

                <button
                  onClick={sendFeedback}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Send Feedback
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
