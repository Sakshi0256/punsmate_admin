import api from "./api";

const getAuthHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const getDoctors = async () => {
  const response = await api.get('/doctors');
  return response.data;
};


export const getClinicDoctors = async () => {
  const response = await api.get('/clinic/doctors');
  return response.data;
};



export const getDoctorSlots = async (doctorId) => {
  const response = await api.get(`/slots/doctor/${doctorId}`);
  return response.data;
};