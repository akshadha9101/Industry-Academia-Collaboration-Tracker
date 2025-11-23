import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import collabRoutes from "./routes/collabRoutes.js";


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// health
app.get("/", (_req, res) => res.send("API running ✅"));

// routes
app.use("/auth", authRoutes);
app.use("/collab", collabRoutes);


// db + server
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  })
  .catch((err) => console.error("Mongo error:", err.message));

