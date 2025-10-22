import mongoose from "mongoose"

const employerSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    companyName: {
      type: String,
      required: true,
    },
    companyWebsite: String,
    companyLogo: String,
    industry: String,
    companySize: {
      type: String,
      enum: ["startup", "small", "medium", "large", "enterprise"],
    },
    description: String,
    location: String,
    isVerified: {
      type: Boolean,
      default: false,
    },
    verificationDate: Date,
    subscriptionPlan: {
      type: String,
      enum: ["free", "basic", "premium"],
      default: "free",
    },
    subscriptionExpiry: Date,
    jobsPosted: {
      type: Number,
      default: 0,
    },
    totalApplications: {
      type: Number,
      default: 0,
    },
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

export default mongoose.model("Employer", employerSchema)
