import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Shield, Users, Zap, ArrowRight, Droplets } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const features = [
    {
      icon: <Heart className="w-8 h-8 text-primary-600" />,
      title: 'AI-Powered Predictions',
      description: 'Advanced ML algorithms predict transfusion dates with high accuracy'
    },
    {
      icon: <Shield className="w-8 h-8 text-primary-600" />,
      title: 'Hospital Integration',
      description: 'Seamless authentication and approval system with healthcare providers'
    },
    {
      icon: <Users className="w-8 h-8 text-primary-600" />,
      title: 'Donor Network',
      description: 'Connect with verified donors in your area for timely blood supply'
    },
    {
      icon: <Zap className="w-8 h-8 text-primary-600" />,
      title: 'Real-time Updates',
      description: 'Instant notifications and status updates for all stakeholders'
    }
  ];

  const stats = [
    { number: '95%', label: 'Prediction Accuracy' },
    { number: '24/7', label: 'Support Available' },
    { number: '500+', label: 'Hospitals Connected' },
    { number: '10K+', label: 'Lives Saved' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-medical-50">
      {/* Navigation */}
      <nav className="px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <Droplets className="w-8 h-8 text-primary-600" />
            <span className="text-2xl font-bold text-gray-900">HEMO CONNECT</span>
          </motion.div>
          <div className="flex space-x-4">
            <Link to="/login" className="btn-secondary">
              Login
            </Link>
            <Link to="/register" className="btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-gray-900 mb-6"
          >
            Blood
            <span className="text-primary-600 block">Transfusion Management</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
          >
            Revolutionizing Thalassemia care with machine learning predictions, 
            hospital integration, and real-time donor matching for better patient outcomes.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/register" className="btn-primary text-lg px-8 py-4 flex items-center justify-center">
              Start Your Journey
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <button className="btn-secondary text-lg px-8 py-4">
              Watch Demo
            </button>
          </motion.div>
        </div>
      </section>

      {/* Alpha Thalassemia Banner */}
      <section className="px-6 py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto bg-gradient-to-r from-red-100 via-pink-50 to-yellow-100 rounded-xl shadow-lg p-8 flex flex-col md:flex-row items-center gap-6"
        >
          <div className="flex-shrink-0">
            <Heart className="w-16 h-16 text-red-500" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-red-700 mb-2">Alpha Thalassemia: Prenatal Transfusion</h2>
            <p className="text-lg text-gray-700 mb-4">
              For severe alpha thalassemia, timely blood transfusions before birth can be life-saving. Our platform now supports prenatal transfusion requests, analytics, and coordination for expectant families and hospitals.
            </p>
            <Link to="/dashboard" className="btn-primary inline-flex items-center">
              Learn More &amp; View Cases
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our comprehensive system connects patients, hospitals, and donors 
              through intelligent algorithms and real-time communication.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="card text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-6 py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-primary-100">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Ready to Transform Thalassemia Care?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 mb-8"
          >
            Join thousands of patients, donors, and healthcare providers 
            who trust our platform for better blood transfusion management.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to="/register" className="btn-primary text-lg px-8 py-4">
              Get Started Today
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Droplets className="w-6 h-6 text-primary-400" />
            <span className="text-xl font-bold">HEMO CONNECT</span>
          </div>
          <p className="text-gray-400">
            © 2024 HEMO CONNECT. All rights reserved. 
            Empowering better healthcare through technology.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
