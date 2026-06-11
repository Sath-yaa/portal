import { motion } from 'framer-motion';
import { Building2, MapPin, Calendar, DollarSign } from 'lucide-react';

const DriveCard = ({ drive }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="glass-card p-6 hover:shadow-xl transition-all hover:-translate-y-1"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-blue-100 rounded-lg">
            <Building2 className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">{drive.companyName}</h3>
            <p className="text-gray-600">{drive.role}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          drive.status === 'Upcoming' ? 'bg-green-100 text-green-700' :
          drive.status === 'Ongoing' ? 'bg-yellow-100 text-yellow-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {drive.status}
        </span>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-gray-600 text-sm">
          <DollarSign className="h-4 w-4 mr-2" />
          <span>Package: {drive.package}</span>
        </div>
        <div className="flex items-center text-gray-600 text-sm">
          <Calendar className="h-4 w-4 mr-2" />
          <span>Date: {formatDate(drive.driveDate)}</span>
        </div>
        <div className="flex items-center text-gray-600 text-sm">
          <MapPin className="h-4 w-4 mr-2" />
          <span>Location: {drive.location}</span>
        </div>
      </div>
      
      <div className="pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600">
          <span className="font-medium">Eligibility:</span> CGPA ≥ {drive.eligibilityCGPA}
        </p>
      </div>
    </motion.div>
  );
};

export default DriveCard;
