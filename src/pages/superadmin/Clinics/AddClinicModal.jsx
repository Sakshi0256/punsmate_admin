// src/pages/superadmin/Clinics/AddClinicModal.jsx
import React, { useState } from 'react';
import { X, Building2, Mail, Lock, Phone, MapPin, FileText, Loader2 } from 'lucide-react';
import { registerClinic } from '../../../services/superAdminService';
import toast from 'react-hot-toast';

const AddClinicModal = ({ isOpen, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
    about: '',
    hospitalName: '',
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.name || !formData.email || !formData.password) {
      toast.error('Please fill in all required fields (Name, Email, Password)');
      return;
    }

    // Validate password match
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    try {
      setLoading(true);
      // Prepare payload for backend signup
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: 'clinic',
        phone: formData.phone || '',
        address: formData.address || '',
        about: formData.about || '',
        hospitalName: formData.hospitalName || '',
      };
      await registerClinic(payload);
      toast.success('Clinic registered successfully!');
      // Reset form
      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        address: '',
        about: '',
        hospitalName: '',
      });
      onSuccess(); // Refresh the list in the parent component
      onClose();   // Close the modal
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to register clinic');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#2A2A2A]">
          <h2 className="text-xl font-bold text-white tracking-tight">Register New Clinic</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white hover:bg-[#2A2A2A] p-1.5 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form - Scrollable */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto max-h-[calc(90vh-100px)]">
          {/* Name */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Clinic Name *
            </label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-[#D62828] transition-colors"
                placeholder="e.g. Apollo Care"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-[#D62828] transition-colors"
                placeholder="clinic@example.com"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Password *
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                minLength="6"
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-[#D62828] transition-colors"
                placeholder="Min. 6 characters"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Confirm Password *
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="password"
                name="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                minLength="6"
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-[#D62828] transition-colors"
                placeholder="Re-enter password"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Phone Number (Optional)
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-[#D62828] transition-colors"
                placeholder="+91 98765 43210"
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Address (Optional)
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 text-gray-500" size={18} />
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows="2"
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-[#D62828] transition-colors resize-none"
                placeholder="Clinic address"
              />
            </div>
          </div>

          {/* Hospital Name */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Hospital Name (Optional)
            </label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="text"
                name="hospitalName"
                value={formData.hospitalName}
                onChange={handleChange}
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-[#D62828] transition-colors"
                placeholder="e.g. Apollo Hospitals"
              />
            </div>
          </div>

          {/* About */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              About Clinic (Optional)
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 text-gray-500" size={18} />
              <textarea
                name="about"
                value={formData.about}
                onChange={handleChange}
                rows="3"
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-[#D62828] transition-colors resize-none"
                placeholder="Brief description of the clinic"
              />
            </div>
          </div>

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
              {loading ? <Loader2 size={18} className="animate-spin" /> : 'Create Clinic'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default AddClinicModal;