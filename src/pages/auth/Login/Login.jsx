import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

// ✅ 1. IMPORT API CORRECTLY (Adjust path if needed based on your folder structure)
import api from "../../../services/api"; 

import {
  UserRound,
  LockKeyhole,
  Stethoscope,
} from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState("clinic");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      
      // ✅ 2. We ONLY send email and password. Backend is smart enough to figure out the role!
      const response = await api.post('/auth/login', { 
        email, 
        password 
      });
      
      const { token, user } = response.data;

      // Save to localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      toast.success('Login successful!');

      // ✅ 3. SMART REDIRECTION BASED ON DB ROLE
      if (user.role === 'superadmin') {
        navigate('/superadmin/dashboard');
      } else if (user.role === 'clinic') {
        navigate('/clinic/dashboard');
      // } else if (user.role === 'doctor') {
      //   navigate('/doctor/dashboard');
      } else {
        toast.error('Unauthorized role');
      }

    } catch (error) {
      console.error("Login Error:", error); // Debugging ke liye console me bhi dikhega
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-[#161616] border border-[#2A2A2A] rounded-3xl shadow-2xl p-8">
        
        {/* Logo */}
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-[#D62828] flex items-center justify-center">
            <Stethoscope size={38} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mt-5">PabsMed</h1>
          <p className="text-gray-400 mt-2">Healthcare Management System</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="mt-10 space-y-5">
          
          {/* Role Dropdown */}
          <div>
            <label className="text-gray-300 text-sm mb-2 block">Login As</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full h-12 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] px-4 text-white outline-none focus:border-[#D62828]"
            >
              {/* Optional: You can add Super Admin here if you want it visible, but not strictly needed */}
              <option value="superadmin">Super Admin</option>
              <option value="clinic">Clinic Admin</option>
              {/* <option value="doctor">Doctor</option> */}
            </select>
          </div>

          {/* Email */}
          <div className="relative">
            <UserRound size={18} className="absolute left-4 top-4 text-gray-400" />
            <input
              type="email"
              placeholder="Email Address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] pl-12 pr-4 text-white outline-none focus:border-[#D62828]"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <LockKeyhole size={18} className="absolute left-4 top-4 text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] pl-12 pr-4 text-white outline-none focus:border-[#D62828]"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-xl bg-[#D62828] hover:bg-red-700 transition font-semibold text-white disabled:opacity-60 flex justify-center items-center"
          >
            {loading ? "Logging In..." : "Login"}
          </button>

        </form>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-8">
          © 2026 PabsMed. All Rights Reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;