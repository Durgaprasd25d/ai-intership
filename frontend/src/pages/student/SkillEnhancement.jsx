
import React from "react"
import { useState } from "react"
import { CheckCircle, Lock, Star } from "lucide-react"

export default function SkillEnhancement() {
  const [skills] = useState([
    {
      id: 1,
      name: "JavaScript Fundamentals",
      category: "Programming",
      level: "Beginner",
      completed: true,
      rating: 4.8,
    },
    {
      id: 2,
      name: "React Advanced Patterns",
      category: "Frontend",
      level: "Intermediate",
      completed: true,
      rating: 4.9,
    },
    {
      id: 3,
      name: "Node.js Backend Development",
      category: "Backend",
      level: "Intermediate",
      completed: false,
      rating: 4.7,
    },
    { id: 4, name: "System Design", category: "Architecture", level: "Advanced", completed: false, rating: 4.6 },
    {
      id: 5,
      name: "Data Structures & Algorithms",
      category: "DSA",
      level: "Intermediate",
      completed: false,
      rating: 4.8,
    },
    { id: 6, name: "Cloud Computing with AWS", category: "Cloud", level: "Beginner", completed: false, rating: 4.5 },
  ])

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Skill Enhancement</h1>
          <p className="text-neutral-600 text-lg">Improve your skills with curated learning paths</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, idx) => (
            <div
              key={skill.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-scale-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-neutral-900">{skill.name}</h3>
                  <p className="text-neutral-600 text-sm">{skill.category}</p>
                </div>
                {skill.completed ? (
                  <CheckCircle className="text-green-600" size={24} />
                ) : (
                  <Lock className="text-neutral-400" size={24} />
                )}
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-neutral-700">{skill.level}</span>
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-medium">{skill.rating}</span>
                  </div>
                </div>
                <div className="w-full bg-neutral-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full"
                    style={{ width: skill.completed ? "100%" : "60%" }}
                  ></div>
                </div>
              </div>

              <button className="w-full py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all font-medium">
                {skill.completed ? "Review" : "Start Learning"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
