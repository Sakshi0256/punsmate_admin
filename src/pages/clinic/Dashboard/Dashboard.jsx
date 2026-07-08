import { useEffect, useState } from "react";
import AdminLayout from "../../../layouts/AdminLayout";

import StatsCards from "../../../components/dashboard/StatsCards";

import {
  getDashboardStats,
  getClinicProfile,
  getTodayAppointments,
} from "../../../services/clinicService";

const Dashboard = () => {
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({});

  const [clinic, setClinic] = useState({});

  const [appointments, setAppointments] = useState([]);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const [
        statsRes,
        clinicRes,
        appointmentRes,
      ] = await Promise.all([
        getDashboardStats(),
        getClinicProfile(),
        getTodayAppointments(),
      ]);

      setStats(statsRes.stats);

      setClinic(clinicRes.clinic);

      setAppointments(
        appointmentRes.appointments || []
      );
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <AdminLayout>

      <div className="space-y-8">

        <div>

          <h1 className="text-3xl font-bold text-white">
            Welcome back,
            {" "}
            {clinic?.name || "Clinic"}
            👋
          </h1>

          <p className="text-gray-400 mt-2">
            Here's today's overview.
          </p>

        </div>

        {loading ? (

          <div className="text-center text-white py-20">
            Loading Dashboard...
          </div>

        ) : (

          <>
            <StatsCards stats={stats} />

            <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-6">

              <h2 className="text-white text-xl font-semibold mb-6">
                Today's Appointments
              </h2>

              {appointments.length === 0 ? (

                <p className="text-gray-500">
                  No appointments today.
                </p>

              ) : (

                <table className="w-full">

                  <thead>

                    <tr className="text-left text-gray-400 border-b border-[#2A2A2A]">

                      <th className="pb-4">
                        Patient
                      </th>

                      <th className="pb-4">
                        Doctor
                      </th>

                      <th className="pb-4">
                        Time
                      </th>

                      <th className="pb-4">
                        Status
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {appointments.map((item) => (

                      <tr
                        key={item._id}
                        className="border-b border-[#222]"
                      >

                        <td className="py-4 text-white">
                          {item.patientName}
                        </td>

                        <td className="text-gray-300">
                          {item.doctorName}
                        </td>

                        <td className="text-gray-300">
                          {item.slotTime}
                        </td>

                        <td>

                          <span className="px-3 py-1 rounded-full text-xs bg-yellow-500/20 text-yellow-400 capitalize">

                            {item.status}

                          </span>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              )}

            </div>

          </>

        )}

      </div>

    </AdminLayout>
  );
};

export default Dashboard;