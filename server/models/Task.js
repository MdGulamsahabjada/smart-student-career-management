import mongoose from "mongoose";

const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  subject: String,
  dueDate: String,
  priority: { type: String, default: "Medium" },
  completed: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Task", schema);
