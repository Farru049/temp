import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  Heart,
  TrendingUp,
  Bell,
  Settings,
  LogOut,
  Droplets,
  Droplets as BloodDropIcon,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { MLService } from '../services/mlService';
import { Patient, MLPrediction } from '../types';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import DataService from '../services/dataService';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [prediction, setPrediction] = useState<MLPrediction | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [urgencyLevel, setUrgencyLevel] = useState<'urgent' | 'have-time' | 'normal'>('normal');
  const [patientData, setPatientData] = useState<Patient | null>(null);
  const [stats, setStats] = useState({
    totalDonors: 0,
    totalPatients: 0,
    totalHospitals: 0,
    recentDonations: 0,
  });

  // Thalassemia form state
  const [thalForm, setThalForm] = useState({
    hba2: '',
    hbf: '',
    hb: '',
    mcv: '',
    mch: '',
  });
  const [thalPrediction, setThalPrediction] = useState<string | null>(null);
  const [isThalLoading, setIsThalLoading] = useState(false);
  const [showThalForm, setShowThalForm] = useState(false); // toggle form

  // Load patient and stats
  useEffect(() => {
    const loadData = async () => {
      try {
        const dataService = DataService.getInstance();
        const currentUser = await dataService.getUserById(user?.id || 'U100');
        if (currentUser && currentUser.role === 'patient') setPatientData(currentUser as Patient);

        const donors = await dataService.getDonors();
        const hospitals = await dataService.getHospitals();
        const allDonors = donors;
        const allPatients = await dataService.getPatients();
        const allHospitals = await dataService.getHospitals();
        const donations = await dataService.getDonations();

        setStats({
          totalDonors: allDonors.length,
          totalPatients: allPatients.length,
          totalHospitals: allHospitals.length,
          recentDonations: donations.filter((d) => {
            const donationDate = new Date(d.date);
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            return donationDate > thirtyDaysAgo;
          }).length,
        });
      } catch (error) {
        console.error('Error loading data:', error);
        toast.error('Failed to load dashboard data');
      }
    };
    loadData();
  }, [user]);

  useEffect(() => {
    if (patientData) generatePrediction();
  }, [patientData]);

  // Generate ML prediction
  const generatePrediction = async () => {
    if (!patientData) return;
    setIsLoading(true);
    try {
      const mlPrediction = await MLService.predictNextTransfusion(patientData);
      setPrediction(mlPrediction);

      const locationData = await MLService.getLocationData(
        patientData.location.latitude,
        patientData.location.longitude
      );
      const categorizedUrgency = MLService.categorizeUrgency(
        patientData,
        mlPrediction,
        locationData.nearbyHospitals,
        locationData.bloodAvailability
      );
      setUrgencyLevel(categorizedUrgency);
      toast.success('ML prediction updated successfully!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to generate prediction');
    } finally {
      setIsLoading(false);
    }
  };

  // Submit Thalassemia form
  const submitThalForm = async () => {
    if (Object.values(thalForm).some((v) => v === '')) {
      toast.error('Please fill all fields');
      return;
    }
    setIsThalLoading(true);
    try {
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hba2: parseFloat(thalForm.hba2),
          hbf: parseFloat(thalForm.hbf),
          hb: parseFloat(thalForm.hb),
          mcv: parseFloat(thalForm.mcv),
          mch: parseFloat(thalForm.mch),
        }),
      });
      if (!response.ok) throw new Error('Failed to fetch prediction');
      const data = await response.json();
      setThalPrediction(data.prediction);
      toast.success('Thalassemia prediction received!');

      // Send alert to hospital if Alpha carrier
      if (data.prediction.toLowerCase() === 'alpha carrier') {
        await fetch('http://localhost:8000/hospital-alert', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            patientId: user?.id || 'U100',
            name: user?.name || 'Unknown',
            hemoglobinLevel: parseFloat(thalForm.hb),
            thalassemiaType: data.prediction,
            lastTransfusionDate: patientData?.transfusionHistory?.[0]?.date || new Date().toISOString(),
            location: patientData?.location || { latitude: 0, longitude: 0, address: 'Unknown' },
            alertLevel: 'Urgency',
          }),
        });
        toast.success('Alert sent to hospital!');
      }

    } catch (error) {
      console.error(error);
      toast.error('Failed to get Thalassemia prediction');
    } finally {
      setIsThalLoading(false);
    }
  };

  const getUrgencyColor = (level: string) => {
    switch (level) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-300';
      case 'have-time': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'normal': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getUrgencyIcon = (level: string) => {
    switch (level) {
      case 'urgent': return <AlertTriangle className="w-5 h-5" />;
      case 'have-time': return <Clock className="w-5 h-5" />;
      case 'normal': return <CheckCircle className="w-5 h-5" />;
      default: return <Clock className="w-5 h-5" />;
    }
  };

  const patientStats = [
    {
      title: 'Next Transfusion',
      value: prediction ? format(new Date(prediction.nextTransfusionDate), 'MMM dd, yyyy') : 'Calculating...',
      icon: <Calendar className="w-6 h-6" />,
      color: 'text-blue-600',
    },
    {
      title: 'Hemoglobin Level',
      value: patientData ? `${patientData.hemoglobinLevel} g/dL` : 'N/A',
      icon: <Heart className="w-6 h-6" />,
      color: 'text-red-600',
    },
    {
      title: 'Days Until Next',
      value: prediction ? Math.ceil((new Date(prediction.nextTransfusionDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : '...',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'text-green-600',
    },
    {
      title: 'Total Transfusions',
      value: patientData ? patientData.transfusionHistory?.length || 0 : 0,
      icon: <BloodDropIcon className="w-6 h-6" />,
      color: 'text-purple-600',
    },
  ];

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
              <button className="p-2 text-gray-400 hover:text-gray-600"><Bell className="w-6 h-6" /></button>
              <button className="p-2 text-gray-400 hover:text-gray-600"><Settings className="w-6 h-6" /></button>
              <button onClick={logout} className="p-2 text-gray-400 hover:text-gray-600"><LogOut className="w-6 h-6" /></button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user?.name}!</h2>
          <p className="text-gray-600">Here's your blood transfusion management overview</p>
        </motion.div>

        {/* Urgency */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className={`mb-8 p-6 rounded-xl border-2 ${getUrgencyColor(urgencyLevel)}`}>
          <div className="flex items-center space-x-3">
            {getUrgencyIcon(urgencyLevel)}
            <div>
              <h3 className="text-lg font-semibold capitalize">{urgencyLevel} Priority</h3>
              <p className="text-sm opacity-90">
                {urgencyLevel === 'urgent'
                  ? 'Immediate action required - contact your hospital'
                  : urgencyLevel === 'have-time'
                  ? 'Schedule your transfusion within the next week'
                  : 'Your transfusion schedule is on track'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {patientStats.map((stat, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * idx }} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg bg-gray-100 ${stat.color}`}>{stat.icon}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ML Prediction + Thalassemia */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* AI Prediction */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">AI Prediction</h3>
              <button onClick={generatePrediction} disabled={isLoading} className="btn-primary text-sm">
                {isLoading ? 'Updating...' : 'Update'}
              </button>
            </div>
            {prediction ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">Next Transfusion Date</span>
                  <span className="text-lg font-semibold text-gray-900">{format(new Date(prediction.nextTransfusionDate), 'MMM dd, yyyy')}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">Confidence Level</span>
                  <span className="text-lg font-semibold text-gray-900">{(prediction.confidence * 100).toFixed(1)}%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">Predicted Urgency</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getUrgencyColor(prediction.urgencyLevel)}`}>{prediction.urgencyLevel}</span>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Generating AI prediction...</p>
              </div>
            )}
          </motion.div>

          {/* Thalassemia Form */}
          <div>
            <button
              onClick={() => setShowThalForm(!showThalForm)}
              className="btn-primary px-4 py-2 mb-4"
            >
              {showThalForm ? 'Hide Thalassemia Form' : 'Show Thalassemia Form'}
            </button>

            {showThalForm && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="card p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Thalassemia ML Prediction</h3>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-4">
                  {['hba2', 'hbf', 'hb', 'mcv', 'mch'].map((key) => (
                    <input
                      key={key}
                      type="number"
                      placeholder={key.toUpperCase()}
                      value={thalForm[key as keyof typeof thalForm]}
                      onChange={(e) => setThalForm({ ...thalForm, [key]: e.target.value })}
                      className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ))}
                </div>
                <button onClick={submitThalForm} disabled={isThalLoading} className="btn-primary">
                  {isThalLoading ? 'Predicting...' : 'Get Thalassemia Prediction'}
                </button>
                {thalPrediction && (
                  <p className="mt-4 text-gray-700">
                    Prediction Result: <span className="font-bold">{thalPrediction}</span>
                  </p>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
