import express from "express";
import jwt from "jsonwebtoken";
import Collaboration from "../models/Collaboration.js";

const router = express.Router();

// ✅ Middleware to verify token
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user;
    next();
  });
}

// ✅ GET all collaborations
router.get("/", verifyToken, async (req, res) => {
  try {
    const collabs = await Collaboration.find({ userId: req.user.id });
    res.json(collabs);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ✅ POST new collaboration
router.post("/", verifyToken, async (req, res) => {
  try {
    const { type, organization, duration, status } = req.body;
    const collab = new Collaboration({
      userId: req.user.id,
      type,
      organization,
      duration,
      status,
    });
    await collab.save();
    res.json({ message: "Collaboration added ✅", collab });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ✅ PUT (Edit collaboration)
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const { type, organization, duration, status } = req.body;
    const updated = await Collaboration.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { type, organization, duration, status },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Updated successfully ✅", collab: updated });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ✅ DELETE collaboration
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const deleted = await Collaboration.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted successfully 🗑️" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;
