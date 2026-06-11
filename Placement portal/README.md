# Placement Management Portal

A modern full-stack college placement management system built with React.js, Node.js, Express.js, and MongoDB.

## Features

### Student Dashboard
- View personal profile and academic details
- Track placement status
- View upcoming placement drives
- Access announcements and notifications
- Interactive calendar view

### Admin Dashboard
- Manage student records (CRUD operations)
- Create and manage placement drives
- Post announcements
- Manage calendar events
- View placement statistics and reports
- Filter students by department and CGPA

### Public Pages
- Modern landing page with placement statistics
- Role-based login (Student/Admin)
- Responsive design with glassmorphism UI

## Tech Stack

### Frontend
- React.js 18
- Tailwind CSS
- React Router DOM
- Axios
- Framer Motion (animations)
- Recharts (charts)
- FullCalendar (calendar integration)
- Lucide React (icons)

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (authentication)
- bcryptjs (password hashing)
- CORS

## Project Structure

```
placement-portal/
├── client/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Page components
│   │   │   ├── student/     # Student dashboard pages
│   │   │   └── admin/       # Admin dashboard pages
│   │   ├── context/         # React context (Auth)
│   │   ├── services/         # API services
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── server/
    ├── controllers/          # Route controllers
    ├── models/              # MongoDB models
    ├── routes/              # API routes
    ├── middleware/          # Custom middleware
    ├── config/              # Configuration files
    ├── server.js            # Entry point
    ├── seed.js              # Database seeder
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (installed and running)

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the server directory with the following:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/placement-portal
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

4. Start the MongoDB service (if not already running)

5. Seed the database with sample data:
```bash
npm run seed
```

6. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Demo Credentials

### Student Login
- Register Number: `12345`
- Password: `password123`

### Admin Login
- Username: `admin`
- Password: `admin123`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new student
- `POST /api/auth/login/student` - Student login
- `POST /api/auth/login/admin` - Admin login

### Students
- `GET /api/students` - Get all students (Admin only)
- `GET /api/students/current` - Get current student profile
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create student (Admin only)
- `PUT /api/students/:id` - Update student (Admin only)
- `DELETE /api/students/:id` - Delete student (Admin only)
- `GET /api/students/stats` - Get placement statistics

### Drives
- `GET /api/drives` - Get all drives
- `GET /api/drives/:id` - Get drive by ID
- `POST /api/drives` - Create drive (Admin only)
- `PUT /api/drives/:id` - Update drive (Admin only)
- `DELETE /api/drives/:id` - Delete drive (Admin only)

### Announcements
- `GET /api/announcements` - Get all announcements
- `GET /api/announcements/:id` - Get announcement by ID
- `POST /api/announcements` - Create announcement (Admin only)
- `PUT /api/announcements/:id` - Update announcement (Admin only)
- `DELETE /api/announcements/:id` - Delete announcement (Admin only)

### Calendar Events
- `GET /api/calendar` - Get all events
- `GET /api/calendar/:id` - Get event by ID
- `POST /api/calendar` - Create event (Admin only)
- `PUT /api/calendar/:id` - Update event (Admin only)
- `DELETE /api/calendar/:id` - Delete event (Admin only)

## Database Schema

### Student
- name (String)
- registerNumber (String, unique)
- password (String, hashed)
- department (String: CSE, ECE, EEE, MECH, CIVIL, IT)
- year (Number: 1-4)
- cgpa (Number: 0-10)
- arrears (Number)
- skills (Array of Strings)
- placedStatus (String: Not Placed, Placed, In Process)
- companyPlaced (String)
- package (Number)
- role (String: student)

### Drive
- companyName (String)
- role (String)
- package (String)
- eligibilityCGPA (Number)
- driveDate (Date)
- location (String)
- description (String)
- status (String: Upcoming, Ongoing, Completed)

### Announcement
- title (String)
- message (String)
- createdAt (Date)

### CalendarEvent
- title (String)
- date (Date)
- description (String)
- type (String: Drive, Interview, Workshop, Deadline, Other)

## Features Implemented

✅ User Authentication (JWT-based)
✅ Role-based Access Control
✅ Student Dashboard
✅ Admin Dashboard
✅ Placement Statistics
✅ Drive Management
✅ Student Management
✅ Announcement System
✅ Calendar Events
✅ Search & Filter
✅ Responsive Design
✅ Modern UI with Glassmorphism
✅ Smooth Animations (Framer Motion)
✅ Sample Data Seeding

## Future Enhancements

- Dark/Light mode toggle
- PDF export for reports
- Resume upload functionality
- Email notifications
- Advanced analytics with charts
- Interview scheduling system
- Company portal for recruiters

## License

ISC

## Author

Placement Portal Development Team
