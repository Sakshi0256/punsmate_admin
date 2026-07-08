// src/components/dashboard/AppointmentsTable.jsx
import React from 'react';

// Helper to format date safely based on your logic
const formatDate = (dateString) => {
  if (!dateString) return 'No Date';
  try {
    if (typeof dateString === 'string') {
      if (dateString.match(/^\d{4}-\d{2}-\d{2}$/)) {
        const [year, month, day] = dateString.split('-');
        return `${day}/${month}/${year}`;
      }
      const date = new Date(dateString);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        });
      }
      return dateString;
    }
    return 'Invalid Date';
  } catch {
    return dateString || 'Error';
  }
};

const StatusBadge = ({ status }) => {
  const styles = {
    pending: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    accepted: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    completed: 'bg-green-500/10 text-green-500 border-green-500/20',
    rejected: 'bg-red-500/10 text-red-500 border-red-500/20',
  };

  const activeStyle = styles[status] || styles.pending;

  return (
    <span
      className={`px-3 py-1 rounded-md text-xs font-semibold capitalize border ${activeStyle}`}
    >
      {status}
    </span>
  );
};

const AppointmentsTable = ({ appointments }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-[#0A0A0A] border-b border-[#2A2A2A]">
            <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Patient
            </th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Doctor
            </th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Date
            </th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Time
            </th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#2A2A2A]">
          {appointments.map((item) => {
            const dateValue = item.date || item.slotDate || item.createdAt || item.updatedAt;
            const patientName = item.patientName || item.patient?.name || 'Unknown Patient';
            const doctorName = item.doctorName || item.doctor?.name || 'Unknown Doctor';

            return (
              <tr
                key={item._id}
                className="hover:bg-[#0A0A0A]/50 transition-colors group cursor-default"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium text-white">{patientName}</div>
                  {item.patient?.email && (
                    <div className="text-xs text-gray-500 mt-1">{item.patient.email}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-gray-300 font-medium">{doctorName}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-gray-300">{formatDate(dateValue)}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-gray-400 font-mono text-sm bg-[#0A0A0A] px-2 py-1 rounded inline-block border border-[#2A2A2A]">
                    {item.slotTime || '—'}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={item.status} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentsTable;