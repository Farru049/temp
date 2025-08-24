export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  bloodType: string;
  role: 'patient' | 'donor' | 'hospital' | 'admin';
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  isAuthenticated: boolean;
  hospitalId?: string;
}

export interface Patient extends User {
  role: 'patient';
  thalassemiaType: 'alpha' | 'beta' | 'delta' | 'gamma';
  lastTransfusionDate: string;
  nextTransfusionDate: string;
  urgencyLevel: 'urgent' | 'have-time' | 'normal';
  hemoglobinLevel: number;
  transfusionHistory: TransfusionRecord[];
}

export interface Donor extends User {
  role: 'donor';
  lastDonationDate: string;
  isAvailable: boolean;
  donationHistory: DonationRecord[];
}

export interface Hospital extends User {
  role: 'hospital';
  hospitalName: string;
  capacity: number;
  availableBlood: BloodInventory[];
  patients: string[];
}

export interface TransfusionRecord {
  id: string;
  date: string;
  bloodType: string;
  units: number;
  hospitalId: string;
  status: 'completed' | 'scheduled' | 'cancelled';
}

export interface DonationRecord {
  id: string;
  date: string;
  bloodType: string;
  units: number;
  recipientId?: string;
  status: 'completed' | 'scheduled' | 'cancelled';
}

export interface BloodInventory {
  bloodType: string;
  units: number;
  lastUpdated: string;
}

export interface MLPrediction {
  nextTransfusionDate: string;
  confidence: number;
  urgencyLevel: 'urgent' | 'have-time' | 'normal';
  factors: string[];
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  timestamp: string;
  isRead: boolean;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (userData: Partial<User>) => Promise<void>;
  isLoading: boolean;
}
