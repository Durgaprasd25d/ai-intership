import express from "express"
import { verifyToken } from "../middleware/auth.js"
import Recommendation from "../models/Recommendation.js"
import axios from "axios"

const router = express.Router()

// Get recommendations for student
router.get("/", verifyToken, async (req, res) => {
  try {
    const recommendations = await Recommendation.find({ studentId: req.user.userId })
    res.json({ success: true, recommendations })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Generate AI recommendations using Gemini API
router.post("/generate", verifyToken, async (req, res) => {
  try {
    const { skills, interests, projects, cgpa } = req.body

    const prompt = `Based on the following student profile, provide 3-5 career path recommendations:
    Skills: ${skills}
    Interests: ${interests}
    Projects: ${projects}
    CGPA: ${cgpa}
    
    For each recommendation, provide:
    1. Career Path name
    2. Description
    3. Match Score (0-100)
    4. Recommended Skills to learn
    5. Industry demand
    
    Format as JSON array.`

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      },
    )

    const content = response.data.candidates[0].content.parts[0].text
    const recommendations = JSON.parse(content)

    // Save recommendations
    for (const rec of recommendations) {
      const recommendation = new Recommendation({
        studentId: req.user.userId,
        careerPath: rec["Career Path name"],
        description: rec.Description,
        matchScore: rec["Match Score"],
        recommendedSkills: rec["Recommended Skills to learn"],
        industryDemand: rec["Industry demand"],
      })
      await recommendation.save()
    }

    res.json({ success: true, recommendations })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
