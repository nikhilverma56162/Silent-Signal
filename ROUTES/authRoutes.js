import express from "express";
import User from "../models/User.js";

const router = express.Router();

// Register User
router.post("/register", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json({ success: true, user });
  } catch (err) {
    res.json({ success: false, error: err });
  }
});

// Login User
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (!user) {
      return res.json({ success: false, msg: "Invalid Email or Password" });
    }

    res.json({ success: true, user });
  } catch (err) {
    res.json({ success: false, error: err });
  }
});

export default router;
