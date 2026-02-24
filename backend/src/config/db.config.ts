import mongoose from "mongoose";

export const connectDb = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error("Mongo URI is not defined in environment variables");
    }

    await mongoose.connect(mongoURI);

    console.log("Connected to mongodb successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    process.exit(1);
  }
};
