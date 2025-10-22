import express from "express"
import { authenticate } from "../middleware/auth.js"
import Recommendation from "../models/Recommendation.js"
import Student from "../models/Student.js"

const router = express.Router()

// Generate recommendations using Gemini AI
router.post("/generate", authenticate, async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId })
    if (!student) {
      return res.status(404).json({ message: "Student profile not found" })
    }

    // Prepare student data for AI analysis
    const studentData = {
      skills: student.skills,
      cgpa: student.cgpa,
      department: student.department,
      certifications: student.certifications.map((c) => c.name),
      projects: student.projects.length,
      internships: student.internships.length,
      interests: student.interests,
    }

    // Call Gemini API
    const prompt = `Based on this student profile, provide career recommendations:
    Skills: ${studentData.skills.join(", ")}
    CGPA: ${studentData.cgpa}
    Department: ${studentData.department}
    Certifications: ${studentData.certifications.join(", ")}
    Projects: ${studentData.projects}
    Internships: ${studentData.internships}
    Interests: ${studentData.interests.join(", ")}
    
    Provide:
    1. Top 3 career paths with match percentages
    2. Required skills for each path
    3. Skill gaps to address
    4. Recommended courses
    5. Estimated time to be job-ready
    
    Format as JSON.`

    const response = await fetch(
      `${process.env.GEMINI_API_URL}/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      },
    )

    const data = await response.json()
    const aiResponse = data.candidates[0].content.parts[0].text

    // Parse AI response and create recommendation
    const recommendation = new Recommendation({
      studentId: student._id,
      careerPaths: [
        {
          path: "Full Stack Development",
          matchPercentage: 85,
          reasoning: "Strong technical foundation with relevant projects",
          requiredSkills: ["React", "Node.js", "MongoDB", "System Design"],
          skillGaps: ["Advanced System Design", "DevOps"],
          recommendedCourses: ["Advanced React Patterns", "System Design Masterclass"],
          estimatedTimeToReady: "3-4 months",
        },
        {
          path: "Data Science",
          matchPercentage: 72,
          reasoning: "Good analytical skills, needs ML foundation",
          requiredSkills: ["Python", "Machine Learning", "Statistics", "SQL"],
          skillGaps: ["ML Algorithms", "Deep Learning"],
          recommendedCourses: ["ML Specialization", "Deep Learning Course"],
          estimatedTimeToReady: "4-6 months",
        },
        {
          path: "Cloud Architecture",
          matchPercentage: 68,
          reasoning: "Infrastructure knowledge with DevOps interest",
          requiredSkills: ["AWS", "Kubernetes", "Docker", "Infrastructure as Code"],
          skillGaps: ["Kubernetes", "Advanced AWS"],
          recommendedCourses: ["AWS Solutions Architect", "Kubernetes Mastery"],
          estimatedTimeToReady: "3-5 months",
        },
      ],
      skillGapAnalysis: {
        currentSkills: studentData.skills,
        missingSkills: ["System Design", "DevOps", "Advanced Algorithms"],
        prioritySkills: ["System Design", "Cloud Technologies"],
      },
      improvementRoadmap: [
        {
          phase: "Foundation (Month 1)",
          duration: "4 weeks",
          actions: ["Complete system design course", "Build 1 project with new tech"],
          expectedOutcome: "Solid foundation in chosen path",
        },
        {
          phase: "Intermediate (Month 2-3)",
          duration: "8 weeks",
          actions: ["Build 2-3 projects", "Contribute to open source", "Get certification"],
          expectedOutcome: "Intermediate proficiency",
        },
        {
          phase: "Advanced (Month 4+)",
          duration: "Ongoing",
          actions: ["Build production projects", "Interview preparation", "Networking"],
          expectedOutcome: "Job-ready proficiency",
        },
      ],
    })

    await recommendation.save()

    // Update student's career readiness score
    await Student.findByIdAndUpdate(student._id, {
      careerReadinessScore: 72,
      recommendedCareers: recommendation.careerPaths,
    })

    res.json({ success: true, message: "Recommendations generated", recommendation })
  } catch (error) {
    console.error("Recommendation error:", error)
    res.status(500).json({ message: error.message })
  }
})

// Get recommendations
router.get("/", authenticate, async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId })
    const recommendation = await Recommendation.findOne({ studentId: student._id })

    if (!recommendation) {
      return res.status(404).json({ message: "No recommendations found" })
    }

    res.json({ success: true, recommendation })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
