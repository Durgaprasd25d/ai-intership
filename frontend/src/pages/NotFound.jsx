import React from "react"
import { Link } from "react-router"
import { AlertCircle, ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="text-center animate-fade-in">
        <AlertCircle className="w-20 h-20 text-blue-600 mx-auto mb-6" />
        <h1 className="text-5xl font-bold text-neutral-900 mb-2">404</h1>
        <p className="text-2xl text-neutral-600 mb-4">Page Not Found</p>
        <p className="text-neutral-600 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist. Let's get you back on track.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-smooth font-semibold"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>
      </div>
    </div>
  )
}
