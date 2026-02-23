const express = require("express");
const router = express.Router();
const appointmentController = require("../controllers/appointmentController");
const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/", authMiddleware, roleMiddleware(["patient"]), appointmentController.bookAppointment);
router.get("/", authMiddleware, appointmentController.getAppointments);
router.put("/:id", authMiddleware, roleMiddleware(["doctor"]), appointmentController.updateAppointment);

module.exports = router;