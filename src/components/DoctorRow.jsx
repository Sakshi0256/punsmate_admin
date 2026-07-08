const DoctorRow = ({ doctor }) => {
  return (
    <tr className="border-b border-[#252525] hover:bg-[#171717]">

      <td className="px-6 py-5 text-white">
        {doctor.name}
      </td>

      <td className="px-6 py-5 text-gray-300">
        {doctor.email}
      </td>

      <td className="px-6 py-5 text-gray-300">
        {doctor.specialty || "-"}
      </td>

      <td className="px-6 py-5 text-gray-300">
        {doctor.experience || "-"}
      </td>

      <td className="px-6 py-5 text-gray-300">
        ₹ {doctor.consultationFee}
      </td>

      <td className="px-6 py-5">

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            doctor.isActive
              ? "bg-green-500/20 text-green-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {doctor.isActive ? "Active" : "Inactive"}
        </span>

      </td>

    </tr>
  );
};

export default DoctorRow;