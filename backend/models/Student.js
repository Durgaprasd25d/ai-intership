import mongoose from "mongoose"

const studentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    rollNumber: {
      type: String,
      required: true,
      unique: true,
    },
    department: {
      type: String,
      enum: ["CSE", "ECE", "ME", "CE", "EE", "IT", "BT", "Management"],
      required: true,
    },
    semester: {
      type: Number,
      min: 1,
      max: 8,
    },
    cgpa: {
      type: Number,
      min: 0,
      max: 10,
    },
    skills: [String],
    certifications: [
      {
        name: String,
        issuer: String,
        issueDate: Date,
        expiryDate: Date,
        credentialUrl: String,
      },
    ],
    projects: [
      {
        title: String,
        description: String,
        technologies: [String],
        link: String,
        startDate: Date,
        endDate: Date,
      },
    ],
    internships: [
      {
        company: String,
        position: String,
        duration: String,
        description: String,
        startDate: Date,
        endDate: Date,
      },
    ],
    resume: String,
    linkedinProfile: String,
    githubProfile: String,
    interests: [String],
    careerReadinessScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    recommendedCareers: [
      {
        careerPath: String,
        matchScore: Number,
        requiredSkills: [String],
        skillGaps: [String],
        recommendedCourses: [String],
      },
    ],
    appliedJobs: [
      {
        jobId: mongoose.Schema.Types.ObjectId,
        appliedAt: Date,
        status: {
          type: String,
          enum: ["applied", "shortlisted", "rejected", "accepted"],
          default: "applied",
        },
      },
    ],
    savedJobs: [mongoose.Schema.Types.ObjectId],
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

export default mongoose.model("Student", studentSchema)
