import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Droplets } from 'lucide-react';
import { MLService } from '../services/mlService';

interface Hospital {
  id: string;
  name: string;
  distance: number;
  bloodTypes: string[];
  coordinates: [number, number];
  phone: string;
  email: string;
  availableUnits: number;
}

const HospitalMap: React.FC = () => {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadHospitals();
  }, []);

  const loadHospitals = async () => {
    setIsLoading(true);
    try {
      // Simulate API call to get hospital data
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockHospitals: Hospital[] = [
        {
          id: '1',
          name: 'City General Hospital',
          distance: 2.5,
          bloodTypes: ['A+', 'B+', 'O+', 'AB+'],
          coordinates: [40.7128, -74.0060],
          phone: '+1 (555) 123-4567',
          email: 'info@citygeneral.com',
          availableUnits: 45
        },
        {
          id: '2',
          name: 'Medical Center',
          distance: 5.1,
          bloodTypes: ['A+', 'AB+', 'O-', 'B-'],
          coordinates: [40.7589, -73.9851],
          phone: '+1 (555) 987-6543',
          email: 'contact@medicalcenter.com',
          availableUnits: 32
        },
        {
          id: '3',
          name: 'Community Hospital',
          distance: 8.3,
          bloodTypes: ['B+', 'O+', 'AB-', 'A-'],
          coordinates: [40.7505, -73.9934],
          phone: '+1 (555) 456-7890',
          email: 'hello@communityhospital.com',
          availableUnits: 28
        },
        {
          id: '4',
          name: 'Regional Blood Center',
          distance: 12.7,
          bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-', 'O-', 'AB-'],
          coordinates: [40.7614, -73.9776],
          phone: '+1 (555) 321-0987',
          email: 'donate@bloodcenter.com',
          availableUnits: 120
        }
      ];

      setHospitals(mockHospitals);
    } catch (error) {
      console.error('Failed to load hospitals:', error);
    } finally {
      setIsLoading(false);
    }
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

  const getAvailabilityStatus = (units: number) => {
    if (units > 50) return { status: 'High', color: 'text-green-600' };
    if (units > 20) return { status: 'Medium', color: 'text-yellow-600' };
    return { status: 'Low', color: 'text-red-600' };
  };

  if (isLoading) {
    return (
      <div className="card">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading nearby hospitals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Map Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">
            Nearby Hospitals
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Droplets className="w-4 h-4" />
            <span>Blood Availability</span>
          </div>
        </div>

        {/* Map Container */}
        <div className="bg-gray-100 rounded-lg h-64 mb-6 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600">Interactive Map</p>
            <p className="text-sm text-gray-500">Shows {hospitals.length} hospitals in your area</p>
          </div>
        </div>

        {/* Hospital List */}
        <div className="space-y-4">
          {hospitals.map((hospital, index) => (
            <motion.div
              key={hospital.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedHospital?.id === hospital.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedHospital(hospital)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-semibold text-gray-900">{hospital.name}</h4>
                    <span className="text-sm text-gray-500">({hospital.distance} km away)</span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center space-x-1">
                      <Phone className="w-4 h-4" />
                      <span>{hospital.phone}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Mail className="w-4 h-4" />
                      <span>{hospital.email}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {hospital.bloodTypes.map((bloodType) => (
                        <span
                          key={bloodType}
                          className={`px-2 py-1 text-xs font-medium rounded-full ${getBloodTypeColor(bloodType)}`}
                        >
                          {bloodType}
                        </span>
                      ))}
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <Droplets className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-medium text-gray-900">
                          {hospital.availableUnits} units
                        </span>
                      </div>
                      <span className={`text-xs font-medium ${getAvailabilityStatus(hospital.availableUnits).color}`}>
                        {getAvailabilityStatus(hospital.availableUnits).status} availability
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Selected Hospital Details */}
      {selectedHospital && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            {selectedHospital.name} - Details
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Contact Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>{selectedHospital.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span>{selectedHospital.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>{selectedHospital.distance} km from your location</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-3">Blood Inventory</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Available Units:</span>
                  <span className="font-semibold text-gray-900">{selectedHospital.availableUnits}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Availability Status:</span>
                  <span className={`font-medium ${getAvailabilityStatus(selectedHospital.availableUnits).color}`}>
                    {getAvailabilityStatus(selectedHospital.availableUnits).status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex space-x-4">
              <button className="btn-primary">
                Schedule Appointment
              </button>
              <button className="btn-secondary">
                Get Directions
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default HospitalMap;
