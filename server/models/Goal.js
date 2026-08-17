import mongoose from "mongoose";

const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  target: Number,
  progress: { type: Number, default: 0 },
  deadline: String
}, { timestamps: true });

export default mongoose.model("Goal", schema);
