import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, MapPin, Phone, Mail, Heart, Calendar, Filter } from 'lucide-react';

interface Donor {
  id: string;
  name: string;
  bloodType: string;
  distance: number;
  lastDonation: string;
  isAvailable: boolean;
  phone: string;
  email: string;
  rating: number;
  totalDonations: number;
  location: string;
}

const DonorNetwork: React.FC = () => {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [filteredDonors, setFilteredDonors] = useState<Donor[]>([]);
  const [selectedBloodType, setSelectedBloodType] = useState<string>('all');
  const [selectedDistance, setSelectedDistance] = useState<number>(50);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  useEffect(() => {
    loadDonors();
  }, []);

  useEffect(() => {
    filterDonors();
  }, [donors, selectedBloodType, selectedDistance]);

  const loadDonors = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockDonors: Donor[] = [
        {
          id: '1',
          name: 'Sarah Johnson',
          bloodType: 'A+',
          distance: 2.3,
          lastDonation: '2024-01-10',
          isAvailable: true,
          phone: '+1 (555) 111-2222',
          email: 'sarah.j@email.com',
          rating: 4.8,
          totalDonations: 15,
          location: 'Downtown'
        },
        {
          id: '2',
          name: 'Michael Chen',
          bloodType: 'O+',
          distance: 4.7,
          lastDonation: '2024-01-05',
          isAvailable: true,
          phone: '+1 (555) 333-4444',
          email: 'mchen@email.com',
          rating: 4.9,
          totalDonations: 23,
          location: 'Midtown'
        },
        {
          id: '3',
          name: 'Emily Rodriguez',
          bloodType: 'B+',
          distance: 6.2,
          lastDonation: '2024-01-12',
          isAvailable: false,
          phone: '+1 (555) 555-6666',
          email: 'emily.r@email.com',
          rating: 4.7,
          totalDonations: 8,
          location: 'Uptown'
        },
        {
          id: '4',
          name: 'David Kim',
          bloodType: 'AB+',
          distance: 8.1,
          lastDonation: '2024-01-08',
          isAvailable: true,
          phone: '+1 (555) 777-8888',
          email: 'dkim@email.com',
          rating: 4.6,
          totalDonations: 12,
          location: 'Brooklyn'
        },
        {
          id: '5',
          name: 'Lisa Thompson',
          bloodType: 'A-',
          distance: 3.5,
          lastDonation: '2024-01-15',
          isAvailable: true,
          phone: '+1 (555) 999-0000',
          email: 'lisa.t@email.com',
          rating: 4.9,
          totalDonations: 19,
          location: 'Queens'
        }
      ];

      setDonors(mockDonors);
    } catch (error) {
      console.error('Failed to load donors:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterDonors = () => {
    let filtered = donors.filter(donor => donor.isAvailable);

    if (selectedBloodType !== 'all') {
      filtered = filtered.filter(donor => donor.bloodType === selectedBloodType);
    }

    filtered = filtered.filter(donor => donor.distance <= selectedDistance);

    setFilteredDonors(filtered);
  };

  const getBloodTypeColor = (bloodType: string) => {
    const colors: { [key: string]: string } = {
      'A+': 'bg-red-100 text-red-800',
      'A-': 'bg-red-50 text-red-700',
      'B+': 'bg-blue-100 text-blue-800',
      'B-': 'bg-blue-50 text-blue-700',
      'AB+': 'bg-purple-100 text-purple-800',
      'AB-': 'bg-purple-50 text-purple-700',
      'O+': 'bg-green-100 text-green-800',
      'O-': 'bg-green-50 text-green-700'
    };
    return colors[bloodType] || 'bg-gray-100 text-gray-800';
  };

  const getAvailabilityStatus = (isAvailable: boolean) => {
    return isAvailable 
      ? { status: 'Available', color: 'text-green-600', bg: 'bg-green-100' }
      : { status: 'Unavailable', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  if (isLoading) {
    return (
      <div className="card">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading donor network...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Donor Network
            </h3>
            <p className="text-gray-600">
              {filteredDonors.length} available donors in your area
            </p>
          </div>
          <div className="flex items-center space-x-2 text-primary-600">
            <Users className="w-6 h-6" />
            <span className="font-medium">{filteredDonors.length}</span>
          </div>
        </div>

        {/* Filters */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Blood Type
            </label>
            <select
              value={selectedBloodType}
              onChange={(e) => setSelectedBloodType(e.target.value)}
              className="input-field"
            >
              <option value="all">All Blood Types</option>
              {bloodTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Distance (km)
            </label>
            <select
              value={selectedDistance}
              onChange={(e) => setSelectedDistance(Number(e.target.value))}
              className="input-field"
            >
              <option value={10}>Within 10 km</option>
              <option value={25}>Within 25 km</option>
              <option value={50}>Within 50 km</option>
              <option value={100}>Within 100 km</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Donors List */}
      <div className="space-y-4">
        {filteredDonors.map((donor, index) => (
          <motion.div
            key={donor.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`card cursor-pointer transition-all ${
              selectedDonor?.id === donor.id
                ? 'ring-2 ring-primary-500'
                : 'hover:shadow-lg'
            }`}
            onClick={() => setSelectedDonor(donor)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{donor.name}</h4>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{donor.location} • {donor.distance} km away</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-3">
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${getBloodTypeColor(donor.bloodType)}`}>
                    {donor.bloodType}
                  </span>
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${getAvailabilityStatus(donor.isAvailable).bg} ${getAvailabilityStatus(donor.isAvailable).color}`}>
                    {getAvailabilityStatus(donor.isAvailable).status}
                  </span>
                  <div className="flex items-center space-x-1">
                    <span className="text-sm text-gray-600">⭐</span>
                    <span className="text-sm font-medium text-gray-900">{donor.rating}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Last donation: {formatDate(donor.lastDonation)}</span>
                    </div>
                    <span>• {donor.totalDonations} total donations</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Selected Donor Details */}
      {selectedDonor && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            {selectedDonor.name} - Donor Profile
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Contact Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>{selectedDonor.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span>{selectedDonor.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>{selectedDonor.location} ({selectedDonor.distance} km away)</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-3">Donation History</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Donations:</span>
                  <span className="font-semibold text-gray-900">{selectedDonor.totalDonations}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Rating:</span>
                  <span className="font-semibold text-gray-900">⭐ {selectedDonor.rating}/5.0</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Last Donation:</span>
                  <span className="font-semibold text-gray-900">{formatDate(selectedDonor.lastDonation)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex space-x-4">
              <button className="btn-primary">
                Request Donation
              </button>
              <button className="btn-secondary">
                Send Message
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default DonorNetwork;
