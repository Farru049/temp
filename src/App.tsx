import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LandingPage from './components/LandingPage';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import Dashboard from './components/Dashboard';
import DonorDashboard from './components/DonorDashboard';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import EmergencyRequest from './components/EmergencyRequest';

// Helper to get the correct dashboard path
const getDashboardPath = (user: any | null): string => {
  if (!user) return '/login';
  if (user.role === 'donor') return '/donor-dashboard';
  if (user.role === 'hospital') return '/analytics';
  return '/dashboard';
};

// Protected Route Component with Role-Based Access Control
const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRoles: string[] }> = ({ children, allowedRoles }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-medical-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect to the correct dashboard if the user's role is not allowed for this route
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={getDashboardPath(user)} replace />;
  }

  return <>{children}</>;
};

// App Routes Component
const AppRoutes: React.FC = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route 
        path="/" 
        element={user ? <Navigate to={getDashboardPath(user)} replace /> : <LandingPage />} 
      />
      <Route 
        path="/login" 
        element={user ? <Navigate to={getDashboardPath(user)} replace /> : <LoginForm />} 
      />
      <Route 
        path="/register" 
        element={user ? <Navigate to={getDashboardPath(user)} replace /> : <RegisterForm />} 
      />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute allowedRoles={['patient']}>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/donor-dashboard" 
        element={
          <ProtectedRoute allowedRoles={['donor']}>
            <DonorDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/analytics" 
        element={
          <ProtectedRoute allowedRoles={['hospital']}>
            <AnalyticsDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/emergency" 
        element={
          <ProtectedRoute allowedRoles={['patient', 'hospital']}>
            <EmergencyRequest />
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

// Main App Component
const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
};

export default App;