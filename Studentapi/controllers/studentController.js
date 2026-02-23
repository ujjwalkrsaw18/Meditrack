const studentService = require("../services/studentService");

const createStudent = (req, res) => {
  const { student_name, course_name, student_email, mobile } = req.body;

  if (!student_name || !course_name || !student_email || !mobile) {
    return res.status(400).json({ message: "All fields are required" });
  }

  studentService.addStudent(req.body);

  res.status(201).json({ message: "Student added successfully" });
};

const fetchStudents = (req, res) => {
  const students = studentService.getStudents();

  res.json({
    total_students: students.length,
    students,
  });
};

module.exports = { createStudent, fetchStudents };
