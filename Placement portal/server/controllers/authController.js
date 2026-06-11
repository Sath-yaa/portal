const Student = require('../models/Student');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register a new student
const registerStudent = async (req, res) => {
  try {
    const { name, registerNumber, password, department, year, cgpa, arrears, skills } = req.body;

    // Check if student already exists
    const existingStudent = await Student.findOne({ registerNumber });
    if (existingStudent) {
      return res.status(400).json({ message: 'Student with this register number already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new student
    const student = new Student({
      name,
      registerNumber,
      password: hashedPassword,
      department,
      year,
      cgpa,
      arrears,
      skills,
      role: 'student'
    });

    await student.save();

    // Generate token
    const token = jwt.sign(
      { id: student._id, role: 'student', registerNumber: student.registerNumber },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      student: {
        id: student._id,
        name: student.name,
        registerNumber: student.registerNumber,
        department: student.department,
        role: student.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Login student
const loginStudent = async (req, res) => {
  try {
    const { registerNumber, password } = req.body;

    // Find student
    const student = await Student.findOne({ registerNumber });
    if (!student) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
      { id: student._id, role: 'student', registerNumber: student.registerNumber },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      student: {
        id: student._id,
        name: student.name,
        registerNumber: student.registerNumber,
        department: student.department,
        role: student.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Login admin
const loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Hardcoded admin credentials for demo
    if (username === 'admin' && password === 'admin123') {
      const token = jwt.sign(
        { id: 'admin', role: 'admin', username },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.json({
        token,
        user: {
          id: 'admin',
          username,
          role: 'admin'
        }
      });
    } else {
      res.status(400).json({ message: 'Invalid admin credentials' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerStudent,
  loginStudent,
  loginAdmin
};
