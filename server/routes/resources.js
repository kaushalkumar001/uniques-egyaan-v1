const express = require("express");
const multer = require("multer");
const { getResources, uploadResource, deleteResource } = require("../controllers/resourceController");
const { adminAuth } = require("../middleware/auth");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get("/", getResources);
router.post("/", adminAuth, upload.single("file"), uploadResource);
router.delete("/", adminAuth, deleteResource);

module.exports = router;
