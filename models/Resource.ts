import mongoose from "mongoose";

const ResourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    type: { type: String, enum: ["Notes", "PYQ", "Syllabus"], required: true },
    subject: { type: String, required: true },
    semester: { type: String, required: true }, // e.g. "Semester 1"
    fileUrl: { type: String, required: true },
    size: { type: String, required: true }, // e.g. "2.4 MB"
  },
  { timestamps: true }
);

export const Resource = mongoose.models.Resource || mongoose.model("Resource", ResourceSchema);
