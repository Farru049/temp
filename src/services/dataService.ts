import { User, Donor, Patient, Hospital, DonationRecord, TransfusionRecord } from '../types';

// Types for the Excel data
export interface ExcelUserData {
  user_id: string;
  name: string;
  gender: string;
  mobile: string;
  date_of_birth: string;
  blood_group: string;
  city: string;
  pincode: number;
  role: string;
  insert_time: string;
}

// Convert Excel data to application types
export const convertExcelDataToUsers = (excelData: ExcelUserData[]): User[] => {
  return excelData.map((row, index) => {
    const baseUser: User = {
      id: row.user_id,
      name: row.name,
      email: `${row.name.toLowerCase().replace(/\s+/g, '.')}@hemoconnect.com`, // Generate email
      phone: row.mobile,
      bloodType: row.blood_group,
      role: mapRole(row.role),
      location: {
        latitude: generateRandomLatitude(),
        longitude: generateRandomLongitude(),
        address: `${row.city}, ${row.pincode}`
      },
      isAuthenticated: true
    };

    // Add role-specific data
    switch (baseUser.role) {
      case 'donor':
        return {
          ...baseUser,
          lastDonationDate: generateRandomDate(),
          isAvailable: Math.random() > 0.3 // 70% available
        } as Donor;
      
      case 'patient':
        return {
          ...baseUser,
          thalassemiaType: getRandomThalassemiaType(),
          lastTransfusionDate: generateRandomDate(),
          nextTransfusionDate: generateFutureDate(),
          urgencyLevel: getRandomUrgencyLevel(),
          hemoglobinLevel: Math.floor(Math.random() * 4) + 7 // 7-10 g/dL
        } as Patient;
      
      case 'hospital':
        return {
          ...baseUser,
          hospitalName: `${row.name} Medical Center`,
          capacity: Math.floor(Math.random() * 500) + 100,
          availableBlood: generateBloodInventory()
        } as Hospital;
      
      default:
        return baseUser;
    }
  });
};

// Helper functions
const mapRole = (excelRole: string): 'patient' | 'donor' | 'hospital' | 'admin' => {
  switch (excelRole) {
    case 'Bridge Donor':
    case 'Emergency Donor':
      return 'donor';
    case 'Fighter':
      return 'patient';
    default:
      return 'donor';
  }
};

const getRandomThalassemiaType = (): 'alpha' | 'beta' | 'delta' | 'gamma' => {
  const types = ['alpha', 'beta', 'delta', 'gamma'];
  return types[Math.floor(Math.random() * types.length)] as any;
};

const getRandomUrgencyLevel = (): 'urgent' | 'have-time' | 'normal' => {
  const levels = ['urgent', 'have-time', 'normal'];
  return levels[Math.floor(Math.random() * levels.length)] as any;
};

const generateRandomDate = (): string => {
  const start = new Date(2023, 0, 1);
  const end = new Date();
  const randomDate = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return randomDate.toISOString().split('T')[0];
};

const generateFutureDate = (): string => {
  const start = new Date();
  const end = new Date(2025, 11, 31);
  const randomDate = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return randomDate.toISOString().split('T')[0];
};

const generateRandomLatitude = (): number => {
  return 8.0 + Math.random() * 37.0; // India latitude range
};

const generateRandomLongitude = (): number => {
  return 68.0 + Math.random() * 97.0; // India longitude range
};

const generateBloodInventory = () => {
  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  return bloodTypes.map(type => ({
    bloodType: type,
    units: Math.floor(Math.random() * 50) + 10
  }));
};

// Mock data service with real data integration
export class DataService {
  private static instance: DataService;
  private users: User[] = [];
  private donations: DonationRecord[] = [];
  private transfusions: TransfusionRecord[] = [];

  private constructor() {
    this.initializeData();
  }

  static getInstance(): DataService {
    if (!DataService.instance) {
      DataService.instance = new DataService();
    }
    return DataService.instance;
  }

  private async initializeData() {
    try {
      // Load real data from JSON file
      const excelData: ExcelUserData[] = await this.loadExcelData();
      this.users = convertExcelDataToUsers(excelData);
      this.generateDonationHistory();
      this.generateTransfusionHistory();
    } catch (error) {
      console.error('Error initializing data:', error);
      // Fallback to mock data if JSON loading fails
      const mockExcelData: ExcelUserData[] = this.generateMockExcelData();
      this.users = convertExcelDataToUsers(mockExcelData);
      this.generateDonationHistory();
      this.generateTransfusionHistory();
    }
  }

  private async loadExcelData(): Promise<ExcelUserData[]> {
    try {
      // Try to load from the generated JSON file
      const response = await fetch('/data/hackathonData.json');
      if (!response.ok) {
        throw new Error('Failed to load JSON data');
      }
      return await response.json();
    } catch (error) {
      console.warn('Could not load JSON data, using mock data:', error);
      return this.generateMockExcelData();
    }
  }

  private generateMockExcelData(): ExcelUserData[] {
    const names = [
      'Jivin Reddy', 'Anya Sibal', 'Onkar Varty', 'Shlok Kadakia', 'Romil Bose',
      'Aisha Patel', 'Rahul Sharma', 'Priya Gupta', 'Amit Kumar', 'Neha Singh',
      'Vikram Malhotra', 'Sneha Reddy', 'Arjun Mehta', 'Zara Khan', 'Aditya Joshi'
    ];

    const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad'];
    const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    const roles = ['Bridge Donor', 'Emergency Donor', 'Fighter'];

    return Array.from({ length: 200 }, (_, i) => ({
      user_id: `U${100 + i}`,
      name: names[i % names.length] + (i > 14 ? ` ${Math.floor(i / 15) + 1}` : ''),
      gender: ['Male', 'Female', 'Other'][Math.floor(Math.random() * 3)],
      mobile: `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      date_of_birth: new Date(1980 + Math.floor(Math.random() * 40), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
      blood_group: bloodGroups[Math.floor(Math.random() * bloodGroups.length)],
      city: cities[Math.floor(Math.random() * cities.length)],
      pincode: Math.floor(Math.random() * 900000) + 100000,
      role: roles[Math.floor(Math.random() * roles.length)],
      insert_time: new Date(2024 + Math.floor(Math.random() * 2), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString()
    }));
  }

  private generateDonationHistory() {
    const donors = this.users.filter(user => user.role === 'donor') as Donor[];
    
    donors.forEach(donor => {
      const numDonations = Math.floor(Math.random() * 10) + 1;
      
      for (let i = 0; i < numDonations; i++) {
                 const donation: DonationRecord = {
           id: `D${donor.id}${i}`,
           date: generateRandomDate(),
           bloodType: donor.bloodType,
           units: Math.floor(Math.random() * 2) + 1,
           recipientId: undefined,
           status: 'completed'
         };
        this.donations.push(donation);
      }
    });
  }

  private generateTransfusionHistory() {
    const patients = this.users.filter(user => user.role === 'patient') as Patient[];
    const hospitals = this.users.filter(user => user.role === 'hospital') as Hospital[];
    
    patients.forEach(patient => {
      const numTransfusions = Math.floor(Math.random() * 8) + 2;
      
      for (let i = 0; i < numTransfusions; i++) {
                 const transfusion: TransfusionRecord = {
           id: `T${patient.id}${i}`,
           date: generateRandomDate(),
           bloodType: patient.bloodType,
           units: Math.floor(Math.random() * 3) + 1,
           hospitalId: hospitals[Math.floor(Math.random() * hospitals.length)]?.id || 'H001',
           status: 'completed'
         };
        this.transfusions.push(transfusion);
      }
    });
  }

  // Public methods
  async getUsers(): Promise<User[]> {
    return this.users;
  }

  async getDonors(): Promise<Donor[]> {
    return this.users.filter(user => user.role === 'donor') as Donor[];
  }

  async getPatients(): Promise<Patient[]> {
    return this.users.filter(user => user.role === 'patient') as Patient[];
  }

  async getHospitals(): Promise<Hospital[]> {
    return this.users.filter(user => user.role === 'hospital') as Hospital[];
  }

  async getDonations(): Promise<DonationRecord[]> {
    return this.donations;
  }

  async getTransfusions(): Promise<TransfusionRecord[]> {
    return this.transfusions;
  }

  async getUserById(id: string): Promise<User | null> {
    return this.users.find(user => user.id === id) || null;
  }

  async getDonationsByDonorId(donorId: string): Promise<DonationRecord[]> {
    return this.donations.filter(donation => donation.id.startsWith(`D${donorId}`));
  }

  async getTransfusionsByPatientId(patientId: string): Promise<TransfusionRecord[]> {
    return this.transfusions.filter(transfusion => transfusion.id.startsWith(`T${patientId}`));
  }

  async searchUsers(query: string): Promise<User[]> {
    const lowercaseQuery = query.toLowerCase();
    return this.users.filter(user => 
      user.name.toLowerCase().includes(lowercaseQuery) ||
      user.bloodType.toLowerCase().includes(lowercaseQuery) ||
      user.location.address.toLowerCase().includes(lowercaseQuery)
    );
  }

  async getUsersByBloodType(bloodType: string): Promise<User[]> {
    return this.users.filter(user => user.bloodType === bloodType);
  }

  async getAvailableDonors(): Promise<Donor[]> {
    return this.users.filter(user => 
      user.role === 'donor' && (user as Donor).isAvailable
    ) as Donor[];
  }
}

export default DataService;
