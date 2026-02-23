const express = require("express");
const router = express.Router();
const { studentPost } = require("../controllers/studentController");

router.post("/student-post", studentPost);

module.exports = router;
