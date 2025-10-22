
import React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { Settings, Lock, Globe } from "lucide-react"

export default function AdminSettingsComplete() {
  const { user } = useAuth()
  const [settings, setSettings] = useState(null)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    platformName: "",
    supportEmail: "",
    maxJobPostingsPerMonth: 50,
    freeJobPostings: 5,
    premiumPrice: 999,
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/settings`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      setSettings(data.settings)
      setFormData(data.settings)
      setLoading(false)
    } catch (error) {
      console.error("Error fetching settings:", error)
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: isNaN(value) ? value : Number(value),
    })
  }

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/settings`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })
      const data = await response.json()
      if (data.success) {
        alert("Settings updated successfully!")
      }
    } catch (error) {
      console.error("Error saving settings:", error)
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
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Platform Settings</h1>
          <p className="text-neutral-600 text-lg">Manage platform configuration and policies</p>
        </div>

        {/* Settings Sections */}
        <div className="space-y-8">
          {/* General Settings */}
          <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
              <Globe size={24} className="text-blue-600" />
              General Settings
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-neutral-700 font-medium mb-2">Platform Name</label>
                <input
                  type="text"
                  name="platformName"
                  value={formData.platformName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-neutral-700 font-medium mb-2">Support Email</label>
                <input
                  type="email"
                  name="supportEmail"
                  value={formData.supportEmail}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Job Posting Settings */}
          <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in" style={{ animationDelay: "100ms" }}>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
              <Settings size={24} className="text-green-600" />
              Job Posting Limits
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-neutral-700 font-medium mb-2">Max Postings Per Month</label>
                <input
                  type="number"
                  name="maxJobPostingsPerMonth"
                  value={formData.maxJobPostingsPerMonth}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-neutral-700 font-medium mb-2">Free Job Postings</label>
                <input
                  type="number"
                  name="freeJobPostings"
                  value={formData.freeJobPostings}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-neutral-700 font-medium mb-2">Premium Price (INR)</label>
                <input
                  type="number"
                  name="premiumPrice"
                  value={formData.premiumPrice}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-white rounded-xl shadow-md p-8 animate-fade-in" style={{ animationDelay: "200ms" }}>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
              <Lock size={24} className="text-purple-600" />
              Security Settings
            </h2>

            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-neutral-300" defaultChecked />
                <span className="text-neutral-700">Require email verification for new accounts</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-neutral-300" defaultChecked />
                <span className="text-neutral-700">Enable two-factor authentication</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-neutral-300" defaultChecked />
                <span className="text-neutral-700">Log all admin activities</span>
              </label>
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all font-bold"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  )
}
