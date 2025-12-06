import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import signalRoutes from "./routes/signalRoutes.js";

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/silent_signals")
  .then(() => console.log("✔ MongoDB Connected"))
  .catch(err => console.log("DB Error:", err));

app.use("/signal", signalRoutes);

app.listen(5000, () => {
  console.log("🔥 Backend running on http://127.0.0.1:5000");
});