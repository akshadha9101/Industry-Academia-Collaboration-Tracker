import mongoose from "mongoose";

const collaborationSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: ["MoU", "Internship", "Project"],
    },
    organization: {
      type: String,
      required: true,
    },
    duration: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Active", "Completed", "Ongoing"],
      default: "Active",
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

const Collaboration = mongoose.model("Collaboration", collaborationSchema);

export default Collaboration;
