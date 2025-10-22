
import React from "react"
import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { Menu, X, LogOut, User, BarChart3, Briefcase, Users, Settings } from "lucide-react"
import { useAuth } from "../context/AuthContext"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const { isAuthenticated, user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate("/")
    setIsOpen(false)
  }

  const getNavLinks = () => {
    if (!isAuthenticated || !user) return []

    const commonLinks = [{ label: "Profile", path: "/profile", icon: User }]

    const roleLinks = {
      student: [
        { label: "Dashboard", path: "/student-dashboard", icon: null },
        { label: "Career Readiness", path: "/career-readiness", icon: null },
        { label: "Recommendations", path: "/recommendations", icon: null },
        { label: "Jobs", path: "/jobs", icon: null },
        { label: "Skill Enhancement", path: "/skill-enhancement", icon: null },
        { label: "Reports", path: "/student-reports", icon: null },
      ],
      employer: [
        { label: "Dashboard", path: "/employer-dashboard", icon: null },
        { label: "Post Job", path: "/post-job", icon: Briefcase },
        { label: "Applicants", path: "/applicants", icon: Users },
        { label: "Reports", path: "/employer-reports", icon: null },
      ],
      admin: [
        { label: "Dashboard", path: "/admin-dashboard", icon: null },
        { label: "Analytics", path: "/university-analytics", icon: BarChart3 },
        { label: "Employers", path: "/employer-management", icon: Users },
        { label: "Settings", path: "/admin-settings", icon: Settings },
      ],
      placement_officer: [
        { label: "Dashboard", path: "/placement-dashboard", icon: null },
        { label: "Students", path: "/student-profiles", icon: Users },
        { label: "Verification", path: "/job-verification", icon: null },
        { label: "Reports", path: "/placement-reports", icon: null },
      ],
    }

    return [...(roleLinks[user.role] || []), ...commonLinks]
  }

  const navLinks = getNavLinks()

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg group-hover:shadow-lg transition-all">
              CP
            </div>
            <span className="font-bold text-xl text-neutral-900 hidden sm:inline">Career Platform</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {isAuthenticated ? (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-neutral-600 hover:text-blue-600 transition-all font-medium flex items-center gap-2"
                  >
                    {link.icon && <link.icon size={18} />}
                    {link.label}
                  </Link>
                ))}
                <div className="flex items-center gap-4 pl-4 border-l border-neutral-200">
                  <span className="text-sm text-neutral-600 font-medium px-3 py-1 bg-blue-50 rounded-full">
                    {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1).replace("_", " ")}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all font-medium"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-neutral-600 hover:text-blue-600 transition-all font-medium">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all font-medium"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-fade-in space-y-2">
            {isAuthenticated ? (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 text-neutral-600 hover:bg-neutral-100 rounded-lg transition-all"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="px-4 py-2">
                  <span className="text-sm text-neutral-600 font-medium px-3 py-1 bg-blue-50 rounded-full">
                    {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1).replace("_", " ")}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-all font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-4 py-2 text-neutral-600 hover:bg-neutral-100 rounded-lg transition-all"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all font-medium"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
