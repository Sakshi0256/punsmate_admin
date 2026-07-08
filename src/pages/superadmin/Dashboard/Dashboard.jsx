import React, { useEffect, useState } from 'react';
import { Building2, Users, Stethoscope, CalendarCheck, Loader2, Activity } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
import api from '../../../services/api';

const COLORS = ['#D62828', '#F59E0B', '#3B82F6', '#22C55E'];

const SuperAdminDashboard = () => {
  const [data, setData] = useState({
    stats: { totalClinics: 0, totalDoctors: 0, totalPatients: 0, totalAppointments: 0 },
    recentClinics: [],
    appointmentStatus: [], // [{ name: 'Pending', value: 5 }, ...]
    userDistribution: [],  // [{ name: 'Clinic', value: 10 }, ...]
  });
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/superadmin/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data) {
        // ✅ Use actual data from backend
        const stats = res.data.stats || { totalClinics: 0, totalDoctors: 0, totalPatients: 0, totalAppointments: 0 };
        const recentClinics = res.data.recentClinics || [];
        
        // ✅ Appointment status from backend (or empty array)
        let appointmentStatus = res.data.appointmentStatus || [];
        // If backend doesn't return, compute from stats? Not possible for status, but fallback empty.
        
        // ✅ User distribution – compute from stats if backend doesn't provide
        let userDistribution = res.data.userDistribution || [
          { name: 'Clinics', value: stats.totalClinics },
          { name: 'Doctors', value: stats.totalDoctors },
          { name: 'Patients', value: stats.totalPatients },
        ];

        // Log to verify
        console.log('📊 Dashboard Data:', { stats, recentClinics, appointmentStatus, userDistribution });

        setData({
          stats,
          recentClinics,
          appointmentStatus,
          userDistribution,
        });
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };
  fetchDashboardData();
}, []);

  const stats = [
    { title: 'Total Clinics', value: data.stats.totalClinics, icon: Building2, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { title: 'Total Doctors', value: data.stats.totalDoctors, icon: Stethoscope, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { title: 'Platform Patients', value: data.stats.totalPatients, icon: Users, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { title: 'Total Appointments', value: data.stats.totalAppointments, icon: CalendarCheck, color: 'text-[#D62828]', bg: 'bg-[#D62828]/10' },
  ];

  if (loading) {
    return (
      <SuperAdminLayout>
        <div className="flex items-center justify-center h-[80vh]">
          <Loader2 className="animate-spin text-[#D62828]" size={40} />
        </div>
      </SuperAdminLayout>
    );
  }

  return (
    <SuperAdminLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Super Admin Overview</h1>
          <p className="text-gray-400 text-sm mt-1">Monitor platform growth and clinic activity</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-5 hover:border-[#D62828]/30 transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">{stat.title}</p>
                    <h3 className="text-3xl font-bold text-white mt-2">{stat.value}</h3>
                  </div>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.bg}`}>
                    <Icon className={stat.color} size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Distribution Pie Chart */}
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-5">
            <h3 className="text-lg font-bold text-white mb-4">Platform Users</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.userDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {data.userDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #2A2A2A', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Appointment Status Pie Chart */}
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-5">
            <h3 className="text-lg font-bold text-white mb-4">Appointment Status</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.appointmentStatus}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {data.appointmentStatus.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #2A2A2A', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Clinics Table */}
        <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl overflow-hidden">
          <div className="p-5 border-b border-[#2A2A2A] flex justify-between items-center">
            <h3 className="text-lg font-bold text-white">Recently Onboarded Clinics</h3>
            <button className="text-sm text-[#D62828] hover:underline font-medium">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0A0A0A] border-b border-[#2A2A2A]">
                  <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Clinic Name</th>
                  <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Registered On</th>
                  <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A2A2A]">
                {data.recentClinics.map((clinic) => (
                  <tr key={clinic._id} className="hover:bg-[#0A0A0A]/50 transition-colors">
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="font-medium text-white">{clinic.name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{clinic.email}</div>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-300">
                      {new Date(clinic.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${
                        clinic.isActive 
                          ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' 
                          : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                      }`}>
                        {clinic.isActive ? 'Active' : 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Action Cards (Optional) */}
        {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4"> */}
          {/* <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-4 flex items-center gap-3"> */}
            {/* <div className="p-3 rounded-lg bg-[#D62828]/10 border border-[#D62828]/20">
              <Activity className="text-[#D62828]" size={20} />
            </div> */}
            {/* <div>
              <p className="text-sm text-gray-400">Pending Approvals</p>
              <p className="text-xl font-bold text-white">3</p>
            </div>
          </div>
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-4 flex items-center gap-3">
            <div className="p-3 rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/20">
              <CalendarCheck className="text-[#3B82F6]" size={20} />
            </div>
            <div>
              <p className="text-sm text-gray-400">Today's Appointments</p>
              <p className="text-xl font-bold text-white">12</p>
            </div>
          </div>
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-4 flex items-center gap-3">
            <div className="p-3 rounded-lg bg-[#22C55E]/10 border border-[#22C55E]/20">
              <Users className="text-[#22C55E]" size={20} />
            </div>
            <div>
              <p className="text-sm text-gray-400">New Patients (Week)</p>
              <p className="text-xl font-bold text-white">28</p>
            </div> */}
          {/* </div>
        </div> */}
      </div>
    </SuperAdminLayout>
  );
};

export default SuperAdminDashboard;