// src/pages/clinic/Profile.jsx
import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Hospital, FileText, Save, Edit2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import AdminLayout from '../../layouts/AdminLayout';
import { getClinicProfile, updateClinicProfile } from '../../services/clinicService';

const ClinicProfile = () => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    about: '',
    hospitalName: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const data = await getClinicProfile();
      setProfile(data.clinic || data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!profile.name.trim()) {
      toast.error('Clinic name is required');
      return;
    }
    try {
      setSaving(true);
      await updateClinicProfile(profile);
      toast.success('Profile updated successfully!');
      setIsEditing(false);
      await fetchProfile(); // refresh
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-[80vh]">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-[#D62828] border-t-transparent" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Clinic Profile</h1>
            <p className="text-gray-400 text-sm mt-1">Manage your clinic information</p>
          </div>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#D62828] text-white rounded-lg hover:bg-[#b02121] transition-colors"
            >
              <Edit2 size={18} />
              Edit Profile
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setIsEditing(false);
                  fetchProfile(); // revert changes
                }}
                className="flex items-center gap-2 px-4 py-2 bg-[#2A2A2A] text-white rounded-lg hover:bg-[#3A3A3A] transition-colors"
              >
                <X size={18} />
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 px-4 py-2 bg-[#D62828] text-white rounded-lg hover:bg-[#b02121] transition-colors disabled:opacity-50"
              >
                <Save size={18} />
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          )}
        </div>

        {/* Profile Card */}
        <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 space-y-6 max-w-3xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Clinic Name</label>
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={profile.name || ''}
                  onChange={handleChange}
                  className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg px-4 py-2 focus:outline-none focus:border-[#D62828]"
                  placeholder="Clinic Name"
                />
              ) : (
                <div className="flex items-center gap-2 text-white text-lg font-semibold">
                  <User size={20} className="text-gray-400" />
                  <span>{profile.name || 'N/A'}</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Hospital Name</label>
              {isEditing ? (
                <input
                  type="text"
                  name="hospitalName"
                  value={profile.hospitalName || ''}
                  onChange={handleChange}
                  className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg px-4 py-2 focus:outline-none focus:border-[#D62828]"
                  placeholder="Hospital Name"
                />
              ) : (
                <div className="flex items-center gap-2 text-white">
                  <Hospital size={20} className="text-gray-400" />
                  <span>{profile.hospitalName || 'N/A'}</span>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
              <div className="flex items-center gap-2 text-white">
                <Mail size={20} className="text-gray-400" />
                <span>{profile.email || 'N/A'}</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Phone Number</label>
              {isEditing ? (
                <input
                  type="text"
                  name="phone"
                  value={profile.phone || ''}
                  onChange={handleChange}
                  className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg px-4 py-2 focus:outline-none focus:border-[#D62828]"
                  placeholder="Phone Number"
                />
              ) : (
                <div className="flex items-center gap-2 text-white">
                  <Phone size={20} className="text-gray-400" />
                  <span>{profile.phone || 'N/A'}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Address</label>
            {isEditing ? (
              <textarea
                name="address"
                value={profile.address || ''}
                onChange={handleChange}
                rows="2"
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg px-4 py-2 focus:outline-none focus:border-[#D62828]"
                placeholder="Clinic Address"
              />
            ) : (
              <div className="flex items-start gap-2 text-white">
                <MapPin size={20} className="text-gray-400 mt-0.5" />
                <span>{profile.address || 'N/A'}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">About Clinic</label>
            {isEditing ? (
              <textarea
                name="about"
                value={profile.about || ''}
                onChange={handleChange}
                rows="3"
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white rounded-lg px-4 py-2 focus:outline-none focus:border-[#D62828]"
                placeholder="About your clinic"
              />
            ) : (
              <div className="flex items-start gap-2 text-white">
                <FileText size={20} className="text-gray-400 mt-0.5" />
                <span>{profile.about || 'N/A'}</span>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#2A2A2A] text-xs text-gray-500">
            Registered on {profile.createdAt ? new Date(profile.createdAt).toLocaleDateString('en-IN', {
              day: '2-digit',
              month: 'long',
              year: 'numeric'
            }) : 'N/A'}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ClinicProfile;