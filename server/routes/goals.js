import express from "express";
import auth from "../middleware/auth.js";
import Goal from "../models/Goal.js";

const router = express.Router();
router.use(auth);
router.get("/", async (req,res) => res.json(await Goal.find({ user:req.user.id }).sort({ createdAt:-1 })));
router.post("/", async (req,res) => res.status(201).json(await Goal.create({ ...req.body, user:req.user.id })));
router.put("/:id", async (req,res) => res.json(await Goal.findOneAndUpdate({ _id:req.params.id, user:req.user.id }, req.body, { new:true })));
router.delete("/:id", async (req,res) => { await Goal.findOneAndDelete({ _id:req.params.id, user:req.user.id }); res.json({ message:"Goal deleted" }); });
export default router;
