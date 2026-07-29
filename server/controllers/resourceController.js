const Resource = require("../models/Resource");
const cloudinary = require("../config/cloudinary");

const getResources = async (req, res) => {
  try {
    const { category, semester } = req.query;
    let query = {};
    if (category && category !== "All Resources") query.type = category;
    if (semester && semester !== "All Semesters") query.semester = semester;

    const resources = await Resource.find(query).sort({ createdAt: -1 });
    res.json({ success: true, data: resources });
  } catch (error) {
    console.error("Error fetching resources:", error);
    res.status(500).json({ success: false, message: error.message || "Failed to fetch resources" });
  }
};

const uploadResource = async (req, res) => {
  try {
    const { title, type, subject, semester } = req.body;

    if (!req.file || !title || !type || !subject || !semester) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const uploadToCloudinary = () => {
      return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            resource_type: "auto",
            folder: "unique-egyan",
            public_id: `${Date.now()}-${req.file.originalname.split(".")[0]}`,
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        uploadStream.end(req.file.buffer);
      });
    };

    const cloudinaryResponse = await uploadToCloudinary();
    const fileUrl = cloudinaryResponse.secure_url;

    const sizeInMB = (req.file.size / (1024 * 1024)).toFixed(2);
    const sizeStr = parseFloat(sizeInMB) > 0.01 ? `${sizeInMB} MB` : `${(req.file.size / 1024).toFixed(0)} KB`;

    const newResource = await Resource.create({
      title,
      type,
      subject,
      semester,
      fileUrl,
      size: sizeStr,
    });

    res.json({ success: true, data: newResource });
  } catch (error) {
    console.error("Error saving resource:", error);
    res.status(500).json({ success: false, message: error.message || "Failed to save resource" });
  }
};

const deleteResource = async (req, res) => {
  try {
    const { id } = req.query;

    if (!id) {
      return res.status(400).json({ success: false, message: "Resource ID is required" });
    }

    const resource = await Resource.findById(id);
    if (!resource) {
      return res.status(404).json({ success: false, message: "Resource not found" });
    }

    if (resource.fileUrl.includes("cloudinary.com")) {
      try {
        const urlParts = resource.fileUrl.split("/");
        const fileNameWithExtension = urlParts[urlParts.length - 1];
        const publicIdWithoutExtension = fileNameWithExtension.split(".")[0];
        const publicId = `unique-egyan/${publicIdWithoutExtension}`;

        await cloudinary.uploader.destroy(publicId, { resource_type: "raw" });
        await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
      } catch (err) {
        console.error("Error deleting Cloudinary file:", err);
      }
    }

    await Resource.findByIdAndDelete(id);
    res.json({ success: true, message: "Resource deleted successfully" });
  } catch (error) {
    console.error("Error deleting resource:", error);
    res.status(500).json({ success: false, message: error.message || "Failed to delete resource" });
  }
};

module.exports = { getResources, uploadResource, deleteResource };
