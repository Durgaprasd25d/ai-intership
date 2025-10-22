import React from "react"
import { Link } from "react-router"
import { Github, Linkedin, Twitter, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                CP
              </div>
              <span className="font-bold text-lg">Career Platform</span>
            </div>
            <p className="text-neutral-400 text-sm">AI-powered career recommendations for BPUT students.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <Link to="/" className="hover:text-blue-400 transition-smooth">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="hover:text-blue-400 transition-smooth">
                  Jobs
                </Link>
              </li>
              <li>
                <Link to="/recommendations" className="hover:text-blue-400 transition-smooth">
                  Recommendations
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <a href="#" className="hover:text-blue-400 transition-smooth">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-smooth">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-smooth">
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="text-neutral-400 hover:text-blue-400 transition-smooth">
                <Github size={20} />
              </a>
              <a href="#" className="text-neutral-400 hover:text-blue-400 transition-smooth">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-neutral-400 hover:text-blue-400 transition-smooth">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-neutral-400 hover:text-blue-400 transition-smooth">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-neutral-400">
          <p>&copy; 2025 Career Platform. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-blue-400 transition-smooth">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-400 transition-smooth">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
