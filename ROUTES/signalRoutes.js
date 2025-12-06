import express from "express";
const router = express.Router();

router.post("/send", (req, res) => {
    const { mode, color, whisper } = req.body;

    let crisisLevel = "Safe";

    if (color === "yellow") crisisLevel = "Warning";
    if (color === "purple") crisisLevel = "Medium";
    if (color === "orange") crisisLevel = "Emergency";

    res.json({
        message: "Signal received",
        crisisLevel,
        colorSent: color
    });
});

export default router;