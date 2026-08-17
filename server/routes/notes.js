import express from "express";
import auth from "../middleware/auth.js";
import Note from "../models/Note.js";

const router = express.Router();
router.use(auth);
router.get("/", async (req,res) => res.json(await Note.find({ user:req.user.id }).sort({ createdAt:-1 })));
router.post("/", async (req,res) => res.status(201).json(await Note.create({ ...req.body, user:req.user.id })));
router.put("/:id", async (req,res) => res.json(await Note.findOneAndUpdate({ _id:req.params.id, user:req.user.id }, req.body, { new:true })));
router.delete("/:id", async (req,res) => { await Note.findOneAndDelete({ _id:req.params.id, user:req.user.id }); res.json({ message:"Note deleted" }); });
export default router;
