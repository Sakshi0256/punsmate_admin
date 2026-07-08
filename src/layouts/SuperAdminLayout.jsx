// src/layouts/SuperAdminLayout.jsx
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Building2, LogOut, ShieldCheck } from 'lucide-react';
import Header from '../components/layout/Header/Header'; 

const SuperAdminLayout = ({ children }) => { // ✅ Accept children here
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', path: '/superadmin/dashboard', icon: LayoutDashboard },
    { name: 'Clinics', path: '/superadmin/clinics', icon: Building2 },
  ];

  return (
    <div className="flex h-screen bg-[#0A0A0A] overflow-hidden">
      
      {/* 👑 Super Admin Sidebar */}
      <aside className="w-64 bg-[#161616] border-r border-[#2A2A2A] flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-[#2A2A2A]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#D62828]/10 border border-[#D62828]/20 flex items-center justify-center">
              <ShieldCheck className="text-[#D62828]" size={20} />
            </div>
            <div>
              <span className="text-white font-bold text-lg tracking-tight leading-none">PabsMed</span>
              <span className="text-[#D62828] text-[10px] font-black uppercase tracking-widest block mt-0.5">Super Admin</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#D62828]/10 text-[#D62828] border border-[#D62828]/20'
                    : 'text-gray-400 hover:text-white hover:bg-[#2A2A2A] border border-transparent'
                }`
              }
            >
              <item.icon size={18} />
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-[#2A2A2A]">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg font-medium text-gray-400 hover:text-white hover:bg-red-500/10 hover:text-red-500 transition-all duration-200"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        
        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#0A0A0A]">
          {children} {/* ✅ Render children here */}
        </main>
      </div>
      
    </div>
  );
};

export default SuperAdminLayout;