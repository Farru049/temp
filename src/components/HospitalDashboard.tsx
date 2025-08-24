import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

// ====================
// Type Definitions
// ====================
interface BloodInventory {
  bloodType: string;
  units: number;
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
  alertLevel: "Urgency" | "Moderate" | "Normal";
}

interface Stats {
  totalBloodUnits: number;
  lowStockCount: number;
  totalAlerts: number;
}

// ====================
// HospitalDashboard
// ====================
const HospitalDashboard: React.FC = () => {
  const [bloodInventory, setBloodInventory] = useState<BloodInventory[]>([]);
  const [alerts, setAlerts] = useState<DonorAlert[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalBloodUnits: 0,
    lowStockCount: 0,
    totalAlerts: 0,
  });

  // ====================
  // Fetch Mock Blood Inventory
  // ====================
  useEffect(() => {
    const mockInventory: BloodInventory[] = [
      { bloodType: "A+", units: 45 },
      { bloodType: "A-", units: 15 },
      { bloodType: "B+", units: 60 },
      { bloodType: "B-", units: 8 },
      { bloodType: "O+", units: 85 },
      { bloodType: "O-", units: 25 },
      { bloodType: "AB+", units: 20 },
      { bloodType: "AB-", units: 5 },
    ];
    setBloodInventory(mockInventory);

    // Calculate initial stats
    const totalUnits = mockInventory.reduce((acc, b) => acc + b.units, 0);
    const lowStock = mockInventory.filter((b) => b.units < 20).length;

    setStats((prev) => ({ ...prev, totalBloodUnits: totalUnits, lowStockCount: lowStock }));
  }, []);

  // ====================
  // Fetch Alerts from Backend
  // ====================
  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await fetch("http://localhost:8000/hospital-alerts");
        const data: DonorAlert[] = await res.json();
        setAlerts(data);

        // Update alert count in stats
        setStats((prev) => ({ ...prev, totalAlerts: data.length }));
      } catch (err) {
        console.error("Failed to fetch alerts:", err);
      }
    };

    fetchAlerts();
    const interval = setInterval(fetchAlerts, 5000); // Poll every 5 sec
    return () => clearInterval(interval);
  }, []);

  // ====================
  // Helper Functions
  // ====================
  const getStockStatusColor = (units: number) => {
    if (units < 10) return "bg-red-100 text-red-800";
    if (units < 20) return "bg-yellow-100 text-yellow-800";
    return "bg-green-100 text-green-800";
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Hospital Dashboard</h1>

      {/* ==================== */}
      {/* Blood Inventory */}
      {/* ==================== */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Blood Inventory</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {bloodInventory.map((item) => (
            <motion.div
              key={item.bloodType}
              className="p-4 border rounded shadow flex flex-col justify-between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="text-lg font-bold">{item.bloodType}</div>
              <div className="text-right">
                <div className="text-lg font-semibold">{item.units} units</div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStockStatusColor(item.units)}`}>
                  {item.units < 10 ? "Critical" : item.units < 20 ? "Low" : "Good"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ==================== */}
      {/* Stats */}
      {/* ==================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded shadow">
          <div className="text-gray-500">Total Blood Units</div>
          <div className="text-2xl font-bold">{stats.totalBloodUnits}</div>
        </div>
        <div className="p-4 border rounded shadow">
          <div className="text-gray-500">Low Stock Types</div>
          <div className="text-2xl font-bold">{stats.lowStockCount}</div>
        </div>
        <div className="p-4 border rounded shadow">
          <div className="text-gray-500">Critical Alerts</div>
          <div className="text-2xl font-bold">{stats.totalAlerts}</div>
        </div>
      </div>

      {/* ==================== */}
      {/* Critical Alerts */}
      {/* ==================== */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Critical Alerts</h2>
        {alerts.length === 0 ? (
          <div>No critical alerts at the moment</div>
        ) : (
          <ul className="space-y-2">
            {alerts.map((alert, idx) => (
              <li key={idx} className="p-2 bg-red-100 text-red-800 rounded">
                {alert.name} ({alert.thalassemiaType}) - {alert.alertLevel} <br />
                Last Transfusion: {alert.lastTransfusionDate} <br />
                Location: {alert.location.address}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default HospitalDashboard;
