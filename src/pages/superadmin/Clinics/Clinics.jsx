import React, { useState, useEffect } from 'react';
import { Plus, Building2, RefreshCw, Eye, Power, PowerOff } from 'lucide-react';
import AddClinicModal from './AddClinicModal';
import { getClinics, toggleClinicStatus } from '../../../services/superAdminService';
import toast from 'react-hot-toast';
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
import ClinicDetailsModal from './ClinicDetailsModal';

const ClinicsList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedClinicId, setSelectedClinicId] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [togglingId, setTogglingId] = useState(null);

  const fetchClinics = async () => {
    try {
      setLoading(true);
      const data = await getClinics();
      const fetchedClinics = data.clinics || data.data || [];
      fetchedClinics.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      setClinics(fetchedClinics);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load clinics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClinics();
  }, []);

  const handleClinicAdded = () => {
    fetchClinics();
  };

  const handleViewClinic = (clinicId) => {
    setSelectedClinicId(clinicId);
    setIsDetailsModalOpen(true);
  };

  const handleToggleStatus = async (clinicId, currentStatus) => {
    const newStatus = !currentStatus;
    setTogglingId(clinicId);
    try {
      await toggleClinicStatus(clinicId, newStatus);
      toast.success(`Clinic ${newStatus ? 'activated' : 'deactivated'} successfully`);
      // Refresh list
      await fetchClinics();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    } finally {
      setTogglingId(null);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <SuperAdminLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Clinics Management</h1>
            <p className="text-gray-400 text-sm mt-1">Register and oversee healthcare facilities</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={fetchClinics}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#161616] border border-[#2A2A2A] text-white rounded-lg hover:bg-[#2A2A2A] transition-colors disabled:opacity-50"
            >
              <RefreshCw size={18} className={loading ? 'animate-spin text-[#D62828]' : ''} />
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#D62828] text-white rounded-lg hover:bg-[#b02121] transition-colors font-semibold"
            >
              <Plus size={18} />
              Add New Clinic
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl overflow-hidden min-h-[400px]">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-[400px]">
              <RefreshCw className="animate-spin text-[#D62828] mb-4" size={32} />
              <p className="text-gray-400">Fetching clinics...</p>
            </div>
          ) : clinics.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[400px] text-center">
              <div className="w-16 h-16 bg-[#0A0A0A] border border-[#2A2A2A] rounded-full flex items-center justify-center mb-4">
                <Building2 className="text-gray-400" size={28} />
              </div>
              <p className="text-lg font-medium text-white">No clinics onboarded yet</p>
              <p className="text-sm text-gray-400 mt-1 mb-6">Start by registering your first clinic partner.</p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="text-[#D62828] font-medium hover:underline"
              >
                + Register a Clinic
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0A0A0A] border-b border-[#2A2A2A]">
                    <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Clinic Details</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Email Address</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Registered On</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2A2A2A]">
                  {clinics.map((clinic) => (
                    <tr key={clinic._id || clinic.id} className="hover:bg-[#0A0A0A]/50 transition-colors group">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-[#D62828]/10 border border-[#D62828]/20 flex items-center justify-center text-[#D62828]">
                            <Building2 size={18} />
                          </div>
                          <div>
                            <div className="font-bold text-white text-base">{clinic.name}</div>
                            {clinic.hospitalName && (
                              <div className="text-xs text-gray-500 mt-0.5">{clinic.hospitalName}</div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-gray-300 font-medium">{clinic.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-gray-400 text-sm">{formatDate(clinic.createdAt)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-md text-xs font-bold uppercase border ${
                          clinic.isActive
                            ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                            : 'bg-red-500/10 text-red-500 border-red-500/20'
                        }`}>
                          {clinic.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleViewClinic(clinic._id || clinic.id)}
                            className="p-2 rounded-lg hover:bg-[#2A2A2A] transition-colors text-gray-400 hover:text-[#D62828]"
                            title="View Clinic Details"
                          >
                            <Eye size={18} />
                          </button>
                          <button
                            onClick={() => handleToggleStatus(clinic._id || clinic.id, clinic.isActive)}
                            disabled={togglingId === clinic._id}
                            className={`p-2 rounded-lg transition-colors ${
                              clinic.isActive
                                ? 'text-red-400 hover:bg-red-500/20 hover:text-red-300'
                                : 'text-green-400 hover:bg-green-500/20 hover:text-green-300'
                            }`}
                            title={clinic.isActive ? 'Deactivate Clinic' : 'Activate Clinic'}
                          >
                            {togglingId === clinic._id ? (
                              <RefreshCw size={18} className="animate-spin" />
                            ) : clinic.isActive ? (
                              <PowerOff size={18} />
                            ) : (
                              <Power size={18} />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <AddClinicModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleClinicAdded}
      />

      <ClinicDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => {
          setIsDetailsModalOpen(false);
          setSelectedClinicId(null);
        }}
        clinicId={selectedClinicId}
      />
    </SuperAdminLayout>
  );
};

export default ClinicsList;