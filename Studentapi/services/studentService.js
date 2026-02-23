let students = [];

const addStudent = (student) => {
  students.push(student);
  return student;
};

const getStudents = () => {
  return students;
};

module.exports = { addStudent, getStudents };
