import express from "express"
import { authenticate, authorize } from "../middleware/auth.js"
import Student from "../models/Student.js"
import Job from "../models/Job.js"

const router = express.Router()

// Get analytics dashboard data
router.get("/dashboard", authenticate, authorize("admin", "placement_officer"), async (req, res) => {
  try {
    const students = await Student.find()
    const jobs = await Job.find()

    // Calculate statistics
    const totalStudents = students.length
    const placedStudents = students.filter((s) => s.appliedJobs.some((j) => j.status === "accepted")).length
    const internshipStudents = students.filter((s) => s.internships.length > 0).length
    const averageCGPA = students.reduce((sum, s) => sum + (s.cgpa || 0), 0) / totalStudents
    const averageCareerReadinessScore =
      students.reduce((sum, s) => sum + (s.careerReadinessScore || 0), 0) / totalStudents

    // Get top skills
    const skillsMap = {}
    students.forEach((s) => {
      s.skills.forEach((skill) => {
        skillsMap[skill] = (skillsMap[skill] || 0) + 1
      })
    })
    const topSkills = Object.entries(skillsMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([skill, count]) => ({ skill, count }))

    // Get skill gaps
    const jobSkillsMap = {}
    jobs.forEach((j) => {
      j.requiredSkills.forEach((skill) => {
        jobSkillsMap[skill] = (jobSkillsMap[skill] || 0) + 1
      })
    })
    const skillGaps = Object.entries(jobSkillsMap)
      .filter(([skill]) => !skillsMap[skill])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([skill, demandCount]) => ({ skill, demandCount }))

    // Department-wise breakdown
    const departmentStats = {}
    students.forEach((s) => {
      if (!departmentStats[s.department]) {
        departmentStats[s.department] = { total: 0, placed: 0, internships: 0 }
      }
      departmentStats[s.department].total++
      if (s.appliedJobs.some((j) => j.status === "accepted")) {
        departmentStats[s.department].placed++
      }
      if (s.internships.length > 0) {
        departmentStats[s.department].internships++
      }
    })

    res.json({
      success: true,
      analytics: {
        totalStudents,
        placedStudents,
        internshipStudents,
        placementPercentage: ((placedStudents / totalStudents) * 100).toFixed(2),
        averageCGPA: averageCGPA.toFixed(2),
        averageCareerReadinessScore: averageCareerReadinessScore.toFixed(2),
        topSkills,
        skillGaps,
        departmentStats,
        totalJobs: jobs.length,
        activeJobs: jobs.filter((j) => j.isActive).length,
      },
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get department analytics
router.get("/department/:department", authenticate, authorize("admin", "placement_officer"), async (req, res) => {
  try {
    const students = await Student.find({ department: req.params.department })

    const stats = {
      totalStudents: students.length,
      averageCGPA: (students.reduce((sum, s) => sum + (s.cgpa || 0), 0) / students.length).toFixed(2),
      averageCareerReadinessScore: (
        students.reduce((sum, s) => sum + (s.careerReadinessScore || 0), 0) / students.length
      ).toFixed(2),
      placedStudents: students.filter((s) => s.appliedJobs.some((j) => j.status === "accepted")).length,
      topSkills: {},
    }

    students.forEach((s) => {
      s.skills.forEach((skill) => {
        stats.topSkills[skill] = (stats.topSkills[skill] || 0) + 1
      })
    })

    res.json({ success: true, stats })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
