import express from "express";
import { protect } from "../middleware/auth.js";
import Activity from "../models/Activity.js";

const router = express.Router();

// @route   POST /api/activities
// @desc    Log a new activity
// @access  Private
router.post("/", protect, async (req, res) => {
  try {
    const { type, duration, calories, distance, heartRate, notes } = req.body;

    // Validation
    if (!type || !duration) {
      return res.status(400).json({ message: "Type and duration are required" });
    }

    const activity = await Activity.create({
      userId: req.user._id,
      type,
      duration,
      calories: calories || calculateCalories(type, duration, req.user.profile.weight),
      distance: distance || 0,
      heartRate: heartRate || null,
      notes: notes || "",
      date: new Date(),
    });

    res.status(201).json({
      success: true,
      data: activity,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   GET /api/activities
// @desc    Get user activities with filters
// @access  Private
router.get("/", protect, async (req, res) => {
  try {
    const { startDate, endDate, type, limit = 50 } = req.query;

    const query = { userId: req.user._id };

    // Date range filter
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    // Activity type filter
    if (type) {
      query.type = type;
    }

    const activities = await Activity.find(query)
      .sort({ date: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      count: activities.length,
      data: activities,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   GET /api/activities/stats
// @desc    Get activity statistics
// @access  Private
router.get("/stats", protect, async (req, res) => {
  try {
    const { period = "week" } = req.query;

    // Calculate date range
    const now = new Date();
    const startDate = new Date();
    
    if (period === "week") {
      startDate.setDate(now.getDate() - 7);
    } else if (period === "month") {
      startDate.setMonth(now.getMonth() - 1);
    } else if (period === "year") {
      startDate.setFullYear(now.getFullYear() - 1);
    }

    const activities = await Activity.find({
      userId: req.user._id,
      date: { $gte: startDate, $lte: now },
    });

    // Calculate statistics
    const stats = {
      totalActivities: activities.length,
      totalDuration: activities.reduce((sum, a) => sum + a.duration, 0),
      totalCalories: activities.reduce((sum, a) => sum + a.calories, 0),
      totalDistance: activities.reduce((sum, a) => sum + (a.distance || 0), 0),
      averageHeartRate: calculateAverage(activities.map(a => a.heartRate).filter(Boolean)),
      activityBreakdown: getActivityBreakdown(activities),
      dailyAverage: {
        duration: 0,
        calories: 0,
      },
    };

    // Calculate daily averages
    const days = Math.ceil((now - startDate) / (1000 * 60 * 60 * 24)) || 1;
    stats.dailyAverage.duration = Math.round(stats.totalDuration / days);
    stats.dailyAverage.calories = Math.round(stats.totalCalories / days);

    res.json({
      success: true,
      period,
      data: stats,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   DELETE /api/activities/:id
// @desc    Delete an activity
// @access  Private
router.delete("/:id", protect, async (req, res) => {
  try {
    const activity = await Activity.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!activity) {
      return res.status(404).json({ message: "Activity not found" });
    }

    await activity.deleteOne();

    res.json({
      success: true,
      message: "Activity deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Helper functions
function calculateCalories(type, duration, weight = 70) {
  // MET (Metabolic Equivalent of Task) values
  const metValues = {
    running: 9.8,
    cycling: 7.5,
    swimming: 8.0,
    walking: 3.8,
    gym: 6.0,
    yoga: 2.5,
    hiit: 10.0,
  };

  const met = metValues[type.toLowerCase()] || 5.0;
  // Calories = MET × weight(kg) × duration(hours)
  return Math.round(met * weight * (duration / 60));
}

function calculateAverage(numbers) {
  if (numbers.length === 0) return 0;
  return Math.round(numbers.reduce((sum, n) => sum + n, 0) / numbers.length);
}

function getActivityBreakdown(activities) {
  const breakdown = {};
  activities.forEach((activity) => {
    if (!breakdown[activity.type]) {
      breakdown[activity.type] = {
        count: 0,
        totalDuration: 0,
        totalCalories: 0,
      };
    }
    breakdown[activity.type].count++;
    breakdown[activity.type].totalDuration += activity.duration;
    breakdown[activity.type].totalCalories += activity.calories;
  });
  return breakdown;
}

export default router;
