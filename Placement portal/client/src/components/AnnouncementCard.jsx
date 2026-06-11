import { motion } from 'framer-motion';
import { Bell } from 'lucide-react';

const AnnouncementCard = ({ announcement }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="glass-card p-5 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start space-x-4">
        <div className="p-3 bg-blue-100 rounded-lg flex-shrink-0">
          <Bell className="h-5 w-5 text-blue-600" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{announcement.title}</h3>
          <p className="text-gray-600 text-sm mb-2">{announcement.message}</p>
          <p className="text-xs text-gray-400">{formatDate(announcement.createdAt)}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default AnnouncementCard;
