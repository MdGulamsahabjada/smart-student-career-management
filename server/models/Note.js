import mongoose from "mongoose";

const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  content: String,
  subject: String
}, { timestamps: true });

export default mongoose.model("Note", schema);
