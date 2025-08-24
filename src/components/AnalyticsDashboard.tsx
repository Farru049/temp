import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Map,
  Calendar,
  Users,
  Droplets,
  AlertTriangle,
  CheckCircle,
  Clock,
  Bell,
  Settings,
  LogOut,
  Activity,
  Target,
  Zap,
  Heart,
  Globe,
  Smartphone,
  Star,
  Award,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import PrenatalTransfusionDashboard from './PrenatalTransfusionDashboard';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface BloodDemandPrediction {
  bloodType: string;
  currentDemand: number;
  predictedDemand: number;
  confidence: number;
  trend: 'increasing' | 'decreasing' | 'stable';
}

interface GeographicAnalysis {
  region: string;
  bloodShortage: number;
  donorAvailability: number;
  emergencyRequests: number;
  priority: 'high' | 'medium' | 'low';
}

interface SeasonalPattern {
  month: string;
  donations: number;
  demand: number;
  shortage: number;
}

interface DonorAlert {
  patientId: string;
  name: string;
  hemoglobinLevel: number;
  thalassemiaType: string;
  lastTransfusionDate: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  alertLevel: 'Urgency' | 'Moderate' | 'Normal';
}

const AnalyticsDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<
    'overview' | 'predictions' | 'geographic' | 'seasonal' | 'thalassemia'
  >('overview');
  const [isLoading, setIsLoading] = useState(false);
  const [alerts, setAlerts] = useState<DonorAlert[]>([]);

  const bloodDemandPredictions: BloodDemandPrediction[] = [
    { bloodType: 'A+', currentDemand: 45, predictedDemand: 52, confidence: 0.89, trend: 'increasing' },
    { bloodType: 'O+', currentDemand: 38, predictedDemand: 41, confidence: 0.92, trend: 'stable' },
    { bloodType: 'B+', currentDemand: 22, predictedDemand: 28, confidence: 0.85, trend: 'increasing' },
    { bloodType: 'AB+', currentDemand: 8, predictedDemand: 12, confidence: 0.78, trend: 'increasing' },
    { bloodType: 'A-', currentDemand: 15, predictedDemand: 18, confidence: 0.91, trend: 'stable' },
    { bloodType: 'O-', currentDemand: 12, predictedDemand: 15, confidence: 0.87, trend: 'increasing' },
  ];

  const geographicAnalysis: GeographicAnalysis[] = [
    { region: 'Downtown', bloodShortage: 25, donorAvailability: 75, emergencyRequests: 8, priority: 'high' },
    { region: 'Midtown', bloodShortage: 15, donorAvailability: 85, emergencyRequests: 4, priority: 'medium' },
    { region: 'Uptown', bloodShortage: 8, donorAvailability: 92, emergencyRequests: 2, priority: 'low' },
    { region: 'Brooklyn', bloodShortage: 20, donorAvailability: 80, emergencyRequests: 6, priority: 'high' },
    { region: 'Queens', bloodShortage: 12, donorAvailability: 88, emergencyRequests: 3, priority: 'medium' },
  ];

  const seasonalPatterns: SeasonalPattern[] = [
    { month: 'Jan', donations: 120, demand: 150, shortage: 30 },
    { month: 'Feb', donations: 110, demand: 140, shortage: 30 },
    { month: 'Mar', donations: 130, demand: 160, shortage: 30 },
    { month: 'Apr', donations: 140, demand: 170, shortage: 30 },
    { month: 'May', donations: 160, demand: 180, shortage: 20 },
    { month: 'Jun', donations: 150, demand: 175, shortage: 25 },
    { month: 'Jul', donations: 135, demand: 165, shortage: 30 },
    { month: 'Aug', donations: 125, demand: 155, shortage: 30 },
    { month: 'Sep', donations: 145, demand: 175, shortage: 30 },
    { month: 'Oct', donations: 155, demand: 185, shortage: 30 },
    { month: 'Nov', donations: 165, demand: 195, shortage: 30 },
    { month: 'Dec', donations: 175, demand: 205, shortage: 30 },
  ];

  const realTimeStats = {
    totalDonors: 1250,
    activeDonors: 890,
    totalDonations: 3450,
    emergencyRequests: 12,
    bloodShortage: 45,
    averageResponseTime: '2.3 hours',
    donorRetentionRate: 0.78,
    satisfactionScore: 4.6,
  };

  const prenatalCases = [
    {
      id: 'PT-001',
      gestationalAge: 28,
      diagnosis: 'Alpha Thalassemia Major',
      urgency: 'High' as 'High',
      hospital: 'City Hospital',
      scheduledDate: '2025-08-25',
      status: 'Pending' as 'Pending',
    },
    {
      id: 'PT-002',
      gestationalAge: 32,
      diagnosis: 'Alpha Thalassemia Major',
      urgency: 'Medium' as 'Medium',
      hospital: 'Metro Medical Center',
      scheduledDate: '2025-08-28',
      status: 'Completed' as 'Completed',
    },
  ];

  // Fetch Thalassemia Alerts
  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        setIsLoading(true);
        const res = await fetch('http://localhost:8000/hospital-alerts');
        if (!res.ok) throw new Error('Failed to fetch alerts');
        const data: DonorAlert[] = await res.json();
        setAlerts(data);
      } catch (err) {
        console.error('Failed to fetch alerts:', err);
        toast.error('Failed to load thalassemia alerts');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAlerts();
    const interval = setInterval(fetchAlerts, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'decreasing':
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      default:
        return <Activity className="w-4 h-4 text-blue-600" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
      case 'Urgency':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'medium':
      case 'Moderate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-green-100 text-green-800 border-green-300';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
      case 'Urgency':
        return <AlertTriangle className="w-4 h-4" />;
      case 'medium':
      case 'Moderate':
        return <Clock className="w-4 h-4" />;
      default:
        return <CheckCircle className="w-4 h-4" />;
    }
  };

  // Prepare data for bar chart
  const chartData = alerts.reduce((acc, alert) => {
    const type = alert.thalassemiaType;
    const existing = acc.find((item) => item.name === type);
    if (existing) {
      existing.count += 1;
    } else {
      acc.push({ name: type, count: 1 });
    }
    return acc;
  }, [] as { name: string; count: number }[]);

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
              <button onClick={logout} className="p-2 text-gray-400 hover:text-gray-600">
                <LogOut className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard 📊</h2>
          <p className="text-gray-600">AI-driven insights and real-time blood management analytics</p>
        </motion.div>

        {/* Real-time Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Donors</p>
                <p className="text-2xl font-bold text-gray-900">{realTimeStats.totalDonors.toLocaleString()}</p>
                <p className="text-sm text-green-600">+12% this month</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
                <Users className="w-6 h-6" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Donations</p>
                <p className="text-2xl font-bold text-gray-900">{realTimeStats.totalDonations.toLocaleString()}</p>
                <p className="text-sm text-green-600">+8% this month</p>
              </div>
              <div className="p-3 rounded-lg bg-red-100 text-red-600">
                <Heart className="w-6 h-6" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Emergency Requests</p>
                <p className="text-2xl font-bold text-gray-900">{realTimeStats.emergencyRequests}</p>
                <p className="text-sm text-orange-600">Active now</p>
              </div>
              <div className="p-3 rounded-lg bg-orange-100 text-orange-600">
                <AlertTriangle className="w-6 h-6" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Response Time</p>
                <p className="text-2xl font-bold text-gray-900">{realTimeStats.averageResponseTime}</p>
                <p className="text-sm text-green-600">-15% improvement</p>
              </div>
              <div className="p-3 rounded-lg bg-green-100 text-green-600">
                <Zap className="w-6 h-6" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-8">
          {[
            { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
            { id: 'predictions', label: 'AI Predictions', icon: <Target className="w-4 h-4" /> },
            { id: 'geographic', label: 'Geographic', icon: <Map className="w-4 h-4" /> },
            { id: 'seasonal', label: 'Seasonal', icon: <Calendar className="w-4 h-4" /> },
            { id: 'thalassemia', label: 'Thalassemia Alerts', icon: <Droplets className="w-4 h-4" /> },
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
        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            {/* Key Metrics */}
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Donor Engagement</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Users className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Active Donors</p>
                        <p className="text-sm text-gray-600">{realTimeStats.activeDonors} out of {realTimeStats.totalDonors}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-blue-600">71%</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Retention Rate</p>
                        <p className="text-sm text-gray-600">Donors who return</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600">78%</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Star className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Satisfaction Score</p>
                        <p className="text-sm text-gray-600">Based on feedback</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-purple-600">4.6/5</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Blood Shortage Alert</h3>
                <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg">
                  <div className="flex items-center space-x-3 mb-4">
                    <AlertTriangle className="w-8 h-8 text-red-600" />
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">Critical Shortage</h4>
                      <p className="text-sm text-gray-600">{realTimeStats.bloodShortage} units needed</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">A+ Blood Type</span>
                      <span className="text-sm font-semibold text-red-600">-15 units</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">O+ Blood Type</span>
                      <span className="text-sm font-semibold text-red-600">-8 units</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">B+ Blood Type</span>
                      <span className="text-sm font-semibold text-red-600">-12 units</span>
                    </div>
                  </div>
                  <button className="w-full mt-4 btn-primary">Send Emergency Alert</button>
                </div>
              </div>
            </div>

            {/* Alpha Thalassemia Prenatal Transfusion Cases */}
            <PrenatalTransfusionDashboard cases={prenatalCases} />

            {/* Recent Activity */}
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {[
                  { type: 'donation', message: 'Sarah Johnson donated A+ blood', time: '2 minutes ago', icon: <Heart className="w-4 h-4 text-green-600" /> },
                  { type: 'emergency', message: 'Emergency request for O- blood', time: '15 minutes ago', icon: <AlertTriangle className="w-4 h-4 text-red-600" /> },
                  { type: 'donation', message: 'Michael Chen donated B+ blood', time: '1 hour ago', icon: <Heart className="w-4 h-4 text-green-600" /> },
                  { type: 'achievement', message: 'Emily Rodriguez earned "Lifesaver" badge', time: '2 hours ago', icon: <Award className="w-4 h-4 text-blue-600" /> },
                  { type: 'donation', message: 'David Kim donated O+ blood', time: '3 hours ago', icon: <Heart className="w-4 h-4 text-green-600" /> },
                ].map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    {activity.icon}
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'predictions' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">AI Blood Demand Predictions</h3>
              <div className="space-y-4">
                {bloodDemandPredictions.map((prediction, index) => (
                  <motion.div
                    key={prediction.bloodType}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 rounded-lg border-2 border-gray-200 hover:border-gray-300 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                          <span className="text-lg font-bold text-red-600">{prediction.bloodType}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{prediction.bloodType} Blood Type</h4>
                          <p className="text-sm text-gray-600">
                            Current: {prediction.currentDemand} units | Predicted: {prediction.predictedDemand} units
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-1">
                          {getTrendIcon(prediction.trend)}
                          <span className="text-sm font-medium text-gray-600">
                            {prediction.trend.charAt(0).toUpperCase() + prediction.trend.slice(1)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">Confidence: {(prediction.confidence * 100).toFixed(0)}%</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'geographic' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Geographic Blood Analysis</h3>
              <div className="space-y-4">
                {geographicAnalysis.map((region, index) => (
                  <motion.div
                    key={region.region}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-lg border-2 transition-all ${getPriorityColor(region.priority)}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          {getPriorityIcon(region.priority)}
                          <span className="text-2xl">🏥</span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{region.region}</h4>
                          <p className="text-sm text-gray-600">{region.emergencyRequests} emergency requests</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-600">Shortage:</span>
                            <span className="text-sm font-semibold text-red-600">-{region.bloodShortage} units</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-600">Donors:</span>
                            <span className="text-sm font-semibold text-green-600">{region.donorAvailability}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'seasonal' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Seasonal Donation Patterns</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Month</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Donations</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Demand</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Shortage</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {seasonalPatterns.map((pattern, index) => (
                      <motion.tr
                        key={pattern.month}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-gray-100"
                      >
                        <td className="py-3 px-4 font-medium">{pattern.month}</td>
                        <td className="py-3 px-4">{pattern.donations}</td>
                        <td className="py-3 px-4">{pattern.demand}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-1 text-xs font-medium rounded-full ${
                              pattern.shortage > 25 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                            }`}
                          >
                            {pattern.shortage}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          {pattern.shortage > 25 ? (
                            <span className="flex items-center space-x-1 text-red-600">
                              <AlertTriangle className="w-4 h-4" />
                              <span className="text-sm">Critical</span>
                            </span>
                          ) : (
                            <span className="flex items-center space-x-1 text-green-600">
                              <CheckCircle className="w-4 h-4" />
                              <span className="text-sm">Good</span>
                            </span>
                          )}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'thalassemia' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Thalassemia Alerts</h3>
              {isLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading alerts...</p>
                </div>
              ) : alerts.length === 0 ? (
                <div className="text-center py-8 text-gray-600">No thalassemia alerts at the moment</div>
              ) : (
                <div className="space-y-4">
                  {/* Bar Chart */}
                  <div className="h-64 mb-8">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Thalassemia Type Distribution</h4>
                    {chartData.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="count" fill="#4B0082" />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div>No thalassemia alerts data available for chart</div>
                    )}
                  </div>

                  {/* Alerts List */}
                  <div className="space-y-4">
                    {alerts.map((alert, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`p-4 rounded-lg border-2 ${getPriorityColor(alert.alertLevel)}`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                              {getPriorityIcon(alert.alertLevel)}
                              <span className="text-lg font-semibold">{alert.name}</span>
                            </div>
                            <div>
                              <p className="text-sm font-medium">{alert.thalassemiaType}</p>
                              <p className="text-sm text-gray-600">Hemoglobin: {alert.hemoglobinLevel} g/dL</p>
                              <p className="text-sm text-gray-600">
                                Last Transfusion: {format(new Date(alert.lastTransfusionDate), 'MMM dd, yyyy')}
                              </p>
                              <p className="text-sm text-gray-600">Location: {alert.location.address}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span
                              className={`px-3 py-1 text-xs font-medium rounded-full ${getPriorityColor(alert.alertLevel)}`}
                            >
                              {alert.alertLevel}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AnalyticsDashboard;