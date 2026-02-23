const User = require("../models/User");

exports.getAllDoctors = async (req, res) => {
  try {
    // Find all users with the role of 'doctor' and select only their name and id
    const doctors = await User.find({ role: "doctor" }).select("name _id");
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: "Error fetching doctors", error: error.message });
  }
};