
import React from "react"
import { useState, useEffect } from "react"
import { User, Mail, BookOpen, Award } from "lucide-react"

export default function StudentProfiles() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await fetch(`${import.meta.env.VITE_API_URL}/students`, {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.ok) {
          const data = await response.json()
          setStudents(data.students || [])
        }
      } catch (err) {
        console.error("Failed to fetch students:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchStudents()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading student profiles...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Student Profiles</h1>
          <p className="text-neutral-600 text-lg">Review and verify student profiles</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {students.length === 0 ? (
            <div className="col-span-full bg-white rounded-xl shadow-md p-12 text-center animate-fade-in">
              <User size={48} className="mx-auto text-neutral-300 mb-4" />
              <p className="text-neutral-600 text-lg">No student profiles found</p>
            </div>
          ) : (
            students.map((student, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-scale-in"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900">{student.name}</h3>
                    <p className="text-neutral-600 text-sm">{student.rollNumber}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <User className="text-blue-600" size={20} />
                  </div>
                </div>

                <div className="space-y-2 text-sm text-neutral-600 mb-4">
                  <div className="flex items-center gap-2">
                    <Mail size={16} />
                    {student.email}
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen size={16} />
                    {student.department}
                  </div>
                  <div className="flex items-center gap-2">
                    <Award size={16} />
                    CGPA: {student.cgpa}
                  </div>
                </div>

                <button className="w-full py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all font-medium">
                  View Full Profile
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
