import React from 'react';

interface PrenatalTransfusionProps {
  cases: Array<{
    id: string;
    gestationalAge: number;
    diagnosis: string;
    urgency: 'Low' | 'Medium' | 'High';
    hospital: string;
    scheduledDate: string;
    status: 'Pending' | 'Completed';
  }>;
}

const PrenatalTransfusionDashboard: React.FC<PrenatalTransfusionProps> = ({ cases }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4 text-red-700">Alpha Thalassemia Prenatal Transfusions</h2>
      <table className="min-w-full table-auto">
        <thead>
          <tr>
            <th className="px-4 py-2">Case ID</th>
            <th className="px-4 py-2">Gestational Age (weeks)</th>
            <th className="px-4 py-2">Diagnosis</th>
            <th className="px-4 py-2">Urgency</th>
            <th className="px-4 py-2">Hospital</th>
            <th className="px-4 py-2">Scheduled Date</th>
            <th className="px-4 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {cases.map((c) => (
            <tr key={c.id} className={c.urgency === 'High' ? 'bg-red-100' : ''}>
              <td className="border px-4 py-2">{c.id}</td>
              <td className="border px-4 py-2">{c.gestationalAge}</td>
              <td className="border px-4 py-2">{c.diagnosis}</td>
              <td className="border px-4 py-2">{c.urgency}</td>
              <td className="border px-4 py-2">{c.hospital}</td>
              <td className="border px-4 py-2">{c.scheduledDate}</td>
              <td className="border px-4 py-2">{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {cases.length === 0 && (
        <div className="text-gray-500 mt-4">No prenatal transfusion cases found.</div>
      )}
    </div>
  );
};

export default PrenatalTransfusionDashboard;
