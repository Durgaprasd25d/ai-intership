import mongoose from "mongoose"

const recommendationSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    careerPaths: [
      {
        path: String,
        matchPercentage: Number,
        reasoning: String,
        requiredSkills: [String],
        skillGaps: [String],
        recommendedCourses: [String],
        estimatedTimeToReady: String,
      },
    ],
    recommendedJobs: [
      {
        jobId: mongoose.Schema.Types.ObjectId,
        matchScore: Number,
        matchReason: String,
      },
    ],
    skillGapAnalysis: {
      currentSkills: [String],
      missingSkills: [String],
      prioritySkills: [String],
    },
    improvementRoadmap: [
      {
        phase: String,
        duration: String,
        actions: [String],
        expectedOutcome: String,
      },
    ],
    generatedAt: {
      type: Date,
      default: Date.now,
    },
    expiresAt: {
      type: Date,
      default: () => new Date(+new Date() + 30 * 24 * 60 * 60 * 1000), // 30 days
    },
  },
  { timestamps: true },
)

export default mongoose.model("Recommendation", recommendationSchema)
