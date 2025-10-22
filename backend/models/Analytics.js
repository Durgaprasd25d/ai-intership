import mongoose from "mongoose"

const analyticsSchema = new mongoose.Schema(
  {
    collegeId: String,
    department: String,
    totalStudents: Number,
    placedStudents: Number,
    internshipStudents: Number,
    averageCGPA: Number,
    averageCareerReadinessScore: Number,
    topSkills: [
      {
        skill: String,
        count: Number,
      },
    ],
    skillGaps: [
      {
        skill: String,
        demandCount: Number,
      },
    ],
    placementTrends: [
      {
        month: String,
        placements: Number,
        internships: Number,
      },
    ],
    industryDemand: [
      {
        industry: String,
        demand: Number,
        topRoles: [String],
      },
    ],
    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

export default mongoose.model("Analytics", analyticsSchema)
