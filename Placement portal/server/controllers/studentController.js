const Student = require('../models/Student');

// Get all students (Admin only)
const getAllStudents = async (req, res) => {
  try {
    const { department, cgpa, placedStatus } = req.query;
    let filter = {};

    if (department) filter.department = department;
    if (placedStatus) filter.placedStatus = placedStatus;
    if (cgpa) filter.cgpa = { $gte: parseFloat(cgpa) };

    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get student by ID
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get current student profile
const getCurrentStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new student (Admin only)
const createStudent = async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update student
const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete student (Admin only)
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get placement statistics
const getPlacementStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const placedStudents = await Student.countDocuments({ placedStatus: 'Placed' });
    const inProcessStudents = await Student.countDocuments({ placedStatus: 'In Process' });
    
    // Get highest package
    const placedStudentData = await Student.find({ placedStatus: 'Placed', package: { $ne: null } });
    const highestPackage = placedStudentData.length > 0 
      ? Math.max(...placedStudentData.map(s => s.package)) 
      : 0;

    // Department-wise placements
    const departmentStats = await Student.aggregate([
      {
        $group: {
          _id: '$department',
          total: { $sum: 1 },
          placed: {
            $sum: {
              $cond: [{ $eq: ['$placedStatus', 'Placed'] }, 1, 0]
            }
          }
        }
      }
    ]);

    res.json({
      totalStudents,
      placedStudents,
      inProcessStudents,
      highestPackage,
      departmentStats
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllStudents,
  getStudentById,
  getCurrentStudent,
  createStudent,
  updateStudent,
  deleteStudent,
  getPlacementStats
};
