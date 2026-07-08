// src/components/modals/BookAppointmentModal.jsx
import React, { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import { bookAppointment, getClinicDoctors, getDoctorSlots } from '../../services/clinicService';
import toast from 'react-hot-toast';

const BookAppointmentModal = ({ isOpen, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [fetchingDoctors, setFetchingDoctors] = useState(true);
  const [fetchingSlots, setFetchingSlots] = useState(false);

  // Form fields
  const [patientName, setPatientName] = useState('');
  const [mobile, setMobile] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [slot, setSlot] = useState('');
  const [slots, setSlots] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [clinicId, setClinicId] = useState(null);

  // ── Get clinic ID from logged-in user ──
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user?.id) {
      setClinicId(user.id);
    }
  }, []);

//   // ── Fetch Doctors (filtered by clinic) ──
//   const fetchDoctors = async () => {
//     try {
//       setFetchingDoctors(true);
//       const data = await getDoctors();
//       console.log('Fetched Doctors:', data);
//       let allDoctors = data.doctors || data.data || [];

//           console.log('📋 Doctors array after extraction:', allDoctors); // ✅ Debug

//       if (clinicId) {
//         allDoctors = allDoctors.filter(doc => doc.clinicId === clinicId);
//       }
//       setDoctors(allDoctors);
//        console.log('✅ setDoctors called with:', allDoctors.length, 'doctors');
//     } catch (error) {
//       toast.error('Failed to load doctors');
//     } finally {
//       setFetchingDoctors(false);
//     }
//   };

const fetchDoctors = async () => {
  try {
    setFetchingDoctors(true);
    const data = await getDoctors();
    let allDoctors = data.doctors || data.data || [];
    // ✅ Use clinic filter – doctors now have clinicId
    if (clinicId) {
      allDoctors = allDoctors.filter(doc => doc.clinicId === clinicId);
    }
    setDoctors(allDoctors);
  } catch (error) {
    toast.error('Failed to load doctors');
  } finally {
    setFetchingDoctors(false);
  }
};

  // ── Fetch Slots for selected doctor ──
  const fetchSlots = async () => {
    if (!selectedDoctor) return;
    try {
      setFetchingSlots(true);
      const data = await getDoctorSlots(selectedDoctor._id);
      const allSlots = data.slots || [];

      // Filter only available & future slots
      const now = new Date();
      const todayStr = now.toISOString().split('T')[0];
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();

      const filteredSlots = allSlots.filter((item) => {
        if (item.status !== 'available') return false;
        const slotDate = item.slotDate;
        if (slotDate < todayStr) return false;
        if (slotDate > todayStr) return true;

        const timeStr = item.slotTime;
        const timeParts = timeStr.match(/(\d+):(\d+)\s*([AP]M)/i);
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
      toast.error('Failed to load slots');
    } finally {
      setFetchingSlots(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchDoctors();
      // Reset form fields when modal opens
      setPatientName('');
      setMobile('');
      setSelectedDoctor(null);
      setSlot('');
      setSlots([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (selectedDoctor) {
      fetchSlots();
      setSlot('');
    }
  }, [selectedDoctor]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!patientName.trim()) {
      toast.error('Please enter patient name');
      return;
    }
    if (!mobile.trim()) {
      toast.error('Please enter mobile number');
      return;
    }
    if (!selectedDoctor) {
      toast.error('Please select a doctor');
      return;
    }
    if (!slot) {
      toast.error('Please select a slot');
      return;
    }

    try {
      setLoading(true);
      const selectedSlotData = slots.find(s => s.slotTime === slot);

      await bookAppointment({
        patientName,
        mobile,
        doctorId: selectedDoctor._id,
        doctor: selectedDoctor._id,
        doctorName: selectedDoctor.name,
        slotTime: slot,
        slotDate: selectedSlotData?.slotDate || new Date().toISOString().split('T')[0],
      });

      toast.success('Appointment booked successfully!');
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#2A2A2A]">
          <h2 className="text-xl font-bold text-white">Book Appointment</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white hover:bg-[#2A2A2A] p-1.5 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto max-h-[calc(90vh-100px)]">
          {/* Patient Name */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Patient Name *
            </label>
            <input
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#D62828] transition-colors"
              placeholder="Enter patient name"
              required
            />
          </div>

          {/* Mobile */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Mobile Number *
            </label>
            <input
              type="text"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#D62828] transition-colors"
              placeholder="Enter mobile number"
              required
            />
          </div>

          {/* Select Doctor – Dropdown */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Select Doctor *
            </label>
           <select
  value={selectedDoctor?._id || ''}
  onChange={(e) => {
    const doc = doctors.find(d => d._id === e.target.value);
    setSelectedDoctor(doc || null);
    setSlot('');
  }}
  className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#D62828] transition-colors"
  disabled={fetchingDoctors || doctors.length === 0}
>
  <option value="">-- Choose a doctor --</option>
  {doctors.map((doc) => (
    <option key={doc._id} value={doc._id}>
      {doc.name} {doc.specialty ? `(${doc.specialty})` : ''} – ₹{doc.consultationFee || 0}
    </option>
  ))}
</select>
            {fetchingDoctors && (
              <div className="flex items-center gap-2 text-gray-400 text-sm mt-1">
                <Loader2 className="animate-spin text-[#D62828]" size={14} />
                Loading doctors...
              </div>
            )}
            {!fetchingDoctors && doctors.length === 0 && (
              <p className="text-gray-400 text-sm mt-1">No doctors found for your clinic.</p>
            )}
          </div>

          {/* Select Slot */}
          {selectedDoctor && (
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Select Slot *
              </label>
              {fetchingSlots ? (
                <div className="flex items-center gap-3 text-gray-400 py-2">
                  <Loader2 className="animate-spin text-[#D62828]" size={16} />
                  Loading slots...
                </div>
              ) : slots.length > 0 ? (
                <div className="flex flex-wrap gap-2 mt-1">
                  {slots.map((s) => (
                    <button
                      key={s._id}
                      type="button"
                      onClick={() => setSlot(s.slotTime)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                        slot === s.slotTime
                          ? 'bg-[#D62828] text-white border-[#D62828]'
                          : 'bg-[#0A0A0A] text-gray-300 border-[#2A2A2A] hover:border-[#D62828]/50'
                      }`}
                    >
                      {s.slotTime}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-sm">No available slots for this doctor.</p>
              )}
              {slot && (
                <p className="text-xs text-[#22C55E] mt-1">Selected slot: {slot}</p>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg hover:bg-[#2A2A2A] transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#D62828] text-white rounded-lg hover:bg-[#b02121] transition-colors font-medium disabled:opacity-70"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : 'Book Appointment'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default BookAppointmentModal;