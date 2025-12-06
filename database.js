import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/silentsignals");
    console.log("Database Connected Successfully ✔");
  } catch (err) {
    console.log("Database Connection Error ❌:", err);
  }
};
