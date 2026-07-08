import api from "./api";

export const getDashboardStats = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get("/clinic/dashboard", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const getClinicAppointments = async () => {
  const response = await api.get('/clinic/appointments', {
    params: { limit: 1000 },
  });
  return response.data;
};

export const getClinicProfile = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get("/clinic/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const getDoctorSlots = async (doctorId) => {
  const response = await api.get(`/slots/doctor/${doctorId}`);
  return response.data;
};

// ── Doctors ──
export const getClinicDoctors = async () => {
  const token = localStorage.getItem('token');
   const response = await api.get('/clinic/doctors',{
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const bookAppointment = async (data) => {
  // ✅ Use `api` (with interceptor)
  const response = await api.post('/clinic/appointments', data);
  return response.data;
};


// export const getClinicProfile = async () => {
//   const response = await api.get('/clinic/profile');
//   return response.data;
// };

export const updateClinicProfile = async (data) => {
  const response = await api.put('/clinic/profile', data);
  return response.data;
};


export const getTodayAppointments = async () => {
  const token = localStorage.getItem("token");

  const today = new Date().toISOString().split("T")[0];

  const response = await api.get("/clinic/appointments", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      dateFrom: today,
      dateTo: today,
      limit: 100,
    },
  });

  return response.data;
};