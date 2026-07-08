// src/components/modals/AddDoctorModal.jsx
import React, { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

const AddDoctorModal = ({ isOpen, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    specialty: '',
    qualification: '',
    experience: '',
    consultationFee: '',
    about: '',
    // Timing defaults (same as mobile app)
    morningStart: '09:00',
    morningEnd: '12:00',
    eveningStart: '16:00',
    eveningEnd: '20:00',
    slotDuration: '15',
    breakStart: '13:00',
    breakEnd: '14:00',
    // Working days – selected as array
    workingDays: [1, 2, 3, 4, 5, 6],
  });

  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const toggleDay = (day) => {
    setFormData(prev => ({
      ...prev,
      workingDays: prev.workingDays.includes(day)
        ? prev.workingDays.filter(d => d !== day)
        : [...prev.workingDays, day].sort()
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 🔥 Use protected clinic endpoint – no need to send role or clinicId
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        specialty: formData.specialty,
        qualification: formData.qualification,
        experience: formData.experience,
        consultationFee: Number(formData.consultationFee) || 0,
        about: formData.about,
        timing: {
          morning: { start: formData.morningStart, end: formData.morningEnd, enabled: true },
          evening: { start: formData.eveningStart, end: formData.eveningEnd, enabled: true },
          slotDuration: Number(formData.slotDuration),
          break: { start: formData.breakStart, end: formData.breakEnd, enabled: true }
        },
        workingDays: formData.workingDays,
      };

      await api.post('/clinic/doctors', payload);
      toast.success('Doctor added successfully!');
      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add doctor');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-[#2A2A2A] flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Add New Doctor</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={24} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <input type="text" placeholder="Name *" required className="w-full bg-[#0A0A0A] border border-[#2A2A2A] p-3 rounded-xl text-white" onChange={(e) => setFormData({...formData, name: e.target.value})} />
          <input type="email" placeholder="Email *" required className="w-full bg-[#0A0A0A] border border-[#2A2A2A] p-3 rounded-xl text-white" onChange={(e) => setFormData({...formData, email: e.target.value})} />
          <input type="password" placeholder="Password *" required className="w-full bg-[#0A0A0A] border border-[#2A2A2A] p-3 rounded-xl text-white" onChange={(e) => setFormData({...formData, password: e.target.value})} />

          <select className="w-full bg-[#0A0A0A] border border-[#2A2A2A] p-3 rounded-xl text-white" onChange={(e) => setFormData({...formData, specialty: e.target.value})}>
            <option value="">Select Specialty</option>
            {['Cardiologist', 'Dermatologist', 'General Physician', 'Gynecologist', 'Neurologist', 'Orthopedic', 'Pediatrician', 'Surgeon'].map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Qualification" className="bg-[#0A0A0A] border border-[#2A2A2A] p-3 rounded-xl text-white" onChange={(e) => setFormData({...formData, qualification: e.target.value})} />
            <input type="number" placeholder="Consultation Fee" className="bg-[#0A0A0A] border border-[#2A2A2A] p-3 rounded-xl text-white" onChange={(e) => setFormData({...formData, consultationFee: e.target.value})} />
          </div>

          <input type="text" placeholder="Experience (e.g., 5 years)" className="bg-[#0A0A0A] border border-[#2A2A2A] p-3 rounded-xl text-white" onChange={(e) => setFormData({...formData, experience: e.target.value})} />

          <textarea placeholder="About Doctor" className="w-full bg-[#0A0A0A] border border-[#2A2A2A] p-3 rounded-xl text-white" rows="2" onChange={(e) => setFormData({...formData, about: e.target.value})} />

          {/* Timing */}
          <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl p-4 space-y-3">
            <p className="text-gray-400 text-sm font-medium">Timing Configuration</p>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-gray-400 text-xs">Morning Start</label><input type="time" value={formData.morningStart} className="w-full bg-[#161616] border border-[#2A2A2A] p-2 rounded text-white" onChange={(e) => setFormData({...formData, morningStart: e.target.value})} /></div>
              <div><label className="text-gray-400 text-xs">Morning End</label><input type="time" value={formData.morningEnd} className="w-full bg-[#161616] border border-[#2A2A2A] p-2 rounded text-white" onChange={(e) => setFormData({...formData, morningEnd: e.target.value})} /></div>
              <div><label className="text-gray-400 text-xs">Evening Start</label><input type="time" value={formData.eveningStart} className="w-full bg-[#161616] border border-[#2A2A2A] p-2 rounded text-white" onChange={(e) => setFormData({...formData, eveningStart: e.target.value})} /></div>
              <div><label className="text-gray-400 text-xs">Evening End</label><input type="time" value={formData.eveningEnd} className="w-full bg-[#161616] border border-[#2A2A2A] p-2 rounded text-white" onChange={(e) => setFormData({...formData, eveningEnd: e.target.value})} /></div>
              <div><label className="text-gray-400 text-xs">Slot Duration (min)</label><input type="number" value={formData.slotDuration} className="w-full bg-[#161616] border border-[#2A2A2A] p-2 rounded text-white" onChange={(e) => setFormData({...formData, slotDuration: e.target.value})} /></div>
              <div><label className="text-gray-400 text-xs">Break Start</label><input type="time" value={formData.breakStart} className="w-full bg-[#161616] border border-[#2A2A2A] p-2 rounded text-white" onChange={(e) => setFormData({...formData, breakStart: e.target.value})} /></div>
              <div><label className="text-gray-400 text-xs">Break End</label><input type="time" value={formData.breakEnd} className="w-full bg-[#161616] border border-[#2A2A2A] p-2 rounded text-white" onChange={(e) => setFormData({...formData, breakEnd: e.target.value})} /></div>
            </div>
          </div>

          {/* Working Days */}
          <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl p-4">
            <p className="text-gray-400 text-sm font-medium mb-2">Working Days</p>
            <div className="flex flex-wrap gap-2">
              {dayLabels.map((label, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleDay(idx)}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition ${formData.workingDays.includes(idx) ? 'bg-[#D62828] text-white' : 'bg-[#161616] text-gray-400 border border-[#2A2A2A]'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <button disabled={loading} className="w-full bg-[#D62828] py-3 rounded-xl text-white font-bold hover:bg-red-700 transition">
            {loading ? <Loader2 className="animate-spin mx-auto" /> : 'Create Doctor'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddDoctorModal;