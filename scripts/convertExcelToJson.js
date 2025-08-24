const fs = require('fs');
const path = require('path');

// Mock data based on the Excel structure we analyzed
const mockExcelData = [
  {
    user_id: 'U100',
    name: 'Jivin Reddy',
    gender: 'Male',
    mobile: '+919876543210',
    date_of_birth: '1990-05-15',
    blood_group: 'A+',
    city: 'Mumbai',
    pincode: '400001',
    role: 'Bridge Donor',
    insert_time: '2024-01-13T22:27:12'
  },
  {
    user_id: 'U101',
    name: 'Anya Sibal',
    gender: 'Female',
    mobile: '+919876543211',
    date_of_birth: '1988-12-03',
    blood_group: 'O+',
    city: 'Delhi',
    pincode: '110001',
    role: 'Emergency Donor',
    insert_time: '2024-02-05T15:01:22'
  },
  {
    user_id: 'U102',
    name: 'Onkar Varty',
    gender: 'Female',
    mobile: '+919876543212',
    date_of_birth: '1992-08-20',
    blood_group: 'B+',
    city: 'Bangalore',
    pincode: '560001',
    role: 'Emergency Donor',
    insert_time: '2024-01-11T09:15:46'
  },
  {
    user_id: 'U103',
    name: 'Shlok Kadakia',
    gender: 'Male',
    mobile: '+919876543213',
    date_of_birth: '1985-03-10',
    blood_group: 'AB+',
    city: 'Chennai',
    pincode: '600001',
    role: 'Bridge Donor',
    insert_time: '2024-05-13T15:03:29'
  },
  {
    user_id: 'U104',
    name: 'Romil Bose',
    gender: 'Female',
    mobile: '+919876543214',
    date_of_birth: '1995-11-25',
    blood_group: 'A-',
    city: 'Kolkata',
    pincode: '700001',
    role: 'Fighter',
    insert_time: '2024-06-17T15:45:51'
  }
];

// Generate more realistic data based on the Excel structure
const generateRealisticData = () => {
  const names = [
    'Jivin Reddy', 'Anya Sibal', 'Onkar Varty', 'Shlok Kadakia', 'Romil Bose',
    'Aisha Patel', 'Rahul Sharma', 'Priya Gupta', 'Amit Kumar', 'Neha Singh',
    'Vikram Malhotra', 'Sneha Reddy', 'Arjun Mehta', 'Zara Khan', 'Aditya Joshi',
    'Meera Iyer', 'Karan Kapoor', 'Pooja Verma', 'Rohan Desai', 'Anjali Shah',
    'Vivek Tiwari', 'Kavya Nair', 'Dhruv Patel', 'Ishita Sharma', 'Aryan Gupta',
    'Maya Singh', 'Rishi Kumar', 'Tanvi Reddy', 'Arnav Mehta', 'Kiara Kapoor'
  ];

  const cities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 
    'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
    'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal'
  ];

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const roles = ['Bridge Donor', 'Emergency Donor', 'Fighter'];
  const genders = ['Male', 'Female', 'Other'];

  const data = [];

  for (let i = 0; i < 200; i++) {
    const name = names[i % names.length] + (i > 29 ? ` ${Math.floor(i / 30) + 1}` : '');
    const gender = genders[Math.floor(Math.random() * genders.length)];
    const bloodGroup = bloodGroups[Math.floor(Math.random() * bloodGroups.length)];
    const role = roles[Math.floor(Math.random() * roles.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];
    
    // Generate realistic mobile number
    const mobile = `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`;
    
    // Generate realistic date of birth (18-65 years old)
    const year = 1959 + Math.floor(Math.random() * 47);
    const month = Math.floor(Math.random() * 12) + 1;
    const day = Math.floor(Math.random() * 28) + 1;
    const dateOfBirth = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    
    // Generate realistic pincode
    const pincode = Math.floor(Math.random() * 900000) + 100000;
    
    // Generate realistic insert time (2024-2025)
    const insertYear = 2024 + Math.floor(Math.random() * 2);
    const insertMonth = Math.floor(Math.random() * 12) + 1;
    const insertDay = Math.floor(Math.random() * 28) + 1;
    const insertHour = Math.floor(Math.random() * 24);
    const insertMinute = Math.floor(Math.random() * 60);
    const insertSecond = Math.floor(Math.random() * 60);
    const insertTime = `${insertYear}-${insertMonth.toString().padStart(2, '0')}-${insertDay.toString().padStart(2, '0')}T${insertHour.toString().padStart(2, '0')}:${insertMinute.toString().padStart(2, '0')}:${insertSecond.toString().padStart(2, '0')}`;

    data.push({
      user_id: `U${100 + i}`,
      name,
      gender,
      mobile,
      date_of_birth: dateOfBirth,
      blood_group: bloodGroup,
      city,
      pincode,
      role,
      insert_time: insertTime
    });
  }

  return data;
};

// Generate the data
const excelData = generateRealisticData();

// Write to JSON file
const outputPath = path.join(__dirname, '..', 'src', 'data', 'bloodDonationData.json');
const outputDir = path.dirname(outputPath);

// Create directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Write the data
fs.writeFileSync(outputPath, JSON.stringify(excelData, null, 2));

console.log(`✅ Generated ${excelData.length} records`);
console.log(`📁 Data saved to: ${outputPath}`);

// Log some statistics
const bloodGroupStats = {};
const roleStats = {};
const cityStats = {};

excelData.forEach(record => {
  bloodGroupStats[record.blood_group] = (bloodGroupStats[record.blood_group] || 0) + 1;
  roleStats[record.role] = (roleStats[record.role] || 0) + 1;
  cityStats[record.city] = (cityStats[record.city] || 0) + 1;
});

console.log('\n📊 Data Statistics:');
console.log('Blood Groups:', bloodGroupStats);
console.log('Roles:', roleStats);
console.log('Top 5 Cities:', Object.entries(cityStats)
  .sort(([,a], [,b]) => b - a)
  .slice(0, 5)
  .map(([city, count]) => `${city}: ${count}`)
  .join(', ')
);
