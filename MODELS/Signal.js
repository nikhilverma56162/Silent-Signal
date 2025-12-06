import mongoose from "mongoose";

const SignalSchema = new mongoose.Schema({
    type: String,
    color: String,
    whisper: String,
    crisisLevel: String
}, {
    timestamps: true
});

export default mongoose.model("Signal", SignalSchema);
