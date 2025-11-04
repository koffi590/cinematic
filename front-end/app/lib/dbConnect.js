import mongoose from "mongoose";

const DB_URI = process.env.DB_URI;

const connectDb = async ()=> {
    try {
        await mongoose.connect(DB_URI, {
            dbName: "majestic",
        });console.log("Connected to MongoDB.");
  } catch (error) {
    console.log("MongoDB connection error:", error);
  }
};

export default connectDb