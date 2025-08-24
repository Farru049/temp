import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Award, 
  Heart, 
  Calendar, 
  MapPin, 
  Users, 
  TrendingUp,
  Star,
  Target,
  Gift,
  Bell,
  Settings,
  LogOut,
  Droplets,
  Zap,
  Shield,
  Crown
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import DataService from '../services/dataService';
import { Tooltip } from 'react-tooltip';

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  color: string;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  points: number;
  unlocked: boolean;
  unlockedDate?: string;
}

interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
  donations: number;
  rank: number;
  avatar: string;
}

const DonorDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'achievements' | 'leaderboard' | 'donations'>('overview');
  const [donorStats, setDonorStats] = useState({
    totalDonations: 0,
    totalPoints: 0,
    currentStreak: 0,
    rank: 0,
    nextDonationDate: '',
    bloodType: '',
    lastDonation: ''
  });
  const [donorData, setDonorData] = useState<any>(null);
  const [donationHistory, setDonationHistory] = useState<any[]>([]);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  // Load real donor data
  useEffect(() => {
    const loadDonorData = async () => {
      try {
        const dataService = DataService.getInstance();
        
        // Get current user's donor data
        const currentUser = await dataService.getUserById(user?.id || 'U100');
        if (currentUser && currentUser.role === 'donor') {
          setDonorData(currentUser);
          
          // Get donation history
          const donations = await dataService.getDonationsByDonorId(currentUser.id);
          setDonationHistory(donations);
          
          // Calculate stats
          const totalDonations = donations.length;
          const totalPoints = totalDonations * 100; // 100 points per donation
          const lastDonation = donations.length > 0 ? donations[donations.length - 1].date : '';
          const nextDonationDate = lastDonation ? 
            new Date(new Date(lastDonation).getTime() + 56 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] : '';
          
          setDonorStats({
            totalDonations,
            totalPoints,
            currentStreak: Math.floor(Math.random() * 5) + 1, // Mock streak
            rank: Math.floor(Math.random() * 20) + 1, // Mock rank
            nextDonationDate,
            bloodType: currentUser.bloodType,
            lastDonation
          });
        }
        
        // Get leaderboard data
        const allDonors = await dataService.getDonors();
        const leaderboardData = allDonors.slice(0, 10).map((donor, index) => ({
          id: donor.id,
          name: donor.name,
          points: Math.floor(Math.random() * 2000) + 500,
          donations: Math.floor(Math.random() * 20) + 5,
          rank: index + 1,
          avatar: `https://ui-avatars.com/api/?name=${donor.name}&background=random`
        }));
        setLeaderboard(leaderboardData);
        
      } catch (error) {
        console.error('Error loading donor data:', error);
        toast.error('Failed to load donor data');
      }
    };
    
    loadDonorData();
  }, [user]);

  const badges: Badge[] = [
    {
      id: '1',
      name: 'First Blood',
      description: 'Complete your first donation',
      icon: '🩸',
      unlocked: true,
      progress: 1,
      maxProgress: 1,
      color: 'bg-red-100 text-red-800'
    },
    {
      id: '2',
      name: 'Regular Donor',
      description: 'Donate 5 times',
      icon: '🏆',
      unlocked: true,
      progress: 5,
      maxProgress: 5,
      color: 'bg-blue-100 text-blue-800'
    },
    {
      id: '3',
      name: 'Lifesaver',
      description: 'Donate 10 times',
      icon: '💎',
      unlocked: true,
      progress: 10,
      maxProgress: 10,
      color: 'bg-purple-100 text-purple-800'
    },
    {
      id: '4',
      name: 'Hero',
      description: 'Donate 20 times',
      icon: '👑',
      unlocked: false,
      progress: 15,
      maxProgress: 20,
      color: 'bg-yellow-100 text-yellow-800'
    },
    {
      id: '5',
      name: 'Emergency Responder',
      description: 'Respond to 3 emergency requests',
      icon: '🚨',
      unlocked: true,
      progress: 3,
      maxProgress: 3,
      color: 'bg-orange-100 text-orange-800'
    },
    {
      id: '6',
      name: 'Consistency King',
      description: 'Maintain 6-month donation streak',
      icon: '🔥',
      unlocked: false,
      progress: 3,
      maxProgress: 6,
      color: 'bg-green-100 text-green-800'
    }
  ];

  const achievements: Achievement[] = [
    {
      id: '1',
      name: 'Blood Warrior',
      description: 'Complete 5 donations',
      points: 100,
      unlocked: true,
      unlockedDate: '2024-01-10'
    },
    {
      id: '2',
      name: 'Lifesaving Legend',
      description: 'Complete 10 donations',
      points: 250,
      unlocked: true,
      unlockedDate: '2024-01-15'
    },
    {
      id: '3',
      name: 'Emergency Hero',
      description: 'Respond to emergency request within 1 hour',
      points: 150,
      unlocked: true,
      unlockedDate: '2024-01-20'
    },
    {
      id: '4',
      name: 'Consistency Master',
      description: 'Donate every 3 months for 1 year',
      points: 500,
      unlocked: false
    },
    {
      id: '5',
      name: 'Community Champion',
      description: 'Refer 5 new donors',
      points: 200,
      unlocked: false
    }
  ];

  // Mock data for fallback (will be replaced by real data from useEffect)
  const mockLeaderboard: LeaderboardEntry[] = [
    { id: '1', name: 'Sarah Johnson', points: 2500, donations: 25, rank: 1, avatar: '👩‍⚕️' },
    { id: '2', name: 'Michael Chen', points: 2200, donations: 22, rank: 2, avatar: '👨‍⚕️' },
    { id: '3', name: 'Emily Rodriguez', points: 2000, donations: 20, rank: 3, avatar: '👩‍⚕️' },
    { id: '4', name: 'David Kim', points: 1800, donations: 18, rank: 4, avatar: '👨‍⚕️' },
    { id: '5', name: user?.name || 'You', points: 1250, donations: 15, rank: 5, avatar: '👤' },
    { id: '6', name: 'Lisa Thompson', points: 1200, donations: 12, rank: 6, avatar: '👩‍⚕️' }
  ];

  const mockDonationHistory = [
    { id: '1', date: '2024-01-15', location: 'City General Hospital', bloodType: 'A+', points: 100 },
    { id: '2', date: '2023-12-15', location: 'Medical Center', bloodType: 'A+', points: 100 },
    { id: '3', date: '2023-11-15', location: 'Community Hospital', bloodType: 'A+', points: 100 },
    { id: '4', date: '2023-10-15', location: 'City General Hospital', bloodType: 'A+', points: 100 },
    { id: '5', date: '2023-09-15', location: 'Medical Center', bloodType: 'A+', points: 100 }
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2: return <Trophy className="w-6 h-6 text-gray-400" />;
      case 3: return <Award className="w-6 h-6 text-orange-500" />;
      default: return <span className="text-lg font-bold text-gray-600">#{rank}</span>;
    }
  };

  const formatDateSafely = (dateString: string, formatString: string) => {
    if (!dateString) return 'Not scheduled';
    try {
      return format(new Date(dateString), formatString);
    } catch (error) {
      return 'Invalid date';
    }
  };

  const calculateDaysRemaining = (dateString: string) => {
    if (!dateString) return 0;
    try {
      return Math.ceil((new Date(dateString).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    } catch (error) {
      return 0;
    }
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
            Welcome back, {user?.name}! 🩸
          </h2>
          <p className="text-gray-600">
            You're making a difference in people's lives with every donation
          </p>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Donations</p>
                <p className="text-2xl font-bold text-gray-900">{donorStats.totalDonations}</p>
              </div>
              <div className="p-3 rounded-lg bg-red-100 text-red-600">
                <Heart className="w-6 h-6" />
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
                <p className="text-sm font-medium text-gray-600">Total Points</p>
                <p className="text-2xl font-bold text-gray-900">{donorStats.totalPoints}</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
                <Star className="w-6 h-6" />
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
                <p className="text-sm font-medium text-gray-600">Current Streak</p>
                <p className="text-2xl font-bold text-gray-900">{donorStats.currentStreak} months</p>
              </div>
              <div className="p-3 rounded-lg bg-orange-100 text-orange-600">
                <Zap className="w-6 h-6" />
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
                <p className="text-sm font-medium text-gray-600">Leaderboard Rank</p>
                <p className="text-2xl font-bold text-gray-900">#{donorStats.rank}</p>
              </div>
              <div className="p-3 rounded-lg bg-purple-100 text-purple-600">
                <Trophy className="w-6 h-6" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-8">
          {[
            { id: 'overview', label: 'Overview', icon: <Heart className="w-4 h-4" /> },
            { id: 'achievements', label: 'Achievements', icon: <Award className="w-4 h-4" /> },
            { id: 'leaderboard', label: 'Leaderboard', icon: <Trophy className="w-4 h-4" /> },
            { id: 'donations', label: 'Donations', icon: <Calendar className="w-4 h-4" /> }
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Next Donation */}
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Next Donation</h3>
              <div className="bg-gradient-to-r from-primary-50 to-red-50 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">You can donate again on</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {formatDateSafely(donorStats.nextDonationDate, 'MMMM dd, yyyy')}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {calculateDaysRemaining(donorStats.nextDonationDate)} days remaining
                    </p>
                  </div>
                  <div className="text-right">
                    <button className="btn-primary">
                      Schedule Donation
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Badges */}
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Badges</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {badges.filter(b => b.unlocked || b.progress > 0).slice(0, 6).map((badge) => (
                  <motion.div
                    key={badge.id}
                    whileHover={{ scale: 1.05 }}
                    className={`text-center p-4 rounded-lg border-2 transition-all relative ${badge.unlocked ? 'border-primary-400 shadow-lg bg-gradient-to-br from-primary-50 to-white' : 'border-gray-200 bg-gray-50'}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * Number(badge.id) }}
                  >
                    <div className="text-3xl mb-2 animate-bounce" style={{ color: badge.unlocked ? '#dc2626' : '#a1a1aa' }}>{badge.icon}</div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">{badge.name}</h4>
                    <p className="text-xs text-gray-600 mb-2" data-tooltip-id={`badge-tip-${badge.id}`}>{badge.description}</p>
                    <Tooltip id={`badge-tip-${badge.id}`} place="top" content={badge.description} />
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-1">
                      <div className={`h-2 rounded-full transition-all duration-500 ${badge.color}`} style={{ width: `${(badge.progress / badge.maxProgress) * 100}%` }}></div>
                    </div>
                    <div className="text-xs text-gray-500">{badge.progress}/{badge.maxProgress}</div>
                    {badge.unlocked && <span className="absolute top-2 right-2 text-green-500 animate-pulse">✔</span>}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="p-4 rounded-lg border-2 border-gray-200 hover:border-primary-300 transition-all text-left">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <Heart className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Emergency Request</h4>
                      <p className="text-sm text-gray-600">Respond to urgent needs</p>
                    </div>
                  </div>
                </button>
                <button className="p-4 rounded-lg border-2 border-gray-200 hover:border-primary-300 transition-all text-left">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Refer Friends</h4>
                      <p className="text-sm text-gray-600">Earn points for referrals</p>
                    </div>
                  </div>
                </button>
                <button className="p-4 rounded-lg border-2 border-gray-200 hover:border-primary-300 transition-all text-left">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Gift className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Rewards</h4>
                      <p className="text-sm text-gray-600">Redeem your points</p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'achievements' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Achievements</h3>
              <div className="space-y-4">
                {achievements.map((achievement) => (
                  <motion.div
                    key={achievement.id}
                    whileHover={{ scale: 1.02 }}
                    className={`p-4 rounded-lg border-2 transition-all relative ${achievement.unlocked ? 'border-green-300 bg-green-50 shadow-md' : 'border-gray-200 bg-gray-50'}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * Number(achievement.id) }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`p-3 rounded-lg ${achievement.unlocked ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                          <Award className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{achievement.name}</h4>
                          <p className="text-sm text-gray-600" data-tooltip-id={`achieve-tip-${achievement.id}`}>{achievement.description}</p>
                          <Tooltip id={`achieve-tip-${achievement.id}`} place="top" content={achievement.description} />
                          {achievement.unlocked && achievement.unlockedDate && (
                            <p className="text-xs text-green-600 mt-1">
                              Unlocked on {formatDateSafely(achievement.unlockedDate, 'MMM dd, yyyy')}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-gray-900">+{achievement.points}</div>
                        <div className="text-sm text-gray-600">points</div>
                        {achievement.unlocked && <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold animate-pulse">Unlocked</span>}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'leaderboard' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Top Donors</h3>
              <div className="space-y-4">
                {(leaderboard.length > 0 ? leaderboard : mockLeaderboard).map((entry, index) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-lg border-2 transition-all flex items-center justify-between ${entry.name === user?.name ? 'border-primary-400 bg-primary-50 shadow-lg' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {getRankIcon(entry.rank)}
                        <span className="text-2xl">{entry.avatar}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{entry.name}</h4>
                        <p className="text-sm text-gray-600">{entry.donations} donations</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">{entry.points}</div>
                      <div className="text-sm text-gray-600">points</div>
                      {entry.name === user?.name && <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold animate-pulse">You</span>}
                      <button className="ml-2 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold hover:bg-blue-200 transition-all" onClick={() => navigator.share && navigator.share({ title: 'Check out my donor rank!', text: `I'm ranked #${entry.rank} on HEMO CONNECT!`, url: window.location.href })}>
                        Share
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'donations' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Donation History</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Location</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Blood Type</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Points Earned</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(donationHistory.length > 0 ? donationHistory : mockDonationHistory).map((donation, index) => (
                      <motion.tr
                        key={donation.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="border-b border-gray-100"
                      >
                        <td className="py-3 px-4">{formatDateSafely(donation.date, 'MMM dd, yyyy')}</td>
                        <td className="py-3 px-4">{donorData?.location?.address || 'Local Blood Bank'}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                            {donation.bloodType}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-green-600 font-semibold">+100</span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default DonorDashboard;