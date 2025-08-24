import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthContextType as AuthContextTypeBase } from '../types';
import toast from 'react-hot-toast';

export interface AuthContextType extends Omit<AuthContextTypeBase, 'login' | 'register'> {
  login: (email: string, password: string) => Promise<User>;
  register: (userData: Partial<User>) => Promise<User>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user data on app load
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user database with email/password combinations
      const mockUsers: { [email: string]: { password: string; user: User } } = {
        'patient@test.com': {
          password: 'password123',
          user: {
            id: '1',
            name: 'John Patient',
            email: 'patient@test.com',
            phone: '+1234567890',
            bloodType: 'A+',
            role: 'patient',
            location: {
              latitude: 40.7128,
              longitude: -74.0060,
              address: 'New York, NY'
            },
            isAuthenticated: true
          }
        },
        'donor@test.com': {
          password: 'password123',
          user: {
            id: '2',
            name: 'Jane Donor',
            email: 'donor@test.com',
            phone: '+1234567890',
            bloodType: 'O+',
            role: 'donor',
            location: {
              latitude: 40.7128,
              longitude: -74.0060,
              address: 'New York, NY'
            },
            isAuthenticated: true
          }
        },
        'hospital@test.com': {
          password: 'password123',
          user: {
            id: '3',
            name: 'City Hospital',
            email: 'hospital@test.com',
            phone: '+1234567890',
            role: 'hospital',
            location: {
              latitude: 40.7128,
              longitude: -74.0060,
              address: 'New York, NY'
            },
            isAuthenticated: true
          } as User
        }
      };

      // Check if user exists and password matches
      const userData = mockUsers[email];
      if (!userData || userData.password !== password) {
        throw new Error('Invalid email or password');
      }

      const authenticatedUser = userData.user;
      setUser(authenticatedUser);
      localStorage.setItem('user', JSON.stringify(authenticatedUser));
      return authenticatedUser;
    } catch (error) {
      toast.error('Login failed. Please try again.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
  };

  const register = async (userData: Partial<User>) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser: User = {
        id: Date.now().toString(),
        name: userData.name || '',
        email: userData.email || '',
        phone: userData.phone || '',
        bloodType: userData.bloodType || 'A+',
        role: userData.role || 'patient',
        location: userData.location || {
          latitude: 0,
          longitude: 0,
          address: ''
        },
        isAuthenticated: true,
        ...userData
      };

      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      toast.success('Registration successful!');
      return newUser;
    } catch (error) {
      toast.error('Registration failed. Please try again.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    register,
    isLoading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};