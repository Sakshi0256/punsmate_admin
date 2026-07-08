import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";
import AdminLayout from "../../../layouts/AdminLayout";
import AddDoctorModal from "../../../components/AddDoctorModal";
import SearchBar from "../../../components/SearchBar";
import DoctorTable from "../../../components/DoctorTable";

import { getClinicDoctors } from '../../../services/clinicService';

const Doctors = () => {

    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [search, setSearch] = useState("");

    const [doctors, setDoctors] = useState([]);

    const loadDoctors = async () => {
        try {

            setLoading(true);

            // const res = await getDoctors();
             const res = await getClinicDoctors();
            setDoctors(res.doctors || []);

        } catch (err) {

            console.log(err);

            toast.error("Unable to fetch doctors.");

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {

        loadDoctors();

    }, []);

    const filteredDoctors = useMemo(() => {

        return doctors.filter((doctor) => {

            const value = search.toLowerCase();

            return (
                doctor.name?.toLowerCase().includes(value) ||
                doctor.email?.toLowerCase().includes(value) ||
                doctor.specialty?.toLowerCase().includes(value)
            );

        });

    }, [search, doctors]);

  return (
    <AdminLayout>
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Doctors Management</h1>
                    <p className="text-gray-400 mt-2">Manage all clinic doctors.</p>
                </div>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-[#D62828] hover:bg-red-700 transition text-white px-5 py-3 rounded-xl"
                >
                    <Plus size={18} />
                    Add Doctor
                </button>
            </div>

            <SearchBar value={search} onChange={setSearch} />

            {loading ? (
                <div className="text-white text-center py-20">Loading Doctors...</div>
            ) : (
                <DoctorTable doctors={filteredDoctors} />
            )}
        </div>

        {/* ✅ Modal ab return ke andar hai, ab ye dikhega! */}
        <AddDoctorModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            onSuccess={() => { 
                setIsModalOpen(false); // Modal band karo
                loadDoctors();        // List refresh karo
            }} 
        />
    </AdminLayout>
);

};

export default Doctors;