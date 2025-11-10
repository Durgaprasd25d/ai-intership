import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      required: true,
      enum: [
        "running",
        "cycling",
        "swimming",
        "walking",
        "gym",
        "yoga",
        "hiit",
        "sports",
        "other",
      ],
    },
    duration: {
      type: Number,
      required: true,
      min: 1, // minutes
    },
    calories: {
      type: Number,
      required: true,
      min: 0,
    },
    distance: {
      type: Number,
      default: 0,
      min: 0, // kilometers
    },
    heartRate: {
      type: Number,
      min: 40,
      max: 220,
    },
    notes: {
      type: String,
      maxlength: 500,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries
activitySchema.index({ userId: 1, date: -1 });
activitySchema.index({ userId: 1, type: 1 });

// Virtual for activity intensity
activitySchema.virtual("intensity").get(function () {
  if (this.heartRate) {
    if (this.heartRate < 100) return "low";
    if (this.heartRate < 140) return "moderate";
    return "high";
  }
  return "unknown";
});

const Activity = mongoose.model("Activity", activitySchema);

export default Activity;
