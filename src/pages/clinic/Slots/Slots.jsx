import React, { useState, useEffect } from 'react';
import { 
  Stethoscope, 
  CalendarDays, 
  ArrowLeft, 
  Clock, 
  GraduationCap, 
  RefreshCw,
  CalendarX2
} from 'lucide-react';
import { getClinicDoctors, getDoctorSlots } from '../../../services/doctorService'; // ✅ Changed
import AdminLayout from '../../../layouts/AdminLayout';
import toast from 'react-hot-toast';

const Slots = () => {
  const [doctors, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoadingDoctors(true);
      const data = await getClinicDoctors(); // ✅ Only clinic's doctors
      setDoctors(data.doctors || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch doctors');
    } finally {
      setLoadingDoctors(false);
    }
  };

  const handleViewSlots = async (doctor) => {
    setSelectedDoctor(doctor);
    try {
      setLoadingSlots(true);
      const data = await getDoctorSlots(doctor._id);
      const allSlots = data.slots || [];

      // Filter future available slots
      const now = new Date();
      const todayStr = now.toISOString().split('T')[0];
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();

      const filteredSlots = allSlots.filter((item) => {
        if (item.status !== 'available') return false;
        if (item.slotDate < todayStr) return false;
        if (item.slotDate > todayStr) return true;

        const timeParts = item.slotTime.match(/(\d+):(\d+)\s*([AP]M)/i);
        if (!timeParts) return true;
        let hour = parseInt(timeParts[1]);
        const minute = parseInt(timeParts[2]);
        const ampm = timeParts[3].toUpperCase();
        if (ampm === 'PM' && hour !== 12) hour += 12;
        if (ampm === 'AM' && hour === 12) hour = 0;
        const slotMinutes = hour * 60 + minute;
        const currentMinutes = currentHour * 60 + currentMinute;
        return slotMinutes > currentMinutes;
      });

      setSlots(filteredSlots);
    } catch (error) {
      toast.error('Failed to load slots for this doctor');
      setSelectedDoctor(null);
    } finally {
      setLoadingSlots(false);
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <AdminLayout>
      {!selectedDoctor ? (
        // ── Doctors List ──
        <div className="space-y-6 animate-in fade-in duration-500">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Doctor Slots</h1>
              <p className="text-gray-400 text-sm mt-1">Select a doctor to view their availability</p>
            </div>
            <button
              onClick={fetchDoctors}
              disabled={loadingDoctors}
              className="flex items-center gap-2 px-4 py-2 bg-[#161616] border border-[#2A2A2A] text-white rounded-lg hover:bg-[#2A2A2A] transition-colors disabled:opacity-50"
            >
              <RefreshCw size={16} className={loadingDoctors ? 'animate-spin text-[#D62828]' : ''} />
              Refresh
            </button>
          </div>

          {loadingDoctors ? (
            <div className="flex flex-col items-center justify-center py-20">
              <RefreshCw className="animate-spin text-[#D62828] mb-4" size={32} />
              <p className="text-gray-400">Loading specialists...</p>
            </div>
          ) : doctors.length === 0 ? (
            <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl flex flex-col items-center justify-center py-20 text-center">
              <Stethoscope className="text-gray-400 mb-4" size={40} />
              <p className="text-lg font-medium text-white">No doctors found</p>
              <p className="text-sm text-gray-400 mt-1">Add doctors to manage their slots.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctors.map((doctor) => (
                <div 
                  key={doctor._id} 
                  className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-5 hover:border-[#D62828]/50 transition-all duration-300 flex flex-col shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-[#D62828]/10 border border-[#D62828]/20 flex items-center justify-center text-xl">
                        ⚕️
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg">
                          {doctor.name.startsWith('Dr') ? doctor.name : `Dr. ${doctor.name}`}
                        </h3>
                        <span className="inline-block px-2 py-1 mt-1 bg-[#2A2A2A] text-[#D62828] text-xs font-semibold rounded-md">
                          {doctor.specialty || 'General'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-6 flex-grow">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <GraduationCap size={16} />
                      <span>{doctor.qualification || 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Clock size={16} />
                      <span>{doctor.experience || '0'} Years Exp.</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleViewSlots(doctor)}
                    className="w-full py-2.5 bg-[#D62828]/10 text-[#D62828] border border-[#D62828]/30 rounded-lg font-semibold hover:bg-[#D62828] hover:text-white transition-all duration-200"
                  >
                    View Slots &rarr;
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        // ── Slots List for Selected Doctor ──
        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2A2A2A] pb-6">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSelectedDoctor(null)}
                className="p-2 bg-[#161616] border border-[#2A2A2A] rounded-lg text-gray-400 hover:text-white hover:border-gray-500 transition-all"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">
                  {selectedDoctor.name.startsWith('Dr') ? selectedDoctor.name : `Dr. ${selectedDoctor.name}`}
                </h1>
                <p className="text-[#D62828] text-sm font-medium mt-1">Available Slots</p>
              </div>
            </div>
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 min-h-[400px]">
            {loadingSlots ? (
              <div className="flex flex-col items-center justify-center h-64">
                <RefreshCw className="animate-spin text-[#D62828] mb-4" size={32} />
                <p className="text-gray-400">Loading availability...</p>
              </div>
            ) : slots.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <div className="w-16 h-16 bg-[#0A0A0A] border border-[#2A2A2A] rounded-full flex items-center justify-center mb-4">
                  <CalendarX2 className="text-gray-400" size={28} />
                </div>
                <p className="text-lg font-medium text-white">No Available Slots</p>
                <p className="text-sm text-gray-400 mt-1 max-w-sm">
                  There are no upcoming slots available for this doctor at the moment.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {slots.map((slot) => (
                  <div 
                    key={slot._id}
                    className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl p-4 flex flex-col justify-between hover:border-[#D62828]/50 transition-colors"
                  >
                    <div className="mb-3">
                      <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                        <CalendarDays size={14} />
                        <span>{formatDate(slot.slotDate)}</span>
                      </div>
                      <h4 className="text-white text-xl font-bold">{slot.slotTime}</h4>
                    </div>
                    
                    <div className="flex justify-between items-center mt-2 pt-3 border-t border-[#2A2A2A]">
                      <span className="px-2.5 py-1 bg-green-500/10 text-green-500 border border-green-500/20 rounded-md text-xs font-bold uppercase">
                        {slot.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default Slots;