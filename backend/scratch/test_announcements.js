import mongoose from "mongoose";
import dotenv from "dotenv";
import Announcement from "../models/Announcement.js";

dotenv.config();

async function run() {
  try {
    console.log("Connecting to MongoDB:", process.env.MONGODB_URI);
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected successfully.");

    const announcements = await Announcement.find();
    console.log(`Found ${announcements.length} announcements.`);
    console.log(JSON.stringify(announcements, null, 2));

    const priorityOrder = { high: 1, medium: 2, low: 3 };
    console.log("Sorting announcements...");
    const sorted = announcements.sort((a, b) => {
      const pDiff = (priorityOrder[a.priority] || 3) - (priorityOrder[b.priority] || 3);
      if (pDiff !== 0) return pDiff;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
    console.log("Sorted successfully:", sorted.length);

    await mongoose.disconnect();
    console.log("Disconnected.");
  } catch (error) {
    console.error("Error running test:", error);
    process.exit(1);
  }
}

run();
