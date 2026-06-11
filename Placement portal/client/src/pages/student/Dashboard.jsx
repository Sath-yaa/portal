import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../../components/Sidebar';
import StatCard from '../../components/StatCard';
import DriveCard from '../../components/DriveCard';
import AnnouncementCard from '../../components/AnnouncementCard';
import { studentAPI, driveAPI, announcementAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { 
  User, 
  Briefcase, 
  Calendar, 
  TrendingUp,
  GraduationCap,
  Award
} from 'lucide-react';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [studentData, setStudentData] = useState(null);
  const [drives, setDrives] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [studentRes, drivesRes, announcementsRes] = await Promise.all([
        studentAPI.getCurrent(),
        driveAPI.getAll(),
        announcementAPI.getAll()
      ]);
      setStudentData(studentRes.data);
      setDrives(drivesRes.data);
      setAnnouncements(announcementsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8">
            {/* Welcome Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Welcome back, {studentData?.name}!
              </h2>
              <p className="text-gray-600">
                {studentData?.department} • Year {studentData?.year}
              </p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                title="CGPA"
                value={studentData?.cgpa || 0}
                icon={GraduationCap}
                color="blue"
              />
              <StatCard
                title="Placement Status"
                value={studentData?.placedStatus || 'Not Placed'}
                icon={Briefcase}
                color="green"
              />
              <StatCard
                title="Arrears"
                value={studentData?.arrears || 0}
                icon={Award}
                color="orange"
              />
            </div>

            {/* Placement Details */}
            {studentData?.placedStatus === 'Placed' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 bg-green-50 border-green-200"
              >
                <h3 className="text-xl font-bold text-green-800 mb-4">Congratulations! 🎉</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-green-600">Company</p>
                    <p className="text-lg font-semibold text-green-900">{studentData.companyPlaced}</p>
                  </div>
                  <div>
                    <p className="text-sm text-green-600">Package</p>
                    <p className="text-lg font-semibold text-green-900">{studentData.package} LPA</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Upcoming Drives */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Upcoming Drives</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {drives.slice(0, 4).map((drive) => (
                  <DriveCard key={drive._id} drive={drive} />
                ))}
              </div>
            </div>

            {/* Announcements */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Latest Announcements</h3>
              <div className="space-y-4">
                {announcements.slice(0, 3).map((announcement) => (
                  <AnnouncementCard key={announcement._id} announcement={announcement} />
                ))}
              </div>
            </div>
          </div>
        );

      case 'profile':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <p className="text-lg text-gray-900">{studentData?.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Register Number</label>
                <p className="text-lg text-gray-900">{studentData?.registerNumber}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                <p className="text-lg text-gray-900">{studentData?.department}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                <p className="text-lg text-gray-900">{studentData?.year}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CGPA</label>
                <p className="text-lg text-gray-900">{studentData?.cgpa}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Arrears</label>
                <p className="text-lg text-gray-900">{studentData?.arrears}</p>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Skills</label>
                <div className="flex flex-wrap gap-2">
                  {studentData?.skills?.map((skill, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'status':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Placement Status</h2>
            <div className="space-y-6">
              <div className={`p-6 rounded-lg ${studentData?.placedStatus === 'Placed' ? 'bg-green-50 border border-green-200' : 'bg-blue-50 border border-blue-200'}`}>
                <div className="flex items-center space-x-4">
                  <div className={`p-4 rounded-full ${studentData?.placedStatus === 'Placed' ? 'bg-green-500' : 'bg-blue-500'}`}>
                    <Briefcase className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Current Status</p>
                    <p className="text-2xl font-bold text-gray-900">{studentData?.placedStatus}</p>
                  </div>
                </div>
              </div>

              {studentData?.placedStatus === 'Placed' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-white rounded-lg border">
                    <p className="text-sm text-gray-600 mb-1">Company Placed</p>
                    <p className="text-xl font-bold text-gray-900">{studentData?.companyPlaced}</p>
                  </div>
                  <div className="p-6 bg-white rounded-lg border">
                    <p className="text-sm text-gray-600 mb-1">Package</p>
                    <p className="text-xl font-bold text-gray-900">{studentData?.package} LPA</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        );

      case 'drives':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Drives</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {drives.map((drive) => (
                <DriveCard key={drive._id} drive={drive} />
              ))}
            </div>
          </motion.div>
        );

      case 'notifications':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Notifications</h2>
            <div className="space-y-4">
              {announcements.map((announcement) => (
                <AnnouncementCard key={announcement._id} announcement={announcement} />
              ))}
            </div>
          </motion.div>
        );

      case 'calendar':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Calendar</h2>
            <p className="text-gray-600">Calendar integration coming soon...</p>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" />
      <div className="flex-1 ml-64 p-8">
        {renderContent()}
      </div>
    </div>
  );
};

export default StudentDashboard;
