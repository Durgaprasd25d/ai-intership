import express from "express"
import Recommendation from "../models/Recommendation.js"
import Student from "../models/Student.js"
import Job from "../models/Job.js"
import jwt from "jsonwebtoken"
import { generateCareerRecommendations, generateJobMatchAnalysis } from "../services/geminiService.js"

const router = express.Router()

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]
  if (!token) return res.status(401).json({ message: "No token provided" })
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.userId = decoded.userId
    req.role = decoded.role
    next()
  } catch (error) {
    res.status(401).json({ message: "Invalid token" })
  }
}

// Generate career recommendations
router.post("/generate", verifyToken, async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId })
    if (!student) return res.status(404).json({ message: "Student not found" })

    // Check if recent recommendation exists
    const existingRec = await Recommendation.findOne({ studentId: student._id, expiresAt: { $gt: new Date() } })
    if (existingRec) {
      return res.json({ success: true, recommendations: existingRec })
    }

    // Generate new recommendations using Gemini
    const aiRecommendations = await generateCareerRecommendations(student)

    const recommendation = new Recommendation({
      studentId: student._id,
      careerPaths: aiRecommendations.careerPaths || [],
      improvementRoadmap: aiRecommendations.improvementRoadmap || [],
    })

    await recommendation.save()

    res.status(201).json({ success: true, recommendations: recommendation })
  } catch (error) {
    console.error("Error generating recommendations:", error)
    res.status(500).json({ message: error.message })
  }
})

// Get recommendations
router.get("/", verifyToken, async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId })
    if (!student) return res.status(404).json({ message: "Student not found" })

    const recommendations = await Recommendation.findOne({ studentId: student._id }).sort({ generatedAt: -1 })

    if (!recommendations) {
      return res.status(404).json({ message: "No recommendations found" })
    }

    res.json({ success: true, recommendations })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Analyze job match
router.post("/analyze-job/:jobId", verifyToken, async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId })
    if (!student) return res.status(404).json({ message: "Student not found" })

    const job = await Job.findById(req.params.jobId)
    if (!job) return res.status(404).json({ message: "Job not found" })

    const analysis = await generateJobMatchAnalysis(student, job)

    res.json({ success: true, analysis })
  } catch (error) {
    console.error("Error analyzing job match:", error)
    res.status(500).json({ message: error.message })
  }
})

export default router
