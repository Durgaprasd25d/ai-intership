
import React from "react"
import { useState } from "react"
import { useAuth } from "../../context/AuthContext"
import { Plus, X } from "lucide-react"

export default function PostJobComplete() {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    company: "",
    location: "",
    jobType: "internship",
    salary: { min: "", max: "", currency: "INR" },
    requiredSkills: [],
    requiredQualifications: [],
    department: [],
    minCGPA: "",
    duration: "",
    deadline: "",
  })
  const [newSkill, setNewSkill] = useState("")
  const [newQualification, setNewQualification] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    if (name.includes("salary")) {
      const key = name.split(".")[1]
      setFormData({
        ...formData,
        salary: { ...formData.salary, [key]: value },
      })
    } else {
      setFormData({ ...formData, [name]: value })
    }
  }

  const addSkill = () => {
    if (newSkill.trim()) {
      setFormData({
        ...formData,
        requiredSkills: [...formData.requiredSkills, newSkill],
      })
      setNewSkill("")
    }
  }

  const removeSkill = (idx) => {
    setFormData({
      ...formData,
      requiredSkills: formData.requiredSkills.filter((_, i) => i !== idx),
    })
  }

  const addQualification = () => {
    if (newQualification.trim()) {
      setFormData({
        ...formData,
        requiredQualifications: [...formData.requiredQualifications, newQualification],
      })
      setNewQualification("")
    }
  }

  const removeQualification = (idx) => {
    setFormData({
      ...formData,
      requiredQualifications: formData.requiredQualifications.filter((_, i) => i !== idx),
    })
  }

  const toggleDepartment = (dept) => {
    if (formData.department.includes(dept)) {
      setFormData({
        ...formData,
        department: formData.department.filter((d) => d !== dept),
      })
    } else {
      setFormData({
        ...formData,
        department: [...formData.department, dept],
      })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/jobs`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()
      if (data.success) {
        setSuccess(true)
        setFormData({
          title: "",
          description: "",
          company: "",
          location: "",
          jobType: "internship",
          salary: { min: "", max: "", currency: "INR" },
          requiredSkills: [],
          requiredQualifications: [],
          department: [],
          minCGPA: "",
          duration: "",
          deadline: "",
        })
        setTimeout(() => setSuccess(false), 3000)
      }
    } catch (error) {
      console.error("Error posting job:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Post a Job</h1>
          <p className="text-neutral-600">Create a new job or internship opportunity</p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg animate-fade-in">
            Job posted successfully! Students will start seeing your opportunity.
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
          {/* Basic Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">Basic Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-neutral-700 font-medium mb-2">Job Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g., Software Engineer Intern"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-neutral-700 font-medium mb-2">Company Name *</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  placeholder="Your company name"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-neutral-700 font-medium mb-2">Location *</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="e.g., Bangalore, India"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-neutral-700 font-medium mb-2">Job Type *</label>
                <select
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="internship">Internship</option>
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="contract">Contract</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-neutral-700 font-medium mb-2">Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe the job role, responsibilities, and what you're looking for..."
                rows="5"
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          {/* Salary Information */}
          <div className="mb-8 pb-8 border-b border-neutral-200">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">Salary Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-neutral-700 font-medium mb-2">Minimum Salary</label>
                <input
                  type="number"
                  name="salary.min"
                  value={formData.salary.min}
                  onChange={handleInputChange}
                  placeholder="0"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-neutral-700 font-medium mb-2">Maximum Salary</label>
                <input
                  type="number"
                  name="salary.max"
                  value={formData.salary.max}
                  onChange={handleInputChange}
                  placeholder="0"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-neutral-700 font-medium mb-2">Currency</label>
                <select
                  name="salary.currency"
                  value={formData.salary.currency}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="INR">INR</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>
            </div>
          </div>

          {/* Requirements */}
          <div className="mb-8 pb-8 border-b border-neutral-200">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">Requirements</h2>

            <div className="mb-6">
              <label className="block text-neutral-700 font-medium mb-2">Required Skills</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add a skill"
                  className="flex-1 px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={addSkill}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.requiredSkills.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                    <span>{skill}</span>
                    <button type="button" onClick={() => removeSkill(idx)} className="hover:text-blue-900">
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-neutral-700 font-medium mb-2">Minimum CGPA</label>
              <input
                type="number"
                name="minCGPA"
                value={formData.minCGPA}
                onChange={handleInputChange}
                placeholder="e.g., 7.0"
                step="0.1"
                min="0"
                max="10"
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-neutral-700 font-medium mb-2">Target Departments</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {["CSE", "ECE", "ME", "CE", "EE", "IT", "BT", "Management"].map((dept) => (
                  <label key={dept} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.department.includes(dept)}
                      onChange={() => toggleDepartment(dept)}
                      className="w-4 h-4 rounded border-neutral-300"
                    />
                    <span className="text-neutral-700">{dept}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">Additional Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-neutral-700 font-medium mb-2">Duration</label>
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  placeholder="e.g., 3 months"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-neutral-700 font-medium mb-2">Application Deadline</label>
                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 font-bold"
          >
            {loading ? "Posting..." : "Post Job"}
          </button>
        </form>
      </div>
    </div>
  )
}
