const mongoose = require("mongoose");

const ResourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    type: { type: String, enum: ["Notes", "PYQ", "Syllabus"], required: true },
    subject: { type: String, required: true },
    semester: { type: String, required: true },
    fileUrl: { type: String, required: true },
    size: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Resource || mongoose.model("Resource", ResourceSchema);
