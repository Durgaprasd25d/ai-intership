import React from "react"
import { Link } from "react-router"
import { ArrowRight, Zap, Users, TrendingUp, Brain } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6 leading-tight">
                Empower Your Career with{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  AI Intelligence
                </span>
              </h1>
              <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                Discover personalized career paths, get matched with internships, and unlock your potential with our
                AI-powered platform designed for BPUT students.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-smooth font-semibold flex items-center justify-center gap-2"
                >
                  Get Started <ArrowRight size={20} />
                </Link>
                <Link
                  to="/login"
                  className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-smooth font-semibold"
                >
                  Sign In
                </Link>
              </div>
            </div>
            <div className="animate-slide-in-right">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-2xl blur-3xl opacity-20"></div>
                <div className="relative bg-white rounded-2xl p-8 shadow-xl">
                  <div className="space-y-4">
                    <div className="h-4 bg-blue-200 rounded w-3/4"></div>
                    <div className="h-4 bg-blue-100 rounded w-full"></div>
                    <div className="h-4 bg-blue-100 rounded w-5/6"></div>
                    <div className="pt-4 border-t border-neutral-200">
                      <div className="h-3 bg-indigo-200 rounded w-1/2 mb-2"></div>
                      <div className="h-3 bg-indigo-100 rounded w-2/3"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">Why Choose Career Platform?</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Leverage cutting-edge AI technology to make informed career decisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Brain,
                title: "AI Recommendations",
                description: "Get personalized career paths based on your skills and interests",
              },
              {
                icon: Zap,
                title: "Smart Matching",
                description: "Find internships and jobs perfectly aligned with your profile",
              },
              {
                icon: TrendingUp,
                title: "Career Growth",
                description: "Track your progress and improve your career readiness score",
              },
              {
                icon: Users,
                title: "Industry Connect",
                description: "Connect with top companies and placement opportunities",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-neutral-50 rounded-xl hover:shadow-lg transition-smooth animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <feature.icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-neutral-900 mb-2">{feature.title}</h3>
                <p className="text-neutral-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Career?</h2>
          <p className="text-lg text-blue-100 mb-8">Join thousands of BPUT students already using Career Platform</p>
          <Link
            to="/register"
            className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg hover:shadow-lg transition-smooth font-semibold"
          >
            Start Your Journey Today
          </Link>
        </div>
      </section>
    </div>
  )
}
