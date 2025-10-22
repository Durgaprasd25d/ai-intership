
import React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { Plus, Edit2, X } from "lucide-react"

export default function StudentProfileComplete() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editMode, setEditMode] = useState(false)
  const [newSkill, setNewSkill] = useState("")
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    technologies: [],
    link: "",
  })

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/student/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      setProfile(data.student)
      setLoading(false)
    } catch (error) {
      console.error("Error fetching profile:", error)
      setLoading(false)
    }
  }

  const addSkill = async () => {
    if (!newSkill.trim()) return
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/student/skills`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ skill: newSkill }),
      })
      const data = await response.json()
      setProfile(data.student)
      setNewSkill("")
    } catch (error) {
      console.error("Error adding skill:", error)
    }
  }

  const addProject = async () => {
    if (!newProject.title.trim()) return
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/student/projects`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProject),
      })
      const data = await response.json()
      setProfile(data.student)
      setNewProject({ title: "", description: "", technologies: [], link: "" })
    } catch (error) {
      console.error("Error adding project:", error)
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">My Profile</h1>
          <p className="text-neutral-600">Build your professional profile to attract opportunities</p>
        </div>

        {/* Profile Overview */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8 animate-fade-in">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-neutral-900">{profile?.userId?.name}</h2>
              <p className="text-neutral-600">
                {profile?.department} - Semester {profile?.semester}
              </p>
              <p className="text-neutral-600">Roll: {profile?.rollNumber}</p>
            </div>
            <button
              onClick={() => setEditMode(!editMode)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {editMode ? <X size={20} /> : <Edit2 size={20} />}
              {editMode ? "Cancel" : "Edit"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-neutral-600 text-sm">CGPA</p>
              <p className="text-2xl font-bold text-blue-600">{profile?.cgpa || "N/A"}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-neutral-600 text-sm">Career Readiness</p>
              <p className="text-2xl font-bold text-green-600">{profile?.careerReadinessScore || 0}%</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-neutral-600 text-sm">Applications</p>
              <p className="text-2xl font-bold text-purple-600">{profile?.appliedJobs?.length || 0}</p>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8 animate-fade-in">
          <h3 className="text-2xl font-bold text-neutral-900 mb-6">Skills</h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {profile?.skills?.map((skill, idx) => (
              <span key={idx} className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>

          {editMode && (
            <div className="flex gap-2">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Add a new skill"
                className="flex-1 px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={addSkill}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Plus size={20} />
                Add
              </button>
            </div>
          )}
        </div>

        {/* Projects Section */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8 animate-fade-in">
          <h3 className="text-2xl font-bold text-neutral-900 mb-6">Projects</h3>

          <div className="space-y-4 mb-6">
            {profile?.projects?.map((project, idx) => (
              <div
                key={idx}
                className="p-4 border border-neutral-200 rounded-lg hover:border-blue-300 transition-colors"
              >
                <h4 className="font-bold text-neutral-900">{project.title}</h4>
                <p className="text-neutral-600 text-sm mt-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.technologies?.map((tech, i) => (
                    <span key={i} className="px-2 py-1 bg-neutral-100 text-neutral-700 rounded text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 text-sm mt-2 hover:underline"
                  >
                    View Project →
                  </a>
                )}
              </div>
            ))}
          </div>

          {editMode && (
            <div className="p-4 border-2 border-dashed border-neutral-300 rounded-lg">
              <input
                type="text"
                value={newProject.title}
                onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                placeholder="Project Title"
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                placeholder="Project Description"
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
              />
              <input
                type="text"
                value={newProject.link}
                onChange={(e) => setNewProject({ ...newProject, link: e.target.value })}
                placeholder="Project Link"
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={addProject}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Plus size={20} />
                Add Project
              </button>
            </div>
          )}
        </div>

        {/* Certifications Section */}
        <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
          <h3 className="text-2xl font-bold text-neutral-900 mb-6">Certifications</h3>

          <div className="space-y-4">
            {profile?.certifications?.map((cert, idx) => (
              <div key={idx} className="p-4 border border-neutral-200 rounded-lg">
                <h4 className="font-bold text-neutral-900">{cert.name}</h4>
                <p className="text-neutral-600 text-sm">by {cert.issuer}</p>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 text-sm mt-2 hover:underline"
                  >
                    View Credential →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
