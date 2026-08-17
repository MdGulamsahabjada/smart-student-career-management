import mongoose from "mongoose";

const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  company: { type: String, required: true },
  role: { type: String, required: true },
  status: { type: String, default: "Applied" },
  appliedDate: String,
  link: String
}, { timestamps: true });

export default mongoose.model("Job", schema);
