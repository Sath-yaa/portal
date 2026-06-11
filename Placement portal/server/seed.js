require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Student = require('./models/Student');
const Drive = require('./models/Drive');
const Announcement = require('./models/Announcement');
const CalendarEvent = require('./models/CalendarEvent');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Student.deleteMany({});
    await Drive.deleteMany({});
    await Announcement.deleteMany({});
    await CalendarEvent.deleteMany({});
    console.log('Cleared existing data');

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // Create sample students
    const students = [
      {
        name: 'John Doe',
        registerNumber: '12345',
        password: hashedPassword,
        department: 'CSE',
        year: 4,
        cgpa: 8.5,
        arrears: 0,
        skills: ['JavaScript', 'React', 'Node.js', 'Python'],
        placedStatus: 'Placed',
        companyPlaced: 'Google',
        package: 25,
        role: 'student'
      },
      {
        name: 'Jane Smith',
        registerNumber: '12346',
        password: hashedPassword,
        department: 'ECE',
        year: 4,
        cgpa: 9.0,
        arrears: 0,
        skills: ['Embedded Systems', 'C++', 'MATLAB'],
        placedStatus: 'Placed',
        companyPlaced: 'Microsoft',
        package: 22,
        role: 'student'
      },
      {
        name: 'Mike Johnson',
        registerNumber: '12347',
        password: hashedPassword,
        department: 'CSE',
        year: 4,
        cgpa: 7.8,
        arrears: 1,
        skills: ['Java', 'Spring Boot', 'MySQL'],
        placedStatus: 'In Process',
        companyPlaced: null,
        package: null,
        role: 'student'
      },
      {
        name: 'Sarah Williams',
        registerNumber: '12348',
        password: hashedPassword,
        department: 'MECH',
        year: 4,
        cgpa: 8.2,
        arrears: 0,
        skills: ['AutoCAD', 'SolidWorks', 'MATLAB'],
        placedStatus: 'Not Placed',
        companyPlaced: null,
        package: null,
        role: 'student'
      },
      {
        name: 'David Brown',
        registerNumber: '12349',
        password: hashedPassword,
        department: 'IT',
        year: 4,
        cgpa: 8.9,
        arrears: 0,
        skills: ['Python', 'Django', 'AWS', 'Docker'],
        placedStatus: 'Placed',
        companyPlaced: 'Amazon',
        package: 20,
        role: 'student'
      },
      {
        name: 'Emily Davis',
        registerNumber: '12350',
        password: hashedPassword,
        department: 'EEE',
        year: 4,
        cgpa: 7.5,
        arrears: 2,
        skills: ['PLC', 'SCADA', 'Electrical Design'],
        placedStatus: 'Not Placed',
        companyPlaced: null,
        package: null,
        role: 'student'
      },
      {
        name: 'Chris Wilson',
        registerNumber: '12351',
        password: hashedPassword,
        department: 'CSE',
        year: 4,
        cgpa: 9.2,
        arrears: 0,
        skills: ['React', 'Node.js', 'MongoDB', 'GraphQL'],
        placedStatus: 'In Process',
        companyPlaced: null,
        package: null,
        role: 'student'
      },
      {
        name: 'Amanda Taylor',
        registerNumber: '12352',
        password: hashedPassword,
        department: 'CIVIL',
        year: 4,
        cgpa: 8.0,
        arrears: 0,
        skills: ['AutoCAD', 'Revit', 'Structural Analysis'],
        placedStatus: 'Not Placed',
        companyPlaced: null,
        package: null,
        role: 'student'
      }
    ];

    await Student.insertMany(students);
    console.log('Created sample students');

    // Create sample drives
    const drives = [
      {
        companyName: 'Google',
        role: 'Software Engineer',
        package: '25 LPA',
        eligibilityCGPA: 8.0,
        driveDate: new Date('2024-07-15'),
        location: 'Chennai',
        description: 'Looking for passionate software engineers to join our team.',
        status: 'Upcoming'
      },
      {
        companyName: 'Microsoft',
        role: 'Full Stack Developer',
        package: '22 LPA',
        eligibilityCGPA: 7.5,
        driveDate: new Date('2024-07-20'),
        location: 'Bangalore',
        description: 'Join our team to build innovative solutions.',
        status: 'Upcoming'
      },
      {
        companyName: 'Amazon',
        role: 'Cloud Architect',
        package: '20 LPA',
        eligibilityCGPA: 8.0,
        driveDate: new Date('2024-07-25'),
        location: 'Hyderabad',
        description: 'Build scalable cloud infrastructure.',
        status: 'Upcoming'
      },
      {
        companyName: 'Infosys',
        role: 'Systems Engineer',
        package: '8 LPA',
        eligibilityCGPA: 6.5,
        driveDate: new Date('2024-08-01'),
        location: 'Chennai',
        description: 'Entry-level position for fresh graduates.',
        status: 'Upcoming'
      },
      {
        companyName: 'TCS',
        role: 'Software Developer',
        package: '7.5 LPA',
        eligibilityCGPA: 6.0,
        driveDate: new Date('2024-08-05'),
        location: 'Bangalore',
        description: 'Join our digital transformation journey.',
        status: 'Upcoming'
      }
    ];

    await Drive.insertMany(drives);
    console.log('Created sample drives');

    // Create sample announcements
    const announcements = [
      {
        title: 'Google Drive Registration Open',
        message: 'Registration for Google placement drive is now open. Eligible students can register through the portal.',
        createdAt: new Date()
      },
      {
        title: 'Placement Training Schedule',
        message: 'Placement training sessions will start from next week. All final year students are required to attend.',
        createdAt: new Date()
      },
      {
        title: 'Mock Interview Results',
        message: 'Mock interview results have been published. Students can check their feedback in the dashboard.',
        createdAt: new Date()
      },
      {
        title: 'Resume Building Workshop',
        message: 'A workshop on resume building will be conducted on July 10th. Register now to secure your spot.',
        createdAt: new Date()
      }
    ];

    await Announcement.insertMany(announcements);
    console.log('Created sample announcements');

    // Create sample calendar events
    const calendarEvents = [
      {
        title: 'Google Placement Drive',
        date: new Date('2024-07-15'),
        description: 'Google placement drive - Online Test',
        type: 'Drive'
      },
      {
        title: 'Mock Interview - CSE',
        date: new Date('2024-07-10'),
        description: 'Mock interview session for CSE department',
        type: 'Interview'
      },
      {
        title: 'Resume Building Workshop',
        date: new Date('2024-07-10'),
        description: 'Workshop on effective resume writing',
        type: 'Workshop'
      },
      {
        title: 'Aptitude Test Deadline',
        date: new Date('2024-07-12'),
        description: 'Last date to register for aptitude test',
        type: 'Deadline'
      },
      {
        title: 'Microsoft Drive',
        date: new Date('2024-07-20'),
        description: 'Microsoft placement drive - Technical Interview',
        type: 'Drive'
      }
    ];

    await CalendarEvent.insertMany(calendarEvents);
    console.log('Created sample calendar events');

    console.log('Seed data completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
