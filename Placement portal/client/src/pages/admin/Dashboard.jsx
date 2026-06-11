import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../../components/Sidebar';
import StatCard from '../../components/StatCard';
import DriveCard from '../../components/DriveCard';
import AnnouncementCard from '../../components/AnnouncementCard';
import { studentAPI, driveAPI, announcementAPI, calendarAPI } from '../../services/api';
import { 
  Users, 
  Briefcase, 
  Calendar, 
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Search,
  Filter
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [students, setStudents] = useState([]);
  const [drives, setDrives] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [calendarEvents, setCalendarEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [filterDept, setFilterDept] = useState('');
  const [filterCGPA, setFilterCGPA] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, studentsRes, drivesRes, announcementsRes, calendarRes] = await Promise.all([
        studentAPI.getStats(),
        studentAPI.getAll(),
        driveAPI.getAll(),
        announcementAPI.getAll(),
        calendarAPI.getAll()
      ]);
      setStats(statsRes.data);
      setStudents(studentsRes.data);
      setDrives(drivesRes.data);
      setAnnouncements(announcementsRes.data);
      setCalendarEvents(calendarRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      if (type === 'student') await studentAPI.delete(id);
      if (type === 'drive') await driveAPI.delete(id);
      if (type === 'announcement') await announcementAPI.delete(id);
      if (type === 'event') await calendarAPI.delete(id);
      fetchData();
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Error deleting item');
    }
  };

  const filteredStudents = students.filter(student => {
    if (filterDept && student.department !== filterDept) return false;
    if (filterCGPA && student.cgpa < parseFloat(filterCGPA)) return false;
    return true;
  });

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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Admin Dashboard</h2>
              <p className="text-gray-600">Overview of placement statistics</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <StatCard
                title="Total Students"
                value={stats?.totalStudents || 0}
                icon={Users}
                color="blue"
              />
              <StatCard
                title="Students Placed"
                value={stats?.placedStudents || 0}
                icon={Briefcase}
                color="green"
              />
              <StatCard
                title="In Process"
                value={stats?.inProcessStudents || 0}
                icon={Calendar}
                color="purple"
              />
              <StatCard
                title="Highest Package"
                value={`${stats?.highestPackage || 0} LPA`}
                icon={TrendingUp}
                color="orange"
              />
            </div>

            {/* Department-wise Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Department-wise Placements</h3>
              <div className="space-y-4">
                {stats?.departmentStats?.map((dept) => (
                  <div key={dept._id} className="flex items-center justify-between">
                    <span className="text-gray-700 font-medium">{dept._id}</span>
                    <div className="flex items-center space-x-4">
                      <span className="text-gray-600">Total: {dept.total}</span>
                      <span className="text-green-600 font-medium">Placed: {dept.placed}</span>
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${(dept.placed / dept.total) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent Drives */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Drives</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {drives.slice(0, 4).map((drive) => (
                  <DriveCard key={drive._id} drive={drive} />
                ))}
              </div>
            </div>
          </div>
        );

      case 'students':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Students Management</h2>
              <button
                onClick={() => { setModalType('student'); setShowModal(true); }}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                <Plus className="h-5 w-5" />
                <span>Add Student</span>
              </button>
            </div>

            {/* Filters */}
            <div className="glass-card p-4 flex space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-600" />
                <select
                  value={filterDept}
                  onChange={(e) => setFilterDept(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Departments</option>
                  <option value="CSE">CSE</option>
                  <option value="ECE">ECE</option>
                  <option value="EEE">EEE</option>
                  <option value="MECH">MECH</option>
                  <option value="CIVIL">CIVIL</option>
                  <option value="IT">IT</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-600">Min CGPA:</span>
                <input
                  type="number"
                  value={filterCGPA}
                  onChange={(e) => setFilterCGPA(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 w-24"
                  placeholder="0"
                  min="0"
                  max="10"
                  step="0.1"
                />
              </div>
            </div>

            {/* Students Table */}
            <div className="glass-card overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reg No</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Dept</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">CGPA</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredStudents.map((student) => (
                    <tr key={student._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {student.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {student.registerNumber}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {student.department}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {student.cgpa}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          student.placedStatus === 'Placed' ? 'bg-green-100 text-green-700' :
                          student.placedStatus === 'In Process' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {student.placedStatus}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                        <button className="text-blue-600 hover:text-blue-800">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete('student', student._id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        );

      case 'drives':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Placement Drives</h2>
              <button
                onClick={() => { setModalType('drive'); setShowModal(true); }}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                <Plus className="h-5 w-5" />
                <span>Add Drive</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {drives.map((drive) => (
                <div key={drive._id} className="relative">
                  <DriveCard drive={drive} />
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <button className="p-2 bg-white rounded-lg shadow hover:bg-gray-50">
                      <Edit className="h-4 w-4 text-blue-600" />
                    </button>
                    <button
                      onClick={() => handleDelete('drive', drive._id)}
                      className="p-2 bg-white rounded-lg shadow hover:bg-gray-50"
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 'announcements':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Announcements</h2>
              <button
                onClick={() => { setModalType('announcement'); setShowModal(true); }}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                <Plus className="h-5 w-5" />
                <span>Add Announcement</span>
              </button>
            </div>

            <div className="space-y-4">
              {announcements.map((announcement) => (
                <div key={announcement._id} className="relative">
                  <AnnouncementCard announcement={announcement} />
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <button className="p-2 bg-white rounded-lg shadow hover:bg-gray-50">
                      <Edit className="h-4 w-4 text-blue-600" />
                    </button>
                    <button
                      onClick={() => handleDelete('announcement', announcement._id)}
                      className="p-2 bg-white rounded-lg shadow hover:bg-gray-50"
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 'calendar':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Calendar Events</h2>
              <button
                onClick={() => { setModalType('event'); setShowModal(true); }}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                <Plus className="h-5 w-5" />
                <span>Add Event</span>
              </button>
            </div>

            <div className="glass-card p-6">
              <div className="space-y-4">
                {calendarEvents.map((event) => (
                  <div key={event._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-semibold text-gray-900">{event.title}</h4>
                      <p className="text-sm text-gray-600">{new Date(event.date).toLocaleDateString()}</p>
                      <p className="text-sm text-gray-500">{event.description}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 bg-white rounded-lg shadow hover:bg-gray-50">
                        <Edit className="h-4 w-4 text-blue-600" />
                      </button>
                      <button
                        onClick={() => handleDelete('event', event._id)}
                        className="p-2 bg-white rounded-lg shadow hover:bg-gray-50"
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case 'reports':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Reports</h2>
            <p className="text-gray-600">Report generation feature coming soon...</p>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" />
      <div className="flex-1 ml-64 p-8">
        {renderContent()}
      </div>
    </div>
  );
};

export default AdminDashboard;
