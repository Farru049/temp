import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User, Phone, MapPin, Droplets, ArrowLeft } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import DataService from '../services/dataService';
import axios from 'axios';

interface RegisterFormData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  bloodType?: string;
  role: 'patient' | 'donor' | 'hospital';
  thalassemiaType?: 'alpha' | 'beta' | 'delta' | 'gamma';
  hemoglobinLevel?: number;
  lastTransfusionDate?: string;
  hospitalName?: string;
  address: string;
  capacity?: number;
  hospitalId?: string;
}

// Get dashboard path by role
const getDashboardPath = (role: string) => {
  if (role === 'donor') return '/donor-dashboard';
  if (role === 'hospital') return '/analytics';
  return '/dashboard';
};

const RegisterForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hospitals, setHospitals] = useState<any[]>([]);
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors }, watch } = useForm<RegisterFormData>({
    defaultValues: { role: 'patient' },
  });

  const role = watch('role');

  // Mock hospitals for dropdown
  useEffect(() => {
    if (role === 'patient') {
      const mockHospitals = [
        { id: '1', name: 'City General Hospital' },
        { id: '2', name: 'St. Mary Medical Center' },
        { id: '3', name: 'Regional Health Hospital' },
        { id: '4', name: 'University Medical Center' },
      ];
      setHospitals(mockHospitals);
    }
  }, [role]);

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    try {
      if (data.password !== data.confirmPassword) {
        toast.error('Passwords do not match');
        return;
      }

      const userData: any = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        role: data.role,
        location: { latitude: 0, longitude: 0, address: data.address },
      };

      if (role === 'donor') userData.bloodType = data.bloodType;
      if (role === 'patient') {
        userData.bloodType = data.bloodType;
        userData.thalassemiaType = data.thalassemiaType;
        userData.hemoglobinLevel = data.hemoglobinLevel;
        userData.lastTransfusionDate = data.lastTransfusionDate;
        userData.hospitalId = data.hospitalId;
      }
      if (role === 'hospital') {
        userData.hospitalName = data.name;
        userData.capacity = data.capacity;
      }

      const user = await registerUser(userData);
      toast.success('Registration successful!');

      // Send alpha thalassemia alert to hospital if patient
      if (role === 'patient' && data.thalassemiaType === 'alpha') {
        try {
          await axios.post('http://localhost:8000/hospital-alert', {
            patientId: user.id,
            name: data.name,
            hemoglobinLevel: data.hemoglobinLevel,
            thalassemiaType: 'alpha',
            lastTransfusionDate: data.lastTransfusionDate,
            location: { latitude: 0, longitude: 0, address: data.address },
            alertLevel: determineAlertLevel(data.hemoglobinLevel, data.lastTransfusionDate),
          });
          toast.success('Alpha thalassemia alert sent to hospital');
        } catch (err) {
          console.error('Failed to send alert:', err);
        }
      }

      navigate(getDashboardPath(role));
    } catch (error: any) {
      toast.error(error.message || 'Registration failed.');
    } finally {
      setIsLoading(false);
    }
  };

  // Determine alert level based on hemoglobin level and last transfusion
  const determineAlertLevel = (hb?: number, lastDate?: string) => {
    if (!hb || !lastDate) return 'Normal';
    const daysSince = (new Date().getTime() - new Date(lastDate).getTime()) / (1000 * 3600 * 24);
    if (hb < 7 || daysSince > 30) return 'Urgency';
    if (hb < 10 || daysSince > 20) return 'Moderate';
    return 'Normal';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-medical-50 flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md">
        <div className="card">
          <div className="text-center mb-8">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 200 }} className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-primary-600" />
            </motion.div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Create an Account</h2>
            <p className="text-gray-600">Join HEMO CONNECT to manage blood transfusions</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
              <select {...register('role', { required: 'Please select a role' })} className="input-field">
                <option value="patient">Patient</option>
                <option value="donor">Donor</option>
                <option value="hospital">Hospital</option>
              </select>
              {errors.role && <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>}
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{role === 'hospital' ? 'Hospital Name' : 'Full Name'}</label>
              <input {...register('name', { required: 'Name is required' })} type="text" className="input-field" placeholder={role === 'hospital' ? 'Hospital Name' : 'Full Name'} />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input {...register('email', { required: 'Email is required' })} type="email" className="input-field" placeholder="Enter your email" />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input {...register('password', { required: 'Password is required' })} type={showPassword ? 'text' : 'password'} className="input-field pr-10" placeholder="Enter password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            {/* Patient-Specific Fields */}
            {role === 'patient' && (
              <>
                <label>Thalassemia Type</label>
                <select {...register('thalassemiaType', { required: 'Thalassemia type is required' })} className="input-field">
                  <option value="">Select</option>
                  <option value="alpha">Alpha</option>
                  <option value="beta">Beta</option>
                  <option value="delta">Delta</option>
                  <option value="gamma">Gamma</option>
                </select>

                <label>Hemoglobin Level</label>
                <input type="number" step="0.1" {...register('hemoglobinLevel', { required: 'Required' })} className="input-field" />

                <label>Last Transfusion Date</label>
                <input type="date" {...register('lastTransfusionDate', { required: 'Required' })} className="input-field" />

                <label>Hospital</label>
                <select {...register('hospitalId', { required: 'Required' })} className="input-field">
                  <option value="">Select hospital</option>
                  {hospitals.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
                </select>
              </>
            )}

            {/* Submit */}
            <motion.button type="submit" disabled={isLoading} className="w-full btn-primary py-3 text-lg">
              {isLoading ? 'Registering...' : 'Register'}
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterForm;
