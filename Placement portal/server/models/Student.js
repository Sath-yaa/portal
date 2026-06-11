const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  registerNumber: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true,
    enum: ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'IT']
  },
  year: {
    type: Number,
    required: true,
    enum: [1, 2, 3, 4]
  },
  cgpa: {
    type: Number,
    required: true,
    min: 0,
    max: 10
  },
  arrears: {
    type: Number,
    default: 0
  },
  skills: [{
    type: String
  }],
  placedStatus: {
    type: String,
    enum: ['Not Placed', 'Placed', 'In Process'],
    default: 'Not Placed'
  },
  companyPlaced: {
    type: String,
    default: null
  },
  package: {
    type: Number,
    default: null
  },
  role: {
    type: String,
    default: 'student'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Student', studentSchema);
