import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const seedDefaultUsers = async () => {
  try {
    const existingUsers = await User.find({
      role: { $in: ["admin", "student", "employer", "placement_officer"] },
    });

    if (existingUsers.length > 0) {
      console.log("✅ Default users already exist. Skipping seeding.");
      return;
    }

    const defaultPassword = await bcrypt.hash("Password@123", 10);

    const defaultUsers = [
      {
        name: "Admin User",
        email: "admin@career.com",
        password: defaultPassword,
        role: "admin",
        isVerified: true,
      },
      {
        name: "Student User",
        email: "student@career.com",
        password: defaultPassword,
        role: "student",
        isVerified: true,
      },
      {
        name: "Employer User",
        email: "employer@career.com",
        password: defaultPassword,
        role: "employer",
        isVerified: true,
      },
      {
        name: "Placement Officer",
        email: "placement@career.com",
        password: defaultPassword,
        role: "placement_officer",
        isVerified: true,
      },
    ];

    await User.insertMany(defaultUsers);
    console.log("🎉 Default users created successfully!");
  } catch (error) {
    console.error("❌ Error seeding default users:", error.message);
  }
};
