import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  User, 
  Briefcase, 
  Calendar, 
  Bell, 
  Users, 
  FileText,
  LogOut 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ role }) => {
  const location = useLocation();
  const { logout } = useAuth();

  const studentMenu = [
    { path: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/student/profile', icon: User, label: 'My Profile' },
    { path: '/student/status', icon: Briefcase, label: 'Placement Status' },
    { path: '/student/drives', icon: Briefcase, label: 'Upcoming Drives' },
    { path: '/student/calendar', icon: Calendar, label: 'Calendar' },
    { path: '/student/notifications', icon: Bell, label: 'Notifications' },
  ];

  const adminMenu = [
    { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/students', icon: Users, label: 'Students' },
    { path: '/admin/drives', icon: Briefcase, label: 'Drives' },
    { path: '/admin/calendar', icon: Calendar, label: 'Calendar' },
    { path: '/admin/announcements', icon: Bell, label: 'Announcements' },
    { path: '/admin/reports', icon: FileText, label: 'Reports' },
  ];

  const menu = role === 'admin' ? adminMenu : studentMenu;

  return (
    <div className="w-64 bg-gradient-to-b from-blue-900 to-blue-800 min-h-screen text-white fixed left-0 top-0">
      <div className="p-6 border-b border-blue-700">
        <h2 className="text-xl font-bold">Placement Portal</h2>
        <p className="text-blue-300 text-sm capitalize">{role} Dashboard</p>
      </div>
      <nav className="p-4">
        <ul className="space-y-2">
          {menu.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                    isActive 
                      ? 'bg-blue-700 text-white' 
                      : 'text-blue-200 hover:bg-blue-700/50'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-700">
        <button
          onClick={logout}
          className="flex items-center space-x-3 px-4 py-3 w-full text-red-300 hover:bg-red-900/30 rounded-lg transition"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
