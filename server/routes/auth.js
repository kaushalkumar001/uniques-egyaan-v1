const express = require("express");
const { signup, login, googleAuth, getMe } = require("../controllers/authController");
const { auth } = require("../middleware/auth");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/google", googleAuth);
router.get("/me", auth, getMe);

module.exports = router;
