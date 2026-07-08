// src/services/superAdminService.js
import api from './api';

export const registerClinic = async (clinicData) => {
  // We automatically attach the role as 'clinic' before sending
  const payload = {
    ...clinicData,
    role: 'clinic'
  };
  
  const response = await api.post('/auth/signup', payload);
  return response.data;
};

// Naya Code (Sahi)
export const getClinics = async () => {
  const response = await api.get('/auth/clinics'); // ✅ Yahan /auth/ laga diya
  return response.data;
};

export const getClinicDetails = async (clinicId) => {
  const response = await api.get(`/superadmin/clinics/${clinicId}`);
  return response.data.clinic;
};

export const toggleClinicStatus = async (clinicId, isActive) => {
  const response = await api.patch(`/superadmin/clinics/${clinicId}/status`, { isActive });
  return response.data;
};

// export const registerClinic = async (data) => {
//   // data should contain: name, email, password, role: 'clinic', phone, address, about, hospitalName
//   const response = await api.post('/auth/signup', {
//     ...data,
//     role: 'clinic'
//   });
//   return response.data;
// };