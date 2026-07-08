import DoctorRow from "./DoctorRow";

const DoctorTable = ({ doctors }) => {

  if (!doctors.length) {
    return (
      <div className="text-center py-20 text-gray-500">
        No Doctors Found
      </div>
    );
  }

  return (
    <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl overflow-hidden">

      <table className="w-full">

        <thead className="bg-[#111]">

          <tr>

            <th className="px-6 py-4 text-left text-gray-400">
              Name
            </th>

            <th className="px-6 py-4 text-left text-gray-400">
              Email
            </th>

            <th className="px-6 py-4 text-left text-gray-400">
              Specialty
            </th>

            <th className="px-6 py-4 text-left text-gray-400">
              Experience
            </th>

            <th className="px-6 py-4 text-left text-gray-400">
              Fee
            </th>

            <th className="px-6 py-4 text-left text-gray-400">
              Status
            </th>

          </tr>

        </thead>

        <tbody>

          {doctors.map((doctor) => (

            <DoctorRow
              key={doctor._id}
              doctor={doctor}
            />

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default DoctorTable;