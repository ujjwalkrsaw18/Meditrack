const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/doctors", authMiddleware, userController.getAllDoctors);

module.exports = router;