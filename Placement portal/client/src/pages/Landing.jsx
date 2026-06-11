import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { 
  GraduationCap, 
  Users, 
  Briefcase, 
  TrendingUp,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to the
            <span className="text-blue-600"> Placement Portal</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Your gateway to career opportunities. Connect with top companies, 
            track your placement status, and stay updated with the latest announcements.
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/login"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-medium flex items-center space-x-2"
            >
              <span>Get Started</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Statistics Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {[
            { icon: Users, label: 'Total Students', value: '500+' },
            { icon: Briefcase, label: 'Companies Visited', value: '50+' },
            { icon: CheckCircle, label: 'Students Placed', value: '350+' },
            { icon: TrendingUp, label: 'Highest Package', value: '25 LPA' },
          ].map((stat, index) => (
            <div key={index} className="glass-card p-6 text-center">
              <stat.icon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">About Placement Cell</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Our Placement Cell is dedicated to bridging the gap between academia and industry. 
            We work tirelessly to ensure that every student gets the opportunity to work with 
            leading companies and build successful careers. With our comprehensive training 
            programs and industry partnerships, we prepare students for the competitive job market.
          </p>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Briefcase,
                title: 'Placement Drives',
                description: 'Stay updated with upcoming company drives and eligibility criteria'
              },
              {
                icon: Users,
                title: 'Student Profiles',
                description: 'Manage your profile, skills, and placement status efficiently'
              },
              {
                icon: TrendingUp,
                title: 'Real-time Analytics',
                description: 'Track placement statistics and department-wise performance'
              }
            ].map((feature, index) => (
              <div key={index} className="glass-card p-6 hover:shadow-xl transition-shadow">
                <feature.icon className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-blue-200">© 2024 Placement Portal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
