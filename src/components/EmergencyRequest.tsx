import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Phone, 
  Heart, 
  Users, 
  CheckCircle,
  X,
  Bell,
  Settings,
  LogOut,
  Droplets,
  Zap,
  Star,
  Award,
  Target,
  Activity,
  TrendingUp,
  Plus
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

interface EmergencyRequest {
  id: string;
  bloodType: string;
  units: number;
  urgency: 'critical' | 'urgent' | 'normal';
  location: string;
  hospital: string;
  contact: string;
  description: string;
  status: 'pending' | 'matched' | 'completed' | 'expired';
  createdAt: string;
  matchedDonors: number;
  estimatedTime: string;
}

interface DonorMatch {
  id: string;
  name: string;
  bloodType: string;
  distance: number;
  responseTime: string;
  status: 'available' | 'responding' | 'confirmed' | 'arrived';
  rating: number;
  lastDonation: string;
}

const EmergencyRequest: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'active' | 'history' | 'create'>('active');
  const [isLoading, setIsLoading] = useState(false);

  const emergencyRequests: EmergencyRequest[] = [
    {
      id: 'ER001',
      bloodType: 'O-',
      units: 3,
      urgency: 'critical',
      location: 'City General Hospital',
      hospital: 'City General Hospital',
      contact: '+1 (555) 123-4567',
      description: 'Emergency surgery patient needs immediate blood transfusion',
      status: 'pending',
      createdAt: '2024-01-15T10:30:00',
      matchedDonors: 2,
      estimatedTime: '45 minutes'
    },
    {
      id: 'ER002',
      bloodType: 'A+',
      units: 2,
      urgency: 'urgent',
      location: 'Medical Center',
      hospital: 'Medical Center',
      contact: '+1 (555) 987-6543',
      description: 'Accident victim requiring blood transfusion',
      status: 'matched',
      createdAt: '2024-01-15T09:15:00',
      matchedDonors: 4,
      estimatedTime: '30 minutes'
    },
    {
      id: 'ER003',
      bloodType: 'B+',
      units: 1,
      urgency: 'normal',
      location: 'Community Hospital',
      hospital: 'Community Hospital',
      contact: '+1 (555) 456-7890',
      description: 'Scheduled surgery requiring blood backup',
      status: 'completed',
      createdAt: '2024-01-15T08:00:00',
      matchedDonors: 3,
      estimatedTime: 'Completed'
    }
  ];

  const donorMatches: DonorMatch[] = [
    {
      id: 'D001',
      name: 'Sarah Johnson',
      bloodType: 'O-',
      distance: 2.5,
      responseTime: '5 minutes',
      status: 'confirmed',
      rating: 4.8,
      lastDonation: '2024-01-10'
    },
    {
      id: 'D002',
      name: 'Michael Chen',
      bloodType: 'O-',
      distance: 4.2,
      responseTime: '8 minutes',
      status: 'responding',
      rating: 4.6,
      lastDonation: '2024-01-12'
    },
    {
      id: 'D003',
      name: 'Emily Rodriguez',
      bloodType: 'O-',
      distance: 1.8,
      responseTime: '3 minutes',
      status: 'available',
      rating: 4.9,
      lastDonation: '2024-01-08'
    }
  ];

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'urgent':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'matched':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getDonorStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'responding':
        return 'bg-blue-100 text-blue-800';
      case 'confirmed':
        return 'bg-purple-100 text-purple-800';
      case 'arrived':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleCreateRequest = () => {
    toast.success('Emergency request created successfully!');
    setActiveTab('active');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Droplets className="w-8 h-8 text-primary-600" />
              <h1 className="text-2xl font-bold text-gray-900">HEMO CONNECT</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <Bell className="w-6 h-6" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <Settings className="w-6 h-6" />
              </button>
              <button 
                onClick={logout}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <LogOut className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Emergency Blood Requests 🚨
          </h2>
          <p className="text-gray-600">
            Real-time emergency blood request management and donor matching
          </p>
        </motion.div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-8">
          {[
            { id: 'active', label: 'Active Requests', icon: <AlertTriangle className="w-4 h-4" /> },
            { id: 'history', label: 'History', icon: <Clock className="w-4 h-4" /> },
            { id: 'create', label: 'Create Request', icon: <Plus className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'active' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {emergencyRequests.filter(req => req.status !== 'completed').map((request, index) => (
              <motion.div
                key={request.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`card border-2 ${getUrgencyColor(request.urgency)}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        Emergency Request #{request.id}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Created {format(new Date(request.createdAt), 'MMM dd, yyyy HH:mm')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                      {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                    </span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Request Details</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Blood Type:</span>
                        <span className="font-semibold text-red-600">{request.bloodType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Units Needed:</span>
                        <span className="font-semibold">{request.units}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Urgency:</span>
                        <span className="font-semibold capitalize">{request.urgency}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Estimated Time:</span>
                        <span className="font-semibold">{request.estimatedTime}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Location & Contact</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{request.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{request.contact}</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">{request.description}</p>
                    </div>
                  </div>
                </div>

                {request.status === 'pending' && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">Donor Matching</h4>
                        <p className="text-sm text-gray-600">
                          {request.matchedDonors} donors found within 10km radius
                        </p>
                      </div>
                      <button className="btn-primary">
                        View Matches
                      </button>
                    </div>
                  </div>
                )}

                {request.status === 'matched' && (
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">Donors Confirmed</h4>
                        <p className="text-sm text-gray-600">
                          {request.matchedDonors} donors are on their way
                        </p>
                      </div>
                      <button className="btn-secondary">
                        Track Progress
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeTab === 'history' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Request History</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Request ID</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Blood Type</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Units</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Created</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {emergencyRequests.map((request, index) => (
                      <motion.tr
                        key={request.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="border-b border-gray-100"
                      >
                        <td className="py-3 px-4 font-medium">{request.id}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                            {request.bloodType}
                          </span>
                        </td>
                        <td className="py-3 px-4">{request.units}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
                            {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                          </span>
                        </td>
                        <td className="py-3 px-4">{format(new Date(request.createdAt), 'MMM dd, HH:mm')}</td>
                        <td className="py-3 px-4">{request.estimatedTime}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'create' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Create Emergency Request</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Blood Type Required
                    </label>
                    <select className="input-field">
                      <option value="">Select Blood Type</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Units Required
                    </label>
                    <input type="number" className="input-field" placeholder="Enter units" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Urgency Level
                    </label>
                    <select className="input-field">
                      <option value="">Select Urgency</option>
                      <option value="critical">Critical (Immediate)</option>
                      <option value="urgent">Urgent (Within 1 hour)</option>
                      <option value="normal">Normal (Within 4 hours)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hospital/Location
                    </label>
                    <input type="text" className="input-field" placeholder="Enter hospital name" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Number
                  </label>
                  <input type="tel" className="input-field" placeholder="Enter contact number" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea 
                    className="input-field" 
                    rows={4}
                    placeholder="Describe the emergency situation and any specific requirements..."
                  />
                </div>

                <div className="flex justify-end space-x-4">
                  <button 
                    type="button" 
                    onClick={() => setActiveTab('active')}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button 
                    type="button" 
                    onClick={handleCreateRequest}
                    className="btn-primary"
                  >
                    Create Emergency Request
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default EmergencyRequest;
