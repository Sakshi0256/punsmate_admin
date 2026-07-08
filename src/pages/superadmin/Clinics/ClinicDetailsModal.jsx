// src/pages/superadmin/Clinics/ClinicDetailsModal.jsx
import React, { useState, useEffect } from 'react';
import { X, Building2, Users, Calendar, Mail, Phone, MapPin, FileText, Clock, User, Stethoscope } from 'lucide-react';
import { getClinicDetails } from '../../../services/superAdminService';
import toast from 'react-hot-toast';

const ClinicDetailsModal = ({ isOpen, onClose, clinicId }) => {
  const [clinic, setClinic] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen && clinicId) {
      fetchClinicDetails();
    }
  }, [isOpen, clinicId]);

  const fetchClinicDetails = async () => {
    try {
      setLoading(true);
      const data = await getClinicDetails(clinicId);
      setClinic(data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load clinic details');
      onClose();
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl">
        
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#161616] border-b border-[#2A2A2A] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#D62828]/10 border border-[#D62828]/20 flex items-center justify-center text-[#D62828]">
              <Building2 size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Clinic Dashboard</h2>
              {clinic && <p className="text-sm text-gray-400">{clinic.name}</p>}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#2A2A2A] transition-colors text-gray-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-8 h-8 border-4 border-[#D62828] border-t-transparent rounded-full animate-spin" />
              <p className="text-gray-400 mt-4">Loading clinic details...</p>
            </div>
          ) : clinic ? (
            <div className="space-y-6">

              {/* ── STATS CARDS ── */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#D62828]/10 border border-[#D62828]/20">
                      <Users className="text-[#D62828]" size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Total Doctors</p>
                      <p className="text-xl font-bold text-white">{clinic.totalDoctors || 0}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#D62828]/10 border border-[#D62828]/20">
                      <Calendar className="text-[#D62828]" size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Total Appointments</p>
                      <p className="text-xl font-bold text-white">{clinic.totalAppointments || 0}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#D62828]/10 border border-[#D62828]/20">
                      <Clock className="text-[#D62828]" size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Registered On</p>
                      <p className="text-sm font-semibold text-white">
                        {clinic.createdAt ? new Date(clinic.createdAt).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric'
                        }) : 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#D62828]/10 border border-[#D62828]/20">
                      <Building2 className="text-[#D62828]" size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Status</p>
                      <p className="text-sm font-semibold">
                        <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${clinic.isActive ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                          {clinic.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── CLINIC INFORMATION ── */}
              <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl p-5">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Clinic Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-400 flex items-center gap-1"><Mail size={14} /> Email</p>
                    <p className="text-white">{clinic.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 flex items-center gap-1"><Phone size={14} /> Phone</p>
                    <p className="text-white">{clinic.phone || 'N/A'}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-xs text-gray-400 flex items-center gap-1"><MapPin size={14} /> Address</p>
                    <p className="text-white">{clinic.address || 'N/A'}</p>
                  </div>
                  {clinic.hospitalName && (
                    <div className="md:col-span-2">
                      <p className="text-xs text-gray-400">Hospital Name</p>
                      <p className="text-white">{clinic.hospitalName}</p>
                    </div>
                  )}
                  {clinic.about && (
                    <div className="md:col-span-2">
                      <p className="text-xs text-gray-400 flex items-center gap-1"><FileText size={14} /> About</p>
                      <p className="text-white text-sm leading-relaxed">{clinic.about}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* ── DOCTORS LIST ── */}
              <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl overflow-hidden">
                <div className="px-5 py-3 border-b border-[#2A2A2A] flex justify-between items-center">
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                    <User size={16} /> Doctors
                  </h3>
                  <span className="text-xs text-gray-400">{clinic.totalDoctors || 0} total</span>
                </div>
                {clinic.doctors && clinic.doctors.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-[#161616]">
                        <tr>
                          <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Name</th>
                          <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Specialty</th>
                          <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Fee</th>
                          <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#2A2A2A]">
                        {clinic.doctors.slice(0, 10).map((doc) => (
                          <tr key={doc._id} className="hover:bg-[#1A1A1A] transition-colors">
                            <td className="px-5 py-3 text-white">{doc.name}</td>
                            <td className="px-5 py-3 text-gray-300">{doc.specialty || '-'}</td>
                            <td className="px-5 py-3 text-gray-300">₹{doc.consultationFee || 0}</td>
                            <td className="px-5 py-3">
                              <span className={`px-2 py-0.5 rounded text-xs ${doc.isActive ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                                {doc.isActive ? 'Active' : 'Inactive'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {clinic.doctors.length > 10 && (
                      <div className="px-5 py-2 text-xs text-gray-400 text-center border-t border-[#2A2A2A]">
                        Showing first 10 of {clinic.doctors.length} doctors
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-5 text-center text-gray-400 text-sm">No doctors associated with this clinic.</div>
                )}
              </div>

              {/* ── APPOINTMENTS LIST ── */}
              <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl overflow-hidden">
                <div className="px-5 py-3 border-b border-[#2A2A2A] flex justify-between items-center">
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                    <Calendar size={16} /> Recent Appointments
                  </h3>
                  <span className="text-xs text-gray-400">{clinic.totalAppointments || 0} total</span>
                </div>
                {clinic.appointments && clinic.appointments.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-[#161616]">
                        <tr>
                          <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Patient</th>
                          <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Doctor</th>
                          <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Date</th>
                          <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Time</th>
                          <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#2A2A2A]">
                        {clinic.appointments.slice(0, 10).map((app) => (
                          <tr key={app._id} className="hover:bg-[#1A1A1A] transition-colors">
                            <td className="px-5 py-3 text-white">{app.patientName || app.patient?.name}</td>
                            <td className="px-5 py-3 text-gray-300">{app.doctorName || app.doctor?.name}</td>
                            <td className="px-5 py-3 text-gray-300">{app.slotDate}</td>
                            <td className="px-5 py-3 text-gray-300">{app.slotTime}</td>
                            <td className="px-5 py-3">
                              <span className={`px-2 py-0.5 rounded text-xs ${
                                app.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' :
                                app.status === 'accepted' ? 'bg-blue-500/10 text-blue-500' :
                                app.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' :
                                'bg-red-500/10 text-red-500'
                              }`}>
                                {app.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {clinic.appointments.length > 10 && (
                      <div className="px-5 py-2 text-xs text-gray-400 text-center border-t border-[#2A2A2A]">
                        Showing first 10 of {clinic.appointments.length} appointments
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-5 text-center text-gray-400 text-sm">No appointments found for this clinic.</div>
                )}
              </div>

            </div>
          ) : (
            <div className="text-center py-8 text-gray-400">No data found.</div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-[#161616] border-t border-[#2A2A2A] px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#2A2A2A] hover:bg-[#3A3A3A] text-white rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClinicDetailsModal;