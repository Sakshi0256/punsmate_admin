// src/pages/clinic/Appointments/Appointments.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { Search, RefreshCw, CalendarX2, Plus } from 'lucide-react';
import { getClinicAppointments } from '../../../services/clinicService';
import AppointmentsTable from '../../../components/dashboard/AppointmentsTable';
import AdminLayout from '../../../layouts/AdminLayout';
import BookAppointmentModal from '../../../components/modals/BookAppointmentModal';
import toast from 'react-hot-toast';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const data = await getClinicAppointments();
      const fetchedAppointments = data.appointments || data.data || [];
      setAppointments(fetchedAppointments);
    } catch (error) {
      console.error('Fetch Error:', error);
      toast.error(error.response?.data?.message || 'Failed to fetch appointments');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleBookingSuccess = () => {
    setIsBookingModalOpen(false);
    fetchAppointments(); // Refresh list
    toast.success('Appointment booked successfully!');
  };

  const filteredAppointments = useMemo(() => {
    let filtered = [...appointments];

    if (statusFilter !== 'all') {
      filtered = filtered.filter((app) => app.status === statusFilter);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (app) =>
          app.patientName?.toLowerCase().includes(query) ||
          app.patient?.name?.toLowerCase().includes(query) ||
          app.doctorName?.toLowerCase().includes(query) ||
          app.doctor?.name?.toLowerCase().includes(query)
      );
    }

    filtered.sort((a, b) => {
      const dateA = new Date(a.date || a.slotDate || a.createdAt || 0).getTime();
      const dateB = new Date(b.date || b.slotDate || b.createdAt || 0).getTime();
      return dateB - dateA;
    });

    return filtered;
  }, [appointments, statusFilter, searchQuery]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchAppointments();
  };

  const stats = {
    total: filteredAppointments.length,
    pending: filteredAppointments.filter((a) => a.status === 'pending').length,
    completed: filteredAppointments.filter((a) => a.status === 'completed').length,
  };

  const statuses = ['all', 'pending', 'accepted', 'completed', 'rejected'];

  return (
    <AdminLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        {/* Header section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Appointments</h1>
            <p className="text-gray-400 text-sm mt-1">Manage and track all patient bookings</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setIsBookingModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#D62828] text-white rounded-lg hover:bg-[#b02121] transition-colors font-semibold"
            >
              <Plus size={18} />
              Book Appointment
            </button>
            <button
              onClick={handleRefresh}
              disabled={refreshing || loading}
              className="flex items-center gap-2 px-4 py-2 bg-[#161616] border border-[#2A2A2A] text-white rounded-lg hover:bg-[#2A2A2A] transition-colors disabled:opacity-50"
            >
              <RefreshCw size={16} className={refreshing || loading ? 'animate-spin text-[#D62828]' : ''} />
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-5">
            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Showing</p>
            <p className="text-3xl font-bold text-white mt-2">{stats.total}</p>
          </div>
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-5">
            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Pending</p>
            <p className="text-3xl font-bold text-amber-500 mt-2">{stats.pending}</p>
          </div>
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-5">
            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Completed</p>
            <p className="text-3xl font-bold text-green-500 mt-2">{stats.completed}</p>
          </div>
        </div>

        {/* Controls Container */}
        <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-4 flex flex-col lg:flex-row gap-4 justify-between items-center">
          {/* Search */}
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by patient or doctor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-[#D62828] transition-colors placeholder:text-gray-500"
            />
          </div>

          {/* Status Filters */}
          <div className="flex flex-wrap gap-2 w-full lg:w-auto">
            {statuses.map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all duration-200 border ${
                  statusFilter === status
                    ? 'bg-[#D62828]/10 text-[#D62828] border-[#D62828]/30'
                    : 'bg-[#0A0A0A] text-gray-400 border-[#2A2A2A] hover:border-gray-600'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Main Table Area */}
        <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <RefreshCw className="animate-spin text-[#D62828] mb-4" size={32} />
              <p className="text-gray-400">Loading appointments...</p>
            </div>
          ) : filteredAppointments.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 bg-[#0A0A0A] border border-[#2A2A2A] rounded-full flex items-center justify-center mb-4">
                <CalendarX2 className="text-gray-400" size={28} />
              </div>
              <p className="text-lg font-medium text-white">No appointments found</p>
              <p className="text-sm text-gray-400 mt-1">Try adjusting your filters or check if you have data.</p>
            </div>
          ) : (
            <AppointmentsTable appointments={filteredAppointments} />
          )}
        </div>
      </div>

      {/* Book Appointment Modal */}
      <BookAppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        onSuccess={handleBookingSuccess}
      />
    </AdminLayout>
  );
};

export default Appointments;