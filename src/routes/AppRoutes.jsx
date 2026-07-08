// src/routes/AppRoutes.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login/Login";

import ClinicDashboard from "../pages/clinic/Dashboard/Dashboard";
import DoctorDashboard from "../pages/doctor/Dashboard/Dashboard";
import Doctors from "../pages/clinic/Doctors/Doctors";
import Appointments from "../pages/clinic/Appointments/Appointments"; 
import Slots from "../pages/clinic/Slots/Slots";

// ✅ Import Super Admin Pages
import SuperAdminDashboard from "../pages/superadmin/Dashboard/Dashboard";
import ClinicsList from "../pages/superadmin/Clinics/Clinics";
import ClinicProfile from "../pages/clinic/Profile";

// Temporary pages
const ComingSoon = ({ title }) => (
  <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center text-white text-4xl">
    {title}
  </div>
);

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* 👑 Super Admin */}
        <Route
          path="/superadmin/dashboard"
          element={<SuperAdminDashboard />}
        />
        <Route
          path="/superadmin/clinics"
          element={<ClinicsList />}
        />

        {/* Clinic */}
        <Route
          path="/clinic/dashboard"
          element={<ClinicDashboard />}
        />

        <Route path="clinic/profile" element={<ClinicProfile />} />


        <Route
          path="/clinic/doctors"
          element={<Doctors />}
        />

        <Route
          path="/clinic/appointments"
          element={<Appointments />}
        />

        <Route 
          path="/clinic/slots" 
          element={<Slots />} 
        />
       
        <Route
          path="/clinic/profile"
          element={<ComingSoon title="Profile" />}
        />

        {/* Doctor */}
        <Route
          path="/doctor/dashboard"
          element={<DoctorDashboard />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;