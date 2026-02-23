const Appointment = require("../models/Appointment");

exports.bookAppointment = async (req, res) => {
  try {
    const { department, doctorName, date, timeSlot } = req.body;

    const appointment = await Appointment.create({
      department,
      doctorName,
      date,
      timeSlot,
      patientName: req.user.id
    });

    res.json({ message: "Appointment Booked", appointment });
  } catch (error) {
    res.status(500).json({ message: "Error booking appointment", error: error.message });
  }
};

exports.getAppointments = async (req, res) => {
  try {
    const query =
      req.user.role === "patient"
        ? { patientName: req.user.id }
        : { doctorName: req.user.id };

    const appointments = await Appointment.find(query)
      .populate("doctorName", "name")
      .populate("patientName", "name");

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching appointments", error: error.message });
  }
};

exports.updateAppointment = async (req, res) => {
  try {
    const { status } = req.body;

    // Find the appointment first to verify ownership
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Security Check: Ensure the doctor updating the appointment is the one assigned to it
    if (appointment.doctorName.toString() !== req.user.id) {
      return res.status(403).json({ message: "User not authorized to update this appointment" });
    }

    appointment.status = status;
    await appointment.save();

    // Populate the fields on the updated document before sending the response
    await appointment.populate("doctorName", "name");
    await appointment.populate("patientName", "name");

    res.json({ message: "Appointment Updated", appointment });
  } catch (error) {
    res.status(500).json({ message: "Error updating appointment", error: error.message });
  }
};
